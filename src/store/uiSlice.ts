import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TokenPhase, SortField, SortDirection } from "@/types/token";

interface ColumnFilters {
  solFilter: number;
  activePhases: ("P1" | "P2" | "P3")[];
  sortBy: SortField;
  sortDirection: SortDirection;
}

interface UIState {
  // Column filters
  columnFilters: Record<TokenPhase, ColumnFilters>;
  
  // Global settings
  globalSolMin: number;
  globalSolMax: number;
  
  // Display settings
  viewMode: "list" | "grid";
  soundEnabled: boolean;
  notificationsEnabled: boolean;
  
  // Active preset
  activePreset: string;
  
  // Modals
  isSearchOpen: boolean;
  isSettingsOpen: boolean;
  isDepositOpen: boolean;
  selectedTokenId: string | null;
  
  // Connection status
  isConnected: boolean;
  connectionRegion: string;
}

const defaultColumnFilters: ColumnFilters = {
  solFilter: 0,
  activePhases: ["P1", "P2", "P3"],
  sortBy: "marketCap",
  sortDirection: "desc",
};

const initialState: UIState = {
  columnFilters: {
    new_pairs: { ...defaultColumnFilters },
    final_stretch: { ...defaultColumnFilters },
    migrated: { ...defaultColumnFilters },
  },
  globalSolMin: 1,
  globalSolMax: 0,
  viewMode: "list",
  soundEnabled: false,
  notificationsEnabled: true,
  activePreset: "PRESET 1",
  isSearchOpen: false,
  isSettingsOpen: false,
  isDepositOpen: false,
  selectedTokenId: null,
  isConnected: true,
  connectionRegion: "GLOBAL",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    // Column filter updates
    setSolFilter: (
      state,
      action: PayloadAction<{ phase: TokenPhase; value: number }>
    ) => {
      state.columnFilters[action.payload.phase].solFilter = action.payload.value;
    },
    
    setActivePhases: (
      state,
      action: PayloadAction<{ phase: TokenPhase; phases: ("P1" | "P2" | "P3")[] }>
    ) => {
      state.columnFilters[action.payload.phase].activePhases = action.payload.phases;
    },
    
    setSortBy: (
      state,
      action: PayloadAction<{ phase: TokenPhase; field: SortField }>
    ) => {
      state.columnFilters[action.payload.phase].sortBy = action.payload.field;
    },
    
    setSortDirection: (
      state,
      action: PayloadAction<{ phase: TokenPhase; direction: SortDirection }>
    ) => {
      state.columnFilters[action.payload.phase].sortDirection = action.payload.direction;
    },
    
    // Global settings
    setGlobalSolRange: (
      state,
      action: PayloadAction<{ min: number; max: number }>
    ) => {
      state.globalSolMin = action.payload.min;
      state.globalSolMax = action.payload.max;
    },
    
    setViewMode: (state, action: PayloadAction<"list" | "grid">) => {
      state.viewMode = action.payload;
    },
    
    toggleSound: (state) => {
      state.soundEnabled = !state.soundEnabled;
    },
    
    toggleNotifications: (state) => {
      state.notificationsEnabled = !state.notificationsEnabled;
    },
    
    setActivePreset: (state, action: PayloadAction<string>) => {
      state.activePreset = action.payload;
    },
    
    // Modal controls
    setSearchOpen: (state, action: PayloadAction<boolean>) => {
      state.isSearchOpen = action.payload;
    },
    
    setSettingsOpen: (state, action: PayloadAction<boolean>) => {
      state.isSettingsOpen = action.payload;
    },
    
    setDepositOpen: (state, action: PayloadAction<boolean>) => {
      state.isDepositOpen = action.payload;
    },
    
    setSelectedToken: (state, action: PayloadAction<string | null>) => {
      state.selectedTokenId = action.payload;
    },
    
    // Connection status
    setConnectionStatus: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload;
    },
    
    setConnectionRegion: (state, action: PayloadAction<string>) => {
      state.connectionRegion = action.payload;
    },
  },
});

export const {
  setSolFilter,
  setActivePhases,
  setSortBy,
  setSortDirection,
  setGlobalSolRange,
  setViewMode,
  toggleSound,
  toggleNotifications,
  setActivePreset,
  setSearchOpen,
  setSettingsOpen,
  setDepositOpen,
  setSelectedToken,
  setConnectionStatus,
  setConnectionRegion,
} = uiSlice.actions;

export default uiSlice.reducer;

