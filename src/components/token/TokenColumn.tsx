"use client";

import { memo, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Token, TokenPhase } from "@/types/token";
import { ChevronDown, Settings2, Filter } from "lucide-react";
import { Button, Input, Badge, IconButton, SkeletonTokenRow } from "@/components/ui";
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
    <div className={cn("flex flex-col h-full min-w-[340px] max-w-[450px]", className)}>
      {/* Column header */}
      <div className="flex flex-col gap-2 p-3 bg-bg-surface border-b border-border-subtle rounded-t-lg">
        {/* Title row */}
        <div className="flex items-center justify-between">
          <h2 className={cn("text-sm font-semibold", titleColors[phase])}>
            {title}
          </h2>
          
          {/* SOL filter and phase toggles */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-bg-input border border-border-subtle rounded px-2 py-1">
              <Filter className="h-3 w-3 text-text-muted" />
              <Input
                type="number"
                value={inputValue}
                onChange={handleInputChange}
                className="w-10 h-5 px-1 text-xs text-center bg-transparent border-none"
                min="0"
                step="0.1"
                variant="ghost"
                inputSize="sm"
              />
              <img src="/sol.svg" alt="SOL" className="h-3 w-3" />
              
              {/* Phase toggles */}
              <div className="flex items-center gap-0.5 ml-1 border-l border-border-subtle pl-2">
                {(["P1", "P2", "P3"] as const).map((p) => (
                  <button
                    key={p}
                    onClick={() => togglePhase(p)}
                    className={cn(
                      "px-1.5 py-0.5 text-[10px] font-medium rounded transition-colors",
                      activePhases.includes(p)
                        ? "bg-accent-blue text-white"
                        : "text-text-muted hover:text-text-secondary hover:bg-bg-surface-hover"
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            
            <IconButton tooltip="Column settings" size="xs">
              <Settings2 className="h-3.5 w-3.5" />
            </IconButton>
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
            />
          ))
        )}
      </div>
    </div>
  );
}

export const TokenColumn = memo(TokenColumnComponent);

