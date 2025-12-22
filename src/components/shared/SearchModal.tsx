"use client";

import { memo, useState, useCallback, useEffect, useMemo } from "react";
import { Search, X, Clock, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { Token } from "@/types/token";
import { useAppSelector } from "@/store/hooks";
import { Modal, DialogContent, DialogRoot, Input, Badge } from "@/components/ui";
import { TokenImage } from "./TokenImage";
import { formatCompact } from "@/lib/utils";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectToken: (token: Token) => void;
}

function SearchModalComponent({ isOpen, onClose, onSelectToken }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const tokens = useAppSelector((state) => state.tokens.items);
  
  // Combine all tokens
  const allTokens = useMemo(() => [
    ...tokens.new_pairs,
    ...tokens.final_stretch,
    ...tokens.migrated,
  ], [tokens]);
  
  // Filter tokens based on query
  const filteredTokens = useMemo(() => {
    if (!query.trim()) return allTokens.slice(0, 10);
    
    const lowerQuery = query.toLowerCase();
    return allTokens.filter((token) => 
      token.symbol.toLowerCase().includes(lowerQuery) ||
      token.name.toLowerCase().includes(lowerQuery) ||
      token.address.toLowerCase().includes(lowerQuery)
    ).slice(0, 20);
  }, [query, allTokens]);
  
  // Recent searches (mock)
  const recentSearches = useMemo(() => allTokens.slice(0, 5), [allTokens]);
  
  // Trending tokens (mock - highest market cap)
  const trendingTokens = useMemo(() => 
    [...allTokens]
      .sort((a, b) => b.priceMetrics.marketCap - a.priceMetrics.marketCap)
      .slice(0, 5),
    [allTokens]
  );
  
  // Handle token selection
  const handleSelect = useCallback((token: Token) => {
    onSelectToken(token);
    onClose();
    setQuery("");
  }, [onSelectToken, onClose]);
  
  // Keyboard shortcut to open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && !isOpen) {
        e.preventDefault();
        // Would need to control isOpen from parent
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);
  
  return (
    <DialogRoot open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl p-0" showClose={false}>
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border-subtle">
          <Search className="h-5 w-5 text-text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by token name, symbol, or address..."
            className="flex-1 bg-transparent text-text-primary placeholder:text-text-muted outline-none text-sm"
            autoFocus
          />
          <button
            onClick={onClose}
            className="flex items-center gap-1 px-2 py-1 text-xs text-text-muted bg-bg-surface rounded hover:bg-bg-surface-hover transition-colors"
          >
            ESC
          </button>
        </div>
        
        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {query.trim() ? (
            // Search results
            <div className="p-2">
              <div className="px-2 py-1 text-xs text-text-muted font-medium">
                Results ({filteredTokens.length})
              </div>
              {filteredTokens.length === 0 ? (
                <div className="py-8 text-center text-text-secondary text-sm">
                  No tokens found
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredTokens.map((token) => (
                    <SearchResultItem
                      key={token.id}
                      token={token}
                      onClick={() => handleSelect(token)}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            // Default view with recent and trending
            <div className="p-2 space-y-4">
              {/* Recent searches */}
              <div>
                <div className="flex items-center gap-2 px-2 py-1 text-xs text-text-muted font-medium">
                  <Clock className="h-3.5 w-3.5" />
                  Recent
                </div>
                <div className="space-y-1">
                  {recentSearches.map((token) => (
                    <SearchResultItem
                      key={token.id}
                      token={token}
                      onClick={() => handleSelect(token)}
                    />
                  ))}
                </div>
              </div>
              
              {/* Trending */}
              <div>
                <div className="flex items-center gap-2 px-2 py-1 text-xs text-text-muted font-medium">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Trending
                </div>
                <div className="space-y-1">
                  {trendingTokens.map((token) => (
                    <SearchResultItem
                      key={token.id}
                      token={token}
                      onClick={() => handleSelect(token)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </DialogRoot>
  );
}

// Search result item component
interface SearchResultItemProps {
  token: Token;
  onClick: () => void;
}

function SearchResultItem({ token, onClick }: SearchResultItemProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 w-full px-3 py-2 rounded-md hover:bg-bg-surface-hover transition-colors text-left"
    >
      <TokenImage
        src={token.image}
        name={token.name}
        symbol={token.symbol}
        size="sm"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-text-primary">{token.symbol}</span>
          <span className="text-xs text-text-secondary truncate">{token.name}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-text-muted">
          <span>{token.displayAddress}</span>
          <Badge variant="default" size="xs">{token.phase.replace("_", " ")}</Badge>
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm font-medium text-text-primary">
          {formatCompact(token.priceMetrics.marketCap)}
        </div>
        <div className="text-xs text-text-muted">MC</div>
      </div>
    </button>
  );
}

export const SearchModal = memo(SearchModalComponent);

