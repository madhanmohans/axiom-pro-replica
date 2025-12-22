// Protocol/DEX types
export type Protocol = 
  | "pump_v1"
  | "pump_amm"
  | "virtual_curve"
  | "launchlab"
  | "meteora_amm"
  | "meteora_amm_v2"
  | "raydium_cpmm"
  | "raydium_amm";

export type TokenPhase = "new_pairs" | "final_stretch" | "migrated";

// CEX listing info
export type CEX = 
  | "binance"
  | "bybit"
  | "kucoin"
  | "coinex"
  | "gate"
  | "indodax"
  | "mexc"
  | "okx";

// Social links
export interface SocialLinks {
  twitter?: string;
  website?: string;
  telegram?: string;
  pumpFun?: string;
  bonkFun?: string;
  devFun?: string;
}

// Engagement metrics
export interface EngagementMetrics {
  views: number;
  likes: number;
  dislikes: number;
  mutes: number;
  comments: number;
  totalInteractions: string; // e.g., "0/1", "4/5"
}

// Risk/health metrics (percentages)
export interface RiskMetrics {
  health: number;        // Health score (0-100)
  developerSell: number | "DS"; // Dev sell percentage or "DS" tag
  holdersScore: number;  // Holders distribution score
  rugScore: number;      // Rug pull risk
  concentration: number; // Whale concentration
  age?: string;          // Time since creation for some metrics
}

// Price metrics
export interface PriceMetrics {
  marketCap: number;      // MC in USD
  volume: number;         // V in USD
  fee: number;            // F in SOL
  transactions: number;   // TX count
}

// Token data structure
export interface Token {
  id: string;
  address: string;           // Contract address
  displayAddress: string;    // Truncated display address (e.g., "7FRV...xm9F")
  symbol: string;
  name: string;
  image?: string;
  protocol: Protocol;
  phase: TokenPhase;
  
  // Timing
  createdAt: Date;
  age: string;              // Display string (e.g., "6s", "2m", "1d")
  countdown?: string;       // For pump tokens (e.g., "23:59:53")
  
  // Social
  socials: SocialLinks;
  
  // Engagement
  engagement: EngagementMetrics;
  
  // Metrics
  priceMetrics: PriceMetrics;
  riskMetrics: RiskMetrics;
  
  // Tags/badges
  cexListings?: CEX[];
  hasDeveloperSell?: boolean;
  isPaid?: boolean;
  isVerified?: boolean;
  
  // User interaction state
  userSolAmount: number;    // Amount of SOL to buy
}

// Column configuration
export interface ColumnConfig {
  id: TokenPhase;
  title: string;
  solFilter: number;
  activePhases: ("P1" | "P2" | "P3")[];
  tokens: Token[];
  isLoading: boolean;
  error?: string;
}

// Sorting options
export type SortField = 
  | "marketCap"
  | "volume"
  | "fee"
  | "transactions"
  | "age"
  | "health"
  | "engagement";

export type SortDirection = "asc" | "desc";

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}

// Filter presets
export interface FilterPreset {
  id: string;
  name: string;
  columns: {
    [key in TokenPhase]?: {
      solFilter: number;
      activePhases: ("P1" | "P2" | "P3")[];
    };
  };
}

// WebSocket update types
export interface PriceUpdate {
  tokenId: string;
  marketCap: number;
  volume: number;
  fee: number;
  transactions: number;
  direction: "up" | "down" | "neutral";
}

export interface TokenStreamUpdate {
  type: "new" | "update" | "remove";
  token: Token;
  column: TokenPhase;
}

