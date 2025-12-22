import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Merge Tailwind classes with clsx
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Format number to compact notation (e.g., 3.56K, 1.2M)
export function formatCompact(num: number): string {
  if (num === 0) return "$0";
  
  const absNum = Math.abs(num);
  
  if (absNum >= 1_000_000_000) {
    return `$${(num / 1_000_000_000).toFixed(2)}B`;
  }
  if (absNum >= 1_000_000) {
    return `$${(num / 1_000_000).toFixed(2)}M`;
  }
  if (absNum >= 1_000) {
    return `$${(num / 1_000).toFixed(absNum >= 10_000 ? 0 : 1)}K`;
  }
  if (absNum >= 100) {
    return `$${num.toFixed(0)}`;
  }
  if (absNum >= 1) {
    return `$${num.toFixed(0)}`;
  }
  return `$${num.toFixed(2)}`;
}

// Format SOL amount with scientific notation for small values
export function formatSol(num: number): { main: string; subscript?: string; suffix?: string } {
  if (num === 0) return { main: "0" };
  
  if (num >= 1) {
    return { main: num.toFixed(num >= 10 ? 2 : 3) };
  }
  
  // For small numbers, use scientific notation style (e.g., 0.03 -> 0.02|3)
  const str = num.toFixed(10);
  const match = str.match(/^0\.(0*)([1-9]\d*)$/);
  
  if (match) {
    const zeros = match[1].length;
    const significant = match[2].substring(0, 3);
    
    if (zeros >= 2) {
      return {
        main: "0.0",
        subscript: zeros.toString(),
        suffix: significant.substring(0, 2),
      };
    }
  }
  
  return { main: num.toFixed(3) };
}

// Format time ago (e.g., "6s", "2m", "1d", "11mo")
export function formatTimeAgo(date: Date): string {
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (seconds < 60) return `${seconds}s`;
  
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d`;
  
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo`;
  
  const years = Math.floor(months / 12);
  return `${years}y`;
}

// Format countdown timer (e.g., "23:59:53")
export function formatCountdown(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

// Truncate address (e.g., "7FRV...xm9F")
export function truncateAddress(address: string, start = 4, end = 4): string {
  if (address.length <= start + end + 3) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}

// Format number with commas
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-US").format(num);
}

// Format percentage
export function formatPercentage(num: number): string {
  return `${num}%`;
}

// Debounce function
export function debounce<T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Throttle function
export function throttle<T extends (...args: Parameters<T>) => ReturnType<T>>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle = false;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Generate random ID
export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

// Check if color should be positive/negative based on value
export function getValueColor(value: number, threshold = 50): "positive" | "warning" | "danger" | "neutral" {
  if (value >= 70) return "positive";
  if (value >= threshold) return "warning";
  if (value > 0) return "danger";
  return "neutral";
}

// Deep clone object
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

// Sleep utility for async operations
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

