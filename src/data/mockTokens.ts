import { Token, Protocol, TokenPhase, CEX } from "@/types/token";

// Helper to generate random token data
function generateToken(overrides: Partial<Token> = {}): Token {
  const protocols: Protocol[] = [
    "pump_v1",
    "pump_amm",
    "virtual_curve",
    "launchlab",
    "meteora_amm",
    "meteora_amm_v2",
    "raydium_cpmm",
  ];
  
  const names = [
    ["MOOSE", "The Spirit Moose"],
    ["MIDGET", "Midget Horse"],
    ["NUTMEG", "Representative Nutmeg"],
    ["GROKONAUT", "GROKONAUTCoin"],
    ["Google AI", "Google AI"],
    ["XMAS", "Mems tree"],
    ["SNWGLD", "SnowGold"],
    ["MT", "Missile toad"],
    ["Snow", "Snow"],
    ["BEAST", "MR BEAST ✅"],
    ["KAY!", "Live and Confused Coin"],
    ["NVIDIA", "NVIDIA MEME Token"],
    ["GUESS", "Guess Higher or Lower"],
    ["TEST", "deploy on snowbot"],
    ["ILR", "International Law Respector"],
    ["Nutmeg", "Rep. Nutmeg"],
    ["TROLSM", "TROLLSNOWMAN"],
    ["PONZI", "Ponzinomics"],
    ["MAN", "Control Yourself Be a Man"],
    ["ZKFG", "ZKForge"],
    ["NYX", "NYXPUMP"],
    ["TROLL", "TROLL (SOL)"],
  ];
  
  const randomName = names[Math.floor(Math.random() * names.length)];
  const randomProtocol = protocols[Math.floor(Math.random() * protocols.length)];
  const randomAddress = generateRandomAddress();
  
  const createdAt = new Date(Date.now() - Math.random() * 86400000 * 7);
  
  return {
    id: generateRandomId(),
    address: randomAddress,
    displayAddress: truncateAddr(randomAddress),
    symbol: randomName[0],
    name: randomName[1],
    image: `/tokens/${randomName[0].toLowerCase()}.png`,
    protocol: randomProtocol,
    phase: "new_pairs",
    createdAt,
    age: formatAge(createdAt),
    countdown: Math.random() > 0.7 ? generateCountdown() : undefined,
    socials: {
      twitter: Math.random() > 0.3 ? `https://x.com/${randomName[0].toLowerCase()}` : undefined,
      website: Math.random() > 0.5 ? `https://${randomName[0].toLowerCase()}.io` : undefined,
      telegram: Math.random() > 0.7 ? `https://t.me/${randomName[0].toLowerCase()}` : undefined,
      pumpFun: randomProtocol.includes("pump") ? `https://pump.fun/coin/${randomAddress}` : undefined,
    },
    engagement: {
      views: Math.floor(Math.random() * 500),
      likes: Math.floor(Math.random() * 50),
      dislikes: Math.floor(Math.random() * 10),
      mutes: Math.floor(Math.random() * 5),
      comments: Math.floor(Math.random() * 100),
      totalInteractions: `${Math.floor(Math.random() * 10)}/${Math.floor(Math.random() * 10) + 1}`,
    },
    priceMetrics: {
      marketCap: Math.random() * 1000000 + 3000,
      volume: Math.random() * 100000 + 100,
      fee: Math.random() * 2,
      transactions: Math.floor(Math.random() * 1000) + 5,
    },
    riskMetrics: {
      health: Math.floor(Math.random() * 100),
      developerSell: Math.random() > 0.8 ? "DS" : Math.floor(Math.random() * 100),
      holdersScore: Math.floor(Math.random() * 100),
      rugScore: Math.floor(Math.random() * 100),
      concentration: Math.floor(Math.random() * 100),
      age: formatAge(createdAt),
    },
    cexListings: generateCexListings(),
    hasDeveloperSell: Math.random() > 0.7,
    isPaid: Math.random() > 0.9,
    isVerified: Math.random() > 0.85,
    userSolAmount: 0,
    ...overrides,
  };
}

function generateRandomId(): string {
  return Math.random().toString(36).substring(2, 15);
}

function generateRandomAddress(): string {
  const chars = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let address = "";
  for (let i = 0; i < 44; i++) {
    address += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return address;
}

function truncateAddr(address: string): string {
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
}

function formatAge(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d`;
  const months = Math.floor(days / 30);
  return `${months}mo`;
}

function generateCountdown(): string {
  const h = Math.floor(Math.random() * 24);
  const m = Math.floor(Math.random() * 60);
  const s = Math.floor(Math.random() * 60);
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

function generateCexListings(): CEX[] {
  const cexes: CEX[] = ["binance", "bybit", "kucoin", "coinex", "gate", "indodax"];
  const numListings = Math.random() > 0.8 ? Math.floor(Math.random() * 3) : 0;
  const listings: CEX[] = [];
  
  for (let i = 0; i < numListings; i++) {
    const cex = cexes[Math.floor(Math.random() * cexes.length)];
    if (!listings.includes(cex)) {
      listings.push(cex);
    }
  }
  
  return listings;
}

// Generate mock data for all columns
export const mockNewPairs: Token[] = Array.from({ length: 10 }, () => 
  generateToken({ phase: "new_pairs" })
);

export const mockFinalStretch: Token[] = Array.from({ length: 10 }, () =>
  generateToken({ phase: "final_stretch" })
);

export const mockMigrated: Token[] = Array.from({ length: 10 }, () =>
  generateToken({ phase: "migrated" })
);

// Pre-defined realistic tokens based on the screenshot
export const realisticTokens: Record<TokenPhase, Token[]> = {
  new_pairs: [
    {
      id: "1",
      address: "7FRVKbLRDwHZCvhGp5BQgtFBX8GhGgTJjEH19GTixm9F",
      displayAddress: "7FRV...xm9F",
      symbol: "MOOSE",
      name: "The Spirit Moose",
      protocol: "virtual_curve",
      phase: "new_pairs",
      createdAt: new Date(Date.now() - 6000),
      age: "6s",
      socials: {
        twitter: "https://x.com/blackdev67/status/2002837295649501395",
        website: "https://x.com/i/trending/2002550590879023433",
      },
      engagement: { views: 5, likes: 1, dislikes: 0, mutes: 0, comments: 0, totalInteractions: "4/5" },
      priceMetrics: { marketCap: 41700, volume: 11000, fee: 0.001, transactions: 10 },
      riskMetrics: { health: 74, developerSell: 74, holdersScore: 74, rugScore: 0, concentration: 0, age: "23m" },
      userSolAmount: 0,
    },
    {
      id: "2",
      address: "8BN3n1J3DvqYGAdQeRgRHhPYEzNyZguSkoka8Jnqpump",
      displayAddress: "8BN3...pump",
      symbol: "MIDGET",
      name: "Midget Horse",
      protocol: "pump_v1",
      phase: "new_pairs",
      createdAt: new Date(Date.now() - 7000),
      age: "7s",
      countdown: "23:59:53",
      socials: {
        pumpFun: "https://pump.fun/coin/8BN3n1J3DvqYGAdQeRgRHhPYEzNyZguSkoka8Jnqpump",
      },
      engagement: { views: 1, likes: 0, dislikes: 0, mutes: 0, comments: 2, totalInteractions: "0/4" },
      priceMetrics: { marketCap: 3300, volume: 32, fee: 0.02, transactions: 6 },
      riskMetrics: { health: 1, developerSell: 1, holdersScore: 1, rugScore: 0, concentration: 0, age: "10mo" },
      userSolAmount: 0,
    },
    {
      id: "3",
      address: "GoSNApWavTK7WFrKkkCpVP6CLm9FYSKQW9Mau54DF55q",
      displayAddress: "GoSN...F55q",
      symbol: "NUTMEG",
      name: "Representative Nutmeg",
      protocol: "launchlab",
      phase: "new_pairs",
      createdAt: new Date(Date.now() - 7000),
      age: "7s",
      socials: {
        twitter: "https://x.com/RepNutmeg",
        pumpFun: "https://bonk.fun/token/GoSNApWavTK7WFrKkkCpVP6CLm9FYSKQW9Mau54DF55q",
      },
      engagement: { views: 6, likes: 6, dislikes: 0, mutes: 0, comments: 7, totalInteractions: "6/1205" },
      priceMetrics: { marketCap: 6610, volume: 2000, fee: 0.047, transactions: 10 },
      riskMetrics: { health: 23, developerSell: 10, holdersScore: 10, rugScore: 0, concentration: 0, age: "13d" },
      cexListings: ["gate"],
      userSolAmount: 0,
    },
    {
      id: "4",
      address: "9qRLgfD95XFXT2omnLStpeKkofx5KuwivsXpS1Appump",
      displayAddress: "9qRL...pump",
      symbol: "GROKONAUT",
      name: "GROKONAUTCoin",
      protocol: "pump_v1",
      phase: "new_pairs",
      createdAt: new Date(Date.now() - 12000),
      age: "12s",
      countdown: "23:59:48",
      socials: {
        twitter: "https://x.com/GrokonautCoin",
        pumpFun: "https://pump.fun/coin/9qRLgfD95XFXT2omnLStpeKkofx5KuwivsXpS1Appump",
      },
      engagement: { views: 2, likes: 0, dislikes: 0, mutes: 0, comments: 0, totalInteractions: "0/2" },
      priceMetrics: { marketCap: 6080, volume: 236, fee: 0.023, transactions: 10 },
      riskMetrics: { health: 2, developerSell: 2, holdersScore: 2, rugScore: 0, concentration: 0, age: "11mo" },
      cexListings: ["indodax"],
      userSolAmount: 0,
    },
    {
      id: "5",
      address: "3v931BYwGJWK5edij2ZF72UwQFEiZstoifSX8jbL9a4v",
      displayAddress: "3v93...9a4v",
      symbol: "Google AI",
      name: "Google AI",
      protocol: "virtual_curve",
      phase: "new_pairs",
      createdAt: new Date(Date.now() - 12000),
      age: "12s",
      socials: {
        twitter: "https://x.com/GoogleAI",
        website: "https://ai.google/",
      },
      engagement: { views: 11, likes: 1, dislikes: 0, mutes: 0, comments: 0, totalInteractions: "0/1" },
      priceMetrics: { marketCap: 666000, volume: 18000, fee: 0.001, transactions: 15 },
      riskMetrics: { health: 19, developerSell: 0, holdersScore: 19, rugScore: 0, concentration: 0, age: "41s" },
      userSolAmount: 0,
    },
    {
      id: "6",
      address: "Fj1V7WAo4EZE79gryEmKgzgm3aNVWmAtZMZMi6GQzwQj",
      displayAddress: "Fj1V...zwQj",
      symbol: "XMAS",
      name: "Mems tree",
      protocol: "virtual_curve",
      phase: "new_pairs",
      createdAt: new Date(Date.now() - 19000),
      age: "19s",
      socials: {},
      engagement: { views: 18, likes: 1, dislikes: 0, mutes: 0, comments: 2, totalInteractions: "2/3" },
      priceMetrics: { marketCap: 44300, volume: 11000, fee: 0.003, transactions: 29 },
      riskMetrics: { health: 74, developerSell: 73, holdersScore: 73, rugScore: 0, concentration: 0, age: "6m" },
      userSolAmount: 0,
    },
    {
      id: "7",
      address: "HaGDDhd3GSWZ7J6SmTAV2MNJ5tW1gbRaNknXrk5Jpump",
      displayAddress: "HaGD...pump",
      symbol: "SNWGLD",
      name: "SnowGold",
      protocol: "pump_v1",
      phase: "new_pairs",
      createdAt: new Date(Date.now() - 20000),
      age: "20s",
      socials: {
        pumpFun: "https://pump.fun/coin/HaGDDhd3GSWZ7J6SmTAV2MNJ5tW1gbRaNknXrk5Jpump",
      },
      engagement: { views: 1, likes: 0, dislikes: 0, mutes: 0, comments: 1, totalInteractions: "0/33" },
      priceMetrics: { marketCap: 3550, volume: 0, fee: 0.002, transactions: 2 },
      riskMetrics: { health: 0, developerSell: 0, holdersScore: 0, rugScore: 0, concentration: 0, age: "4mo" },
      userSolAmount: 0,
    },
    {
      id: "8",
      address: "Hfp6LquJ2BbfGWSJozYLLKPGwfyUpoioffwUgEWhpump",
      displayAddress: "Hfp6...pump",
      symbol: "MT",
      name: "Missile toad",
      protocol: "pump_v1",
      phase: "new_pairs",
      createdAt: new Date(Date.now() - 26000),
      age: "26s",
      socials: {
        twitter: "https://x.com/aivaultist/status/2003085602405888038",
        website: "https://knowyourmeme.com/memes/missile-toad",
        pumpFun: "https://pump.fun/coin/Hfp6LquJ2BbfGWSJozYLLKPGwfyUpoioffwUgEWhpump",
      },
      engagement: { views: 6, likes: 1, dislikes: 0, mutes: 0, comments: 5, totalInteractions: "0/22" },
      priceMetrics: { marketCap: 4040, volume: 1000, fee: 0.024, transactions: 17 },
      riskMetrics: { health: 7, developerSell: "DS", holdersScore: 0, rugScore: 0, concentration: 0, age: "1d" },
      userSolAmount: 0,
    },
    {
      id: "9",
      address: "76WRLM28426zyUAzknHE6SrRTgq5oj8omFUQdgSKpump",
      displayAddress: "76WR...pump",
      symbol: "Snow",
      name: "Snow",
      protocol: "pump_v1",
      phase: "new_pairs",
      createdAt: new Date(Date.now() - 27000),
      age: "27s",
      socials: {
        twitter: "https://x.com/snowtoken_sol/status/1998476166135455766",
        website: "https://www.snowtoken.lol/",
        pumpFun: "https://pump.fun/coin/76WRLM28426zyUAzknHE6SrRTgq5oj8omFUQdgSKpump",
      },
      engagement: { views: 1, likes: 0, dislikes: 0, mutes: 0, comments: 33, totalInteractions: "0/1" },
      priceMetrics: { marketCap: 3630, volume: 3000, fee: 0.178, transactions: 32 },
      riskMetrics: { health: 1, developerSell: 1, holdersScore: 1, rugScore: 0, concentration: 0 },
      userSolAmount: 0,
    },
  ],
  final_stretch: [
    {
      id: "fs1",
      address: "Fj1V7WAo4EZE79gryEmKgzgm3aNVWmAtZMZMi6GQzwQj",
      displayAddress: "Fj1V...zwQj",
      symbol: "XMAS",
      name: "Mems tree",
      protocol: "virtual_curve",
      phase: "final_stretch",
      createdAt: new Date(Date.now() - 19000),
      age: "19s",
      socials: {},
      engagement: { views: 18, likes: 1, dislikes: 0, mutes: 0, comments: 2, totalInteractions: "2/3" },
      priceMetrics: { marketCap: 44300, volume: 11000, fee: 0.003, transactions: 29 },
      riskMetrics: { health: 74, developerSell: 73, holdersScore: 73, rugScore: 0, concentration: 0, age: "6m" },
      userSolAmount: 0,
    },
    {
      id: "fs2",
      address: "3v931BYwGJWK5edij2ZF72UwQFEiZstoifSX8jbL9a4v",
      displayAddress: "3v93...9a4v",
      symbol: "Google AI",
      name: "Google AI",
      protocol: "virtual_curve",
      phase: "final_stretch",
      createdAt: new Date(Date.now() - 12000),
      age: "12s",
      socials: {
        twitter: "https://x.com/GoogleAI",
        website: "https://ai.google/",
      },
      engagement: { views: 11, likes: 1, dislikes: 0, mutes: 0, comments: 0, totalInteractions: "0/1" },
      priceMetrics: { marketCap: 666000, volume: 18000, fee: 0.001, transactions: 15 },
      riskMetrics: { health: 19, developerSell: 0, holdersScore: 19, rugScore: 0, concentration: 0, age: "41s" },
      userSolAmount: 0,
    },
    {
      id: "fs3",
      address: "7FRVKbLRDwHZCvhGp5BQgtFBX8GhGgTJjEH19GTixm9F",
      displayAddress: "7FRV...xm9F",
      symbol: "MOOSE",
      name: "The Spirit Moose",
      protocol: "virtual_curve",
      phase: "final_stretch",
      createdAt: new Date(Date.now() - 6000),
      age: "6s",
      socials: {
        twitter: "https://x.com/blackdev67/status/2002837295649501395",
        website: "https://x.com/i/trending/2002550590879023433",
      },
      engagement: { views: 5, likes: 1, dislikes: 0, mutes: 0, comments: 0, totalInteractions: "4/5" },
      priceMetrics: { marketCap: 41700, volume: 11000, fee: 0.001, transactions: 10 },
      riskMetrics: { health: 74, developerSell: 74, holdersScore: 74, rugScore: 0, concentration: 0, age: "23m" },
      userSolAmount: 0,
    },
    {
      id: "fs4",
      address: "CCk6wVqHUqecxmcLGY3a4dya8j2Zv2TjdjPMoWUtG5Mj",
      displayAddress: "CCk6...G5Mj",
      symbol: "GUESS",
      name: "Guess Higher or Lower",
      protocol: "virtual_curve",
      phase: "final_stretch",
      createdAt: new Date(Date.now() - 35000),
      age: "35s",
      socials: {
        twitter: "https://x.com/i/communities/2003075212578103625",
        website: "https://www.degenguess.fun/",
      },
      engagement: { views: 35, likes: 0, dislikes: 0, mutes: 0, comments: 1, totalInteractions: "1391/1392" },
      priceMetrics: { marketCap: 555000, volume: 16000, fee: 0.003, transactions: 43 },
      riskMetrics: { health: 19, developerSell: 0, holdersScore: 19, rugScore: 0, concentration: 0, age: "10d" },
      userSolAmount: 0,
    },
    {
      id: "fs5",
      address: "7i3BmFUzGYfdvmUdhC1MYSAN6AtdgSPewVMuNz4DCwse",
      displayAddress: "7i3B...Cwse",
      symbol: "TEST",
      name: "deploy on snowbot",
      protocol: "virtual_curve",
      phase: "final_stretch",
      createdAt: new Date(Date.now() - 3600000),
      age: "1h",
      socials: {
        twitter: "https://x.com/rdbotato/status/2002812309769707925",
      },
      engagement: { views: 2, likes: 0, dislikes: 0, mutes: 0, comments: 1, totalInteractions: "4/6" },
      priceMetrics: { marketCap: 42100, volume: 11000, fee: 0.002, transactions: 15 },
      riskMetrics: { health: 73, developerSell: 73, holdersScore: 73, rugScore: 0, concentration: 0, age: "1h" },
      userSolAmount: 0,
    },
    {
      id: "fs6",
      address: "F9oJv8TyNfjEiJEf2d5yQXSZo5AMZZhZBESBqcNmu263",
      displayAddress: "F9oJ...u263",
      symbol: "ILR",
      name: "International Law Respector",
      protocol: "virtual_curve",
      phase: "final_stretch",
      createdAt: new Date(Date.now() - 56000),
      age: "56s",
      socials: {
        twitter: "https://x.com/YourAnonCentral/status/1936716841529012524",
      },
      engagement: { views: 54, likes: 2, dislikes: 0, mutes: 0, comments: 2, totalInteractions: "0/1" },
      priceMetrics: { marketCap: 830000, volume: 20000, fee: 0.008, transactions: 78 },
      riskMetrics: { health: 20, developerSell: 0, holdersScore: 19, rugScore: 0, concentration: 0, age: "2m" },
      userSolAmount: 0,
    },
    {
      id: "fs7",
      address: "o8B5hrNzcSe3tVFqvoFVSsPsqyFvKnVd8PJ1DjNpump",
      displayAddress: "o8B5...pump",
      symbol: "BEAST",
      name: "MR BEAST ✅",
      protocol: "pump_v1",
      phase: "final_stretch",
      createdAt: new Date(Date.now() - 18000000),
      age: "5h",
      socials: {
        twitter: "https://x.com/MrBeast",
        website: "https://mrbeast.store/",
        pumpFun: "https://pump.fun/coin/o8B5hrNzcSe3tVFqvoFVSsPsqyFvKnVd8PJ1DjNpump",
      },
      engagement: { views: 72, likes: 1, dislikes: 0, mutes: 0, comments: 3, totalInteractions: "0/2" },
      priceMetrics: { marketCap: 35900, volume: 9000, fee: 0.188, transactions: 739 },
      riskMetrics: { health: 57, developerSell: 3, holdersScore: 57, rugScore: 0, concentration: 57, age: "7h" },
      userSolAmount: 0,
    },
    {
      id: "fs8",
      address: "21gR4grih4YeimpArGVwpX2Y5v8yLvDpv973REGzpump",
      displayAddress: "21gR...pump",
      symbol: "KAY!",
      name: "Live and Confused Coin",
      protocol: "pump_v1",
      phase: "final_stretch",
      createdAt: new Date(Date.now() - 86400000),
      age: "1d",
      socials: {
        twitter: "https://x.com/mattdelia",
        website: "https://www.patreon.com/c/MattDelia",
        pumpFun: "https://pump.fun/coin/21gR4grih4YeimpArGVwpX2Y5v8yLvDpv973REGzpump",
      },
      engagement: { views: 14, likes: 4, dislikes: 4, mutes: 0, comments: 0, totalInteractions: "0/1" },
      priceMetrics: { marketCap: 35500, volume: 38000, fee: 1.929, transactions: 474 },
      riskMetrics: { health: 73, developerSell: 11, holdersScore: 11, rugScore: 0, concentration: 0 },
      userSolAmount: 0,
    },
    {
      id: "fs9",
      address: "EdMjMGKqrhcbcs8FQpGK2kL1tPxfq4mu1SGAE3Rhpump",
      displayAddress: "EdMj...pump",
      symbol: "NVIDIA",
      name: "NVIDIA MEME Token",
      protocol: "pump_v1",
      phase: "final_stretch",
      createdAt: new Date(Date.now() - 172800000),
      age: "2d",
      socials: {
        twitter: "https://x.com/nvidia",
        website: "https://www.nvidia.com",
        pumpFun: "https://pump.fun/coin/EdMjMGKqrhcbcs8FQpGK2kL1tPxfq4mu1SGAE3Rhpump",
      },
      engagement: { views: 289, likes: 4, dislikes: 0, mutes: 0, comments: 0, totalInteractions: "0/1" },
      priceMetrics: { marketCap: 34800, volume: 12000, fee: 0.345, transactions: 3722 },
      riskMetrics: { health: 14, developerSell: 3, holdersScore: 3, rugScore: 69, concentration: 0 },
      userSolAmount: 0,
    },
  ],
  migrated: [
    {
      id: "m1",
      address: "FFeUB3jDF9Ny11paUc78DMax1rjHw2ZZUoWjVXEkqtEY",
      displayAddress: "FFeU...qtEY",
      symbol: "Nutmeg",
      name: "Rep. Nutmeg",
      protocol: "raydium_cpmm",
      phase: "migrated",
      createdAt: new Date(Date.now() - 13000),
      age: "13s",
      socials: {
        twitter: "https://x.com/RepNutmeg",
        pumpFun: "https://bonk.fun/token/FFeUB3jDF9Ny11paUc78DMax1rjHw2ZZUoWjVXEkqtEY",
      },
      engagement: { views: 354, likes: 270, dislikes: 1, mutes: 0, comments: 809, totalInteractions: "6/443" },
      priceMetrics: { marketCap: 56100, volume: 108000, fee: 9.97, transactions: 1518 },
      riskMetrics: { health: 19, developerSell: "DS", holdersScore: 0, rugScore: 4, concentration: 51, age: "1y" },
      cexListings: ["binance"],
      userSolAmount: 0,
    },
    {
      id: "m2",
      address: "6eyxuKqhQxfrtxgi1nT7RoSLzLBqpUn43y6kUhSeQTNC",
      displayAddress: "6eyx...QTNC",
      symbol: "TROLSM",
      name: "TROLLSNOWMAN",
      protocol: "meteora_amm_v2",
      phase: "migrated",
      createdAt: new Date(Date.now() - 60000),
      age: "1m",
      socials: {
        twitter: "https://x.com/i/communities/2003082655395467374",
      },
      engagement: { views: 97, likes: 0, dislikes: 0, mutes: 0, comments: 0, totalInteractions: "6/6" },
      priceMetrics: { marketCap: 66600, volume: 14000, fee: 0.022, transactions: 146 },
      riskMetrics: { health: 74, developerSell: 73, holdersScore: 73, rugScore: 0, concentration: 0, age: "27m" },
      userSolAmount: 0,
    },
    {
      id: "m3",
      address: "4A7YPe1RfipPZuahCtfbCoQWAwx3dzgYbFiWQBZwpump",
      displayAddress: "4A7Y...pump",
      symbol: "Nutmeg",
      name: "Rep. Nutmeg",
      protocol: "meteora_amm_v2",
      phase: "migrated",
      createdAt: new Date(Date.now() - 120000),
      age: "2m",
      socials: {
        twitter: "https://x.com/RepNutmeg",
      },
      engagement: { views: 5, likes: 1, dislikes: 0, mutes: 0, comments: 0, totalInteractions: "5/5" },
      priceMetrics: { marketCap: 40300, volume: 9000, fee: 0.022, transactions: 74 },
      riskMetrics: { health: 0, developerSell: "DS", holdersScore: 79, rugScore: 0, concentration: 0, age: "3d" },
      userSolAmount: 0,
    },
    {
      id: "m4",
      address: "8p7c6myJkjPVCmQ3nmg2moj2P1sX6FN8iENw4KQu6j5b",
      displayAddress: "8p7c...6j5b",
      symbol: "PONZI",
      name: "Ponzinomics",
      protocol: "meteora_amm_v2",
      phase: "migrated",
      createdAt: new Date(Date.now() - 120000),
      age: "2m",
      socials: {
        twitter: "https://x.com/Ponzinomics12/status/2003080651785068874",
        website: "https://dev.fun/p/1e991eb4c1d874555415",
      },
      engagement: { views: 229, likes: 2, dislikes: 0, mutes: 0, comments: 1, totalInteractions: "1/2" },
      priceMetrics: { marketCap: 1760000, volume: 30000, fee: 0.01, transactions: 499 },
      riskMetrics: { health: 98, developerSell: 0, holdersScore: 20, rugScore: 0, concentration: 0, age: "5m" },
      userSolAmount: 0,
    },
    {
      id: "m5",
      address: "5yduYhHrMm9UbF3AvwTiLb27R3DP3JCp3kvpMqPpump",
      displayAddress: "5ydu...pump",
      symbol: "MAN",
      name: "Control Yourself Be a Man",
      protocol: "pump_amm",
      phase: "migrated",
      createdAt: new Date(Date.now() - 120000),
      age: "2m",
      socials: {
        twitter: "https://x.com/MindMatterMoney/status/2002982471739294086",
        pumpFun: "https://pump.fun/coin/5yduYhHrMm9UbF3AvwTiLb27R3DP3JCp3kvpMqPpump",
      },
      engagement: { views: 399, likes: 56, dislikes: 0, mutes: 0, comments: 58, totalInteractions: "1/1" },
      priceMetrics: { marketCap: 139000, volume: 76000, fee: 0.38, transactions: 639 },
      riskMetrics: { health: 56, developerSell: "DS", holdersScore: 72, rugScore: 0, concentration: 50, age: "30m" },
      userSolAmount: 0,
    },
    {
      id: "m6",
      address: "BbcURpxQN2N5zQmtzSnf5p4VZ1DXTNhH5TaQauzDs6H5",
      displayAddress: "BbcU...s6H5",
      symbol: "ZKFG",
      name: "ZKForge",
      protocol: "meteora_amm",
      phase: "migrated",
      createdAt: new Date(Date.now() - 120000),
      age: "2m",
      socials: {
        twitter: "https://x.com/ZKForge_io",
        website: "https://zkforge.io/",
        telegram: "https://t.me/ZKForge_io",
      },
      engagement: { views: 159, likes: 0, dislikes: 0, mutes: 0, comments: 0, totalInteractions: "1/1" },
      priceMetrics: { marketCap: 29200, volume: 6000, fee: 0.02, transactions: 243 },
      riskMetrics: { health: 5, developerSell: 0, holdersScore: 0, rugScore: 11, concentration: 0, age: "12m" },
      userSolAmount: 0,
    },
    {
      id: "m7",
      address: "9eLM7gFTMkXypyu7fgL28PRhYGFaX4L93s6XBAPbm8sd",
      displayAddress: "9eLM...m8sd",
      symbol: "NYX",
      name: "NYXPUMP",
      protocol: "meteora_amm_v2",
      phase: "migrated",
      createdAt: new Date(Date.now() - 120000),
      age: "2m",
      socials: {},
      engagement: { views: 3, likes: 0, dislikes: 0, mutes: 0, comments: 1, totalInteractions: "1/2" },
      priceMetrics: { marketCap: 1300000, volume: 26000, fee: 0.022, transactions: 327 },
      riskMetrics: { health: 100, developerSell: 20, holdersScore: 20, rugScore: 0, concentration: 20, age: "7m" },
      userSolAmount: 0,
    },
    {
      id: "m8",
      address: "GSAiWN3QfA9aBJATdnKCdsKGRBZRFAi3VvvjCuXALEia",
      displayAddress: "GSAi...LEia",
      symbol: "TROLL",
      name: "TROLL (SOL)",
      protocol: "meteora_amm_v2",
      phase: "migrated",
      createdAt: new Date(Date.now() - 120000),
      age: "2m",
      socials: {
        twitter: "https://twitter.com/trololol_io",
        website: "https://trololol.io/",
      },
      engagement: { views: 8, likes: 0, dislikes: 0, mutes: 0, comments: 1, totalInteractions: "1/1" },
      priceMetrics: { marketCap: 1480000, volume: 28000, fee: 0.007, transactions: 39 },
      riskMetrics: { health: 100, developerSell: 20, holdersScore: 20, rugScore: 0, concentration: 0, age: "3m" },
      userSolAmount: 0,
    },
    {
      id: "m9",
      address: "9CEyHpT9dLAFAnWPf6ECJVF71rHQ9snuwrEKoBDw2BFE",
      displayAddress: "9CEy...2BFE",
      symbol: "Google AI",
      name: "Google AI",
      protocol: "meteora_amm_v2",
      phase: "migrated",
      createdAt: new Date(Date.now() - 180000),
      age: "3m",
      socials: {
        twitter: "https://x.com/GoogleAI",
        website: "https://ai.google/",
      },
      engagement: { views: 98, likes: 0, dislikes: 0, mutes: 0, comments: 1, totalInteractions: "1/1" },
      priceMetrics: { marketCap: 93300, volume: 16000, fee: 0.022, transactions: 201 },
      riskMetrics: { health: 76, developerSell: 75, holdersScore: 75, rugScore: 0, concentration: 0, age: "3m" },
      userSolAmount: 0,
    },
  ],
};

// Export all mock data
export const allMockTokens = {
  new_pairs: realisticTokens.new_pairs,
  final_stretch: realisticTokens.final_stretch,
  migrated: realisticTokens.migrated,
};

