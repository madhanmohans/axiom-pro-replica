"use client";

import { useCallback, useMemo, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Token, TokenPhase } from "@/types/token";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { setSolFilter, setActivePhases } from "@/store/uiSlice";
import { useWebSocket } from "@/hooks";
import { TokenColumn } from "@/components/token";
import { 
  Settings2, 
  LayoutGrid, 
  List,
  Bell,
  ChevronDown,
  Sliders,
  Zap
} from "lucide-react";
import { Button, IconButton, Badge } from "@/components/ui";

export default function PulsePage() {
  const dispatch = useAppDispatch();
  
  // Get tokens and filters from Redux
  const tokens = useAppSelector((state) => state.tokens.items);
  const priceDirections = useAppSelector((state) => state.tokens.priceDirections);
  const loading = useAppSelector((state) => state.tokens.loading);
  const columnFilters = useAppSelector((state) => state.ui.columnFilters);
  
  // Initialize WebSocket for real-time updates
  useWebSocket();
  
  // Filter tokens based on column state
  const filterTokens = useCallback((tokenList: Token[], phase: TokenPhase) => {
    const filters = columnFilters[phase];
    return tokenList.filter(token => {
      // SOL filter
      if (filters.solFilter > 0 && token.priceMetrics.fee < filters.solFilter) {
        return false;
      }
      return true;
    });
  }, [columnFilters]);
  
  // Filtered tokens for each column
  const filteredTokens = useMemo(() => ({
    new_pairs: filterTokens(tokens.new_pairs, "new_pairs"),
    final_stretch: filterTokens(tokens.final_stretch, "final_stretch"),
    migrated: filterTokens(tokens.migrated, "migrated"),
  }), [filterTokens, tokens]);
  
  // Handle filter changes
  const handleSolFilterChange = useCallback((phase: TokenPhase, value: number) => {
    dispatch(setSolFilter({ phase, value }));
  }, [dispatch]);
  
  const handlePhasesChange = useCallback((phase: TokenPhase, phases: ("P1" | "P2" | "P3")[]) => {
    dispatch(setActivePhases({ phase, phases }));
  }, [dispatch]);
  
  // Handle token actions
  const handleTokenClick = useCallback((token: Token) => {
    console.log("Token clicked:", token);
    // Could open a modal or navigate to token detail
  }, []);
  
  const handleTokenBuy = useCallback((token: Token, amount: number) => {
    console.log("Buy token:", token.symbol, "amount:", amount);
    // Would trigger buy transaction
  }, []);
  
  // Get price direction for a token
  const getPriceDirection = useCallback((tokenId: string) => {
    return priceDirections[tokenId] || "neutral";
  }, [priceDirections]);
  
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
          
          {/* Live indicator */}
          <Badge variant="positive" size="xs" className="gap-1">
            <Zap className="h-3 w-3" />
            <span>Live</span>
          </Badge>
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
          isLoading={loading.new_pairs}
          solFilter={columnFilters.new_pairs.solFilter}
          onSolFilterChange={(v) => handleSolFilterChange("new_pairs", v)}
          activePhases={columnFilters.new_pairs.activePhases}
          onPhasesChange={(p) => handlePhasesChange("new_pairs", p)}
          onTokenClick={handleTokenClick}
          onTokenBuy={handleTokenBuy}
          className="flex-1"
        />
        
        <TokenColumn
          title="Final Stretch"
          phase="final_stretch"
          tokens={filteredTokens.final_stretch}
          isLoading={loading.final_stretch}
          solFilter={columnFilters.final_stretch.solFilter}
          onSolFilterChange={(v) => handleSolFilterChange("final_stretch", v)}
          activePhases={columnFilters.final_stretch.activePhases}
          onPhasesChange={(p) => handlePhasesChange("final_stretch", p)}
          onTokenClick={handleTokenClick}
          onTokenBuy={handleTokenBuy}
          className="flex-1"
        />
        
        <TokenColumn
          title="Migrated"
          phase="migrated"
          tokens={filteredTokens.migrated}
          isLoading={loading.migrated}
          solFilter={columnFilters.migrated.solFilter}
          onSolFilterChange={(v) => handleSolFilterChange("migrated", v)}
          activePhases={columnFilters.migrated.activePhases}
          onPhasesChange={(p) => handlePhasesChange("migrated", p)}
          onTokenClick={handleTokenClick}
          onTokenBuy={handleTokenBuy}
          className="flex-1"
        />
      </div>
    </div>
  );
}
