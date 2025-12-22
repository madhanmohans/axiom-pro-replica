"use client";

import { useState, useCallback, useMemo } from "react";
import { cn } from "@/lib/utils";
import { Token, TokenPhase } from "@/types/token";
import { realisticTokens } from "@/data/mockTokens";
import { TokenColumn } from "@/components/token";
import { 
  Settings2, 
  LayoutGrid, 
  List,
  Bell,
  ChevronDown,
  Sliders
} from "lucide-react";
import { Button, IconButton, Badge } from "@/components/ui";

// Column configuration
interface ColumnState {
  solFilter: number;
  activePhases: ("P1" | "P2" | "P3")[];
}

export default function PulsePage() {
  // Column states
  const [columnStates, setColumnStates] = useState<Record<TokenPhase, ColumnState>>({
    new_pairs: { solFilter: 0, activePhases: ["P1", "P2", "P3"] },
    final_stretch: { solFilter: 0, activePhases: ["P1", "P2", "P3"] },
    migrated: { solFilter: 0, activePhases: ["P1", "P2", "P3"] },
  });
  
  // Loading states for demo
  const [isLoading, setIsLoading] = useState(false);
  
  // Filter tokens based on column state
  const filterTokens = useCallback((tokens: Token[], state: ColumnState) => {
    return tokens.filter(token => {
      // SOL filter
      if (state.solFilter > 0 && token.priceMetrics.fee < state.solFilter) {
        return false;
      }
      return true;
    });
  }, []);
  
  // Filtered tokens for each column
  const filteredTokens = useMemo(() => ({
    new_pairs: filterTokens(realisticTokens.new_pairs, columnStates.new_pairs),
    final_stretch: filterTokens(realisticTokens.final_stretch, columnStates.final_stretch),
    migrated: filterTokens(realisticTokens.migrated, columnStates.migrated),
  }), [filterTokens, columnStates]);
  
  // Handle filter changes
  const handleSolFilterChange = useCallback((phase: TokenPhase, value: number) => {
    setColumnStates(prev => ({
      ...prev,
      [phase]: { ...prev[phase], solFilter: value },
    }));
  }, []);
  
  const handlePhasesChange = useCallback((phase: TokenPhase, phases: ("P1" | "P2" | "P3")[]) => {
    setColumnStates(prev => ({
      ...prev,
      [phase]: { ...prev[phase], activePhases: phases },
    }));
  }, []);
  
  // Handle token actions
  const handleTokenClick = useCallback((token: Token) => {
    console.log("Token clicked:", token);
    // Could open a modal or navigate to token detail
  }, []);
  
  const handleTokenBuy = useCallback((token: Token, amount: number) => {
    console.log("Buy token:", token.symbol, "amount:", amount);
    // Would trigger buy transaction
  }, []);
  
  return (
    <div className="flex flex-col h-full">
      {/* Page header with controls */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle bg-bg-surface/50">
        <div className="flex items-center gap-4">
          {/* Page title */}
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold text-text-primary">Pulse</h1>
            
            {/* Chain toggle */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="xs" className="p-1">
                <img src="/sol.svg" alt="SOL" className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="xs" className="p-1 opacity-50">
                <div className="h-4 w-4 rounded-full bg-accent-warning flex items-center justify-center text-[8px] font-bold text-bg-body">B</div>
              </Button>
            </div>
          </div>
          
          {/* Bot indicator */}
          <IconButton tooltip="Bot status" size="sm">
            <div className="h-4 w-4 rounded bg-accent-purple flex items-center justify-center text-[8px] font-bold text-white">🤖</div>
          </IconButton>
        </div>
        
        {/* Controls */}
        <div className="flex items-center gap-2">
          <IconButton tooltip="Bookmark" size="sm">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </IconButton>
          
          <Button variant="secondary" size="sm" className="gap-2">
            <Sliders className="h-3.5 w-3.5" />
            Display
            <ChevronDown className="h-3 w-3" />
          </Button>
          
          <IconButton tooltip="Notifications" size="sm">
            <Bell className="h-4 w-4" />
          </IconButton>
          
          <IconButton tooltip="Grid view" size="sm">
            <LayoutGrid className="h-4 w-4" />
          </IconButton>
          
          <IconButton tooltip="List view" size="sm" isActive>
            <List className="h-4 w-4" />
          </IconButton>
          
          <IconButton tooltip="Sound alerts" size="sm">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
            </svg>
          </IconButton>
          
          {/* Global filter */}
          <div className="flex items-center gap-1 bg-bg-input border border-border-subtle rounded px-2 py-1">
            <Settings2 className="h-3 w-3 text-text-muted" />
            <span className="text-xs text-text-secondary">1</span>
            <img src="/sol.svg" alt="SOL" className="h-3 w-3" />
            <span className="text-xs text-text-secondary">0</span>
            <ChevronDown className="h-3 w-3 text-text-muted" />
          </div>
        </div>
      </div>
      
      {/* Three-column layout */}
      <div className="flex-1 flex gap-3 p-3 overflow-x-auto">
        <TokenColumn
          title="New Pairs"
          phase="new_pairs"
          tokens={filteredTokens.new_pairs}
          isLoading={isLoading}
          solFilter={columnStates.new_pairs.solFilter}
          onSolFilterChange={(v) => handleSolFilterChange("new_pairs", v)}
          activePhases={columnStates.new_pairs.activePhases}
          onPhasesChange={(p) => handlePhasesChange("new_pairs", p)}
          onTokenClick={handleTokenClick}
          onTokenBuy={handleTokenBuy}
          className="flex-1"
        />
        
        <TokenColumn
          title="Final Stretch"
          phase="final_stretch"
          tokens={filteredTokens.final_stretch}
          isLoading={isLoading}
          solFilter={columnStates.final_stretch.solFilter}
          onSolFilterChange={(v) => handleSolFilterChange("final_stretch", v)}
          activePhases={columnStates.final_stretch.activePhases}
          onPhasesChange={(p) => handlePhasesChange("final_stretch", p)}
          onTokenClick={handleTokenClick}
          onTokenBuy={handleTokenBuy}
          className="flex-1"
        />
        
        <TokenColumn
          title="Migrated"
          phase="migrated"
          tokens={filteredTokens.migrated}
          isLoading={isLoading}
          solFilter={columnStates.migrated.solFilter}
          onSolFilterChange={(v) => handleSolFilterChange("migrated", v)}
          activePhases={columnStates.migrated.activePhases}
          onPhasesChange={(p) => handlePhasesChange("migrated", p)}
          onTokenClick={handleTokenClick}
          onTokenBuy={handleTokenBuy}
          className="flex-1"
        />
      </div>
    </div>
  );
}

