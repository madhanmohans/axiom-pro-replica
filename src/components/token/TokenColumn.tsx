"use client";

import { memo, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Token, TokenPhase } from "@/types/token";
import { Filter } from "lucide-react";
import { Input, SkeletonTokenRow } from "@/components/ui";
import { TokenCard } from "./TokenCard";

interface TokenColumnProps {
  title: string;
  phase: TokenPhase;
  tokens: Token[];
  isLoading?: boolean;
  solFilter: number;
  onSolFilterChange: (value: number) => void;
  activePhases: ("P1" | "P2" | "P3")[];
  onPhasesChange: (phases: ("P1" | "P2" | "P3")[]) => void;
  onTokenClick?: (token: Token) => void;
  onTokenBuy?: (token: Token, amount: number) => void;
  getPriceDirection?: (tokenId: string) => "up" | "down" | "neutral";
  className?: string;
}

function TokenColumnComponent({
  title,
  phase,
  tokens,
  isLoading,
  solFilter,
  onSolFilterChange,
  activePhases,
  onPhasesChange,
  onTokenClick,
  onTokenBuy,
  getPriceDirection,
  className,
}: TokenColumnProps) {
  const [inputValue, setInputValue] = useState(solFilter.toString());

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0) {
      onSolFilterChange(numValue);
    }
  }, [onSolFilterChange]);

  const togglePhase = useCallback((phase: "P1" | "P2" | "P3") => {
    if (activePhases.includes(phase)) {
      onPhasesChange(activePhases.filter(p => p !== phase));
    } else {
      onPhasesChange([...activePhases, phase]);
    }
  }, [activePhases, onPhasesChange]);

  const titleColors: Record<TokenPhase, string> = {
    new_pairs: "text-text-primary",
    final_stretch: "text-accent-warning",
    migrated: "text-accent-positive",
  };

  return (
    <div className={cn("flex flex-col h-full min-w-[320px] w-full", className)}>
      {/* Column header */}
      <div className="flex flex-col gap-2 p-2 bg-bg-surface border-b border-border-subtle rounded-t-lg">
        {/* Title row */}
        <div className="flex items-center justify-between min-h-[28px]">
          <h2 className={cn("text-xs font-bold uppercase tracking-wide", titleColors[phase])}>
            {title}
          </h2>

          {/* Controls Group */}
          <div className="flex items-center gap-2">

            {/* Filter Pill */}
            <div className="flex items-center gap-1.5 bg-bg-input border border-border-subtle rounded-[4px] px-1.5 py-0.5 h-6">
              <Filter className="h-3 w-3 text-text-muted" />

              <div className="flex items-center gap-1 border-r border-border-subtle pr-1.5 mr-0.5">
                <Input
                  type="number"
                  value={inputValue}
                  onChange={handleInputChange}
                  className="w-8 h-4 p-0 text-[10px] font-medium text-right bg-transparent border-none focus-visible:ring-0"
                  min="0"
                  step="0.1"
                />
                <span className="text-[9px] text-text-muted font-medium">SOL</span>
              </div>

              {/* Phase Toggles */}
              <div className="flex items-center gap-0.5">
                {(["P1", "P2", "P3"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => togglePhase(p)}
                    className={cn(
                      "px-1 py-[1px] text-[9px] font-bold rounded-[2px] transition-colors min-w-[18px]",
                      activePhases.includes(p)
                        ? "bg-accent-blue text-white"
                        : "text-text-muted hover:text-text-primary hover:bg-bg-surface-hover"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Settings removed or minimized as per screenshot which focuses on these filters */}
          </div>
        </div>
      </div>

      {/* Token list */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2 bg-bg-body">
        {isLoading ? (
          // Loading skeletons
          Array.from({ length: 5 }).map((_, i) => (
            <SkeletonTokenRow key={i} />
          ))
        ) : tokens.length === 0 ? (
          // Empty state
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="h-12 w-12 rounded-full bg-bg-surface flex items-center justify-center mb-3">
              <Filter className="h-6 w-6 text-text-muted" />
            </div>
            <p className="text-sm text-text-secondary">No tokens found</p>
            <p className="text-xs text-text-muted mt-1">Try adjusting your filters</p>
          </div>
        ) : (
          // Token cards
          tokens.map((token) => (
            <TokenCard
              key={token.id}
              token={token}
              onClick={onTokenClick}
              onBuy={onTokenBuy}
              priceDirection={getPriceDirection ? getPriceDirection(token.id) : "neutral"}
            />
          ))
        )}
      </div>
    </div>
  );
}

export const TokenColumn = memo(TokenColumnComponent);

