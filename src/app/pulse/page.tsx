"use client";

import { useCallback, useMemo, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Token, TokenPhase } from "@/types/token";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { setSolFilter, setActivePhases } from "@/store/uiSlice";
import { useWebSocket } from "@/hooks";
import { TokenColumn } from "@/components/token";
import {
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
      <div className="flex items-center justify-between px-4 py-2 border-b border-border-subtle bg-bg-surface/95 backdrop-blur z-10 gap-4">
        {/* Left: Display Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <span className="text-xs text-text-muted font-medium uppercase tracking-wide mr-1">Display</span>
            <div className="flex bg-bg-input border border-border-subtle rounded p-0.5">
              <IconButton size="xs" tooltip="Table View" isActive>
                <List className="h-3.5 w-3.5" />
              </IconButton>
              <IconButton size="xs" tooltip="Grid View">
                <LayoutGrid className="h-3.5 w-3.5" />
              </IconButton>
            </div>

            <IconButton size="sm" tooltip="View Settings">
              <Sliders className="h-3.5 w-3.5" />
            </IconButton>
          </div>
        </div>

        {/* Center: Filters (New Pairs, Presets) */}
        <div className="flex items-center gap-3">
          {/* Preset Selector */}
          <Button variant="secondary" size="xs" className="gap-1.5 h-7 border-border-subtle">
            <span className="text-xs font-medium">PRESET 1</span>
            <ChevronDown className="h-3 w-3 text-text-muted" />
          </Button>

          {/* New Pairs Group */}
          <div className="flex items-center gap-2 bg-bg-input border border-border-subtle rounded-md px-2 py-1 h-7">
            <span className="text-xs font-semibold text-text-primary whitespace-nowrap">New Pairs</span>

            {/* SOL Filter Input (Mock) */}
            <div className="flex items-center gap-1 border-l border-border-subtle pl-2">
              <input
                type="text"
                defaultValue="1"
                className="w-4 bg-transparent text-xs text-center focus:outline-none"
              />
              <span className="text-[10px] text-text-muted">SOL</span>
              <input
                type="text"
                defaultValue="0"
                className="w-4 bg-transparent text-xs text-center focus:outline-none"
              />
            </div>

            {/* Phase Toggles */}
            <div className="flex items-center gap-0.5 border-l border-border-subtle pl-2">
              <button className="px-1.5 py-0.5 text-[10px] font-bold bg-accent-blue text-white rounded-[2px]">P1</button>
              <button className="px-1.5 py-0.5 text-[10px] font-medium text-text-muted hover:text-text-primary transition-colors">P2</button>
              <button className="px-1.5 py-0.5 text-[10px] font-medium text-text-muted hover:text-text-primary transition-colors">P3</button>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 border-r border-border-subtle pr-2 mr-1">
            <Badge variant="positive" size="xs" className="gap-1 h-5">
              <Zap className="h-3 w-3" />
              <span>Live</span>
            </Badge>
          </div>

          <IconButton tooltip="Messages" size="sm">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </IconButton>

          <IconButton tooltip="Notifications" size="sm">
            <Bell className="h-4 w-4" />
          </IconButton>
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
          getPriceDirection={getPriceDirection}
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
          getPriceDirection={getPriceDirection}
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
          getPriceDirection={getPriceDirection}
          className="flex-1"
        />
      </div>
    </div>
  );
}
