import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Token, TokenPhase, PriceUpdate } from "@/types/token";
import { realisticTokens } from "@/data/mockTokens";

interface TokensState {
  items: Record<TokenPhase, Token[]>;
  priceDirections: Record<string, "up" | "down" | "neutral">;
  loading: Record<TokenPhase, boolean>;
  error: Record<TokenPhase, string | null>;
  lastUpdate: number;
}

const initialState: TokensState = {
  items: {
    new_pairs: realisticTokens.new_pairs,
    final_stretch: realisticTokens.final_stretch,
    migrated: realisticTokens.migrated,
  },
  priceDirections: {},
  loading: {
    new_pairs: false,
    final_stretch: false,
    migrated: false,
  },
  error: {
    new_pairs: null,
    final_stretch: null,
    migrated: null,
  },
  lastUpdate: Date.now(),
};

const tokensSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    // Set loading state
    setLoading: (state, action: PayloadAction<{ phase: TokenPhase; loading: boolean }>) => {
      state.loading[action.payload.phase] = action.payload.loading;
    },
    
    // Set error state
    setError: (state, action: PayloadAction<{ phase: TokenPhase; error: string | null }>) => {
      state.error[action.payload.phase] = action.payload.error;
    },
    
    // Set tokens for a phase
    setTokens: (state, action: PayloadAction<{ phase: TokenPhase; tokens: Token[] }>) => {
      state.items[action.payload.phase] = action.payload.tokens;
      state.lastUpdate = Date.now();
    },
    
    // Add new token to a column
    addToken: (state, action: PayloadAction<{ phase: TokenPhase; token: Token }>) => {
      state.items[action.payload.phase].unshift(action.payload.token);
      state.lastUpdate = Date.now();
    },
    
    // Remove token from a column
    removeToken: (state, action: PayloadAction<{ phase: TokenPhase; tokenId: string }>) => {
      state.items[action.payload.phase] = state.items[action.payload.phase].filter(
        (t) => t.id !== action.payload.tokenId
      );
      state.lastUpdate = Date.now();
    },
    
    // Update token prices (from WebSocket)
    updatePrices: (state, action: PayloadAction<PriceUpdate[]>) => {
      action.payload.forEach((update) => {
        // Find and update the token across all phases
        for (const phase of ["new_pairs", "final_stretch", "migrated"] as TokenPhase[]) {
          const tokenIndex = state.items[phase].findIndex((t) => t.id === update.tokenId);
          if (tokenIndex !== -1) {
            const token = state.items[phase][tokenIndex];
            token.priceMetrics.marketCap = update.marketCap;
            token.priceMetrics.volume = update.volume;
            token.priceMetrics.fee = update.fee;
            token.priceMetrics.transactions = update.transactions;
            
            // Track price direction for animation
            state.priceDirections[update.tokenId] = update.direction;
            break;
          }
        }
      });
      state.lastUpdate = Date.now();
    },
    
    // Clear price direction (after animation)
    clearPriceDirection: (state, action: PayloadAction<string>) => {
      delete state.priceDirections[action.payload];
    },
    
    // Update token engagement
    updateEngagement: (
      state,
      action: PayloadAction<{
        tokenId: string;
        likes?: number;
        dislikes?: number;
        views?: number;
      }>
    ) => {
      for (const phase of ["new_pairs", "final_stretch", "migrated"] as TokenPhase[]) {
        const token = state.items[phase].find((t) => t.id === action.payload.tokenId);
        if (token) {
          if (action.payload.likes !== undefined) {
            token.engagement.likes = action.payload.likes;
          }
          if (action.payload.dislikes !== undefined) {
            token.engagement.dislikes = action.payload.dislikes;
          }
          if (action.payload.views !== undefined) {
            token.engagement.views = action.payload.views;
          }
          break;
        }
      }
    },
    
    // Move token between columns (e.g., from final_stretch to migrated)
    moveToken: (
      state,
      action: PayloadAction<{ tokenId: string; fromPhase: TokenPhase; toPhase: TokenPhase }>
    ) => {
      const { tokenId, fromPhase, toPhase } = action.payload;
      const tokenIndex = state.items[fromPhase].findIndex((t) => t.id === tokenId);
      
      if (tokenIndex !== -1) {
        const [token] = state.items[fromPhase].splice(tokenIndex, 1);
        token.phase = toPhase;
        state.items[toPhase].unshift(token);
      }
      state.lastUpdate = Date.now();
    },
  },
});

export const {
  setLoading,
  setError,
  setTokens,
  addToken,
  removeToken,
  updatePrices,
  clearPriceDirection,
  updateEngagement,
  moveToken,
} = tokensSlice.actions;

export default tokensSlice.reducer;

