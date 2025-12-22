import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background colors
        "bg-body": "#050609",
        "bg-surface": "#0a0d13",
        "bg-surface-hover": "#0f1219",
        "bg-card": "#0d1117",
        "bg-card-hover": "#151b23",
        "bg-input": "#0d1117",
        
        // Border colors
        "border-subtle": "#1a1f2b",
        "border-muted": "#262d3b",
        "border-accent": "#3b82f6",
        
        // Text colors
        "text-primary": "#f9fafb",
        "text-secondary": "#9ca3af",
        "text-muted": "#6b7280",
        "text-disabled": "#4b5563",
        
        // Accent colors
        "accent-positive": "#22c55e",
        "accent-positive-dim": "rgba(34, 197, 94, 0.15)",
        "accent-warning": "#facc15",
        "accent-warning-dim": "rgba(250, 204, 21, 0.15)",
        "accent-danger": "#ef4444",
        "accent-danger-dim": "rgba(239, 68, 68, 0.15)",
        "accent-blue": "#3b82f6",
        "accent-blue-dim": "rgba(59, 130, 246, 0.15)",
        "accent-purple": "#a855f7",
        "accent-purple-dim": "rgba(168, 85, 247, 0.15)",
        "accent-orange": "#f97316",
        "accent-orange-dim": "rgba(249, 115, 22, 0.15)",
        "accent-cyan": "#06b6d4",
        "accent-cyan-dim": "rgba(6, 182, 212, 0.15)",
        
        // Status colors
        "status-success": "#22c55e",
        "status-warning": "#facc15",
        "status-error": "#ef4444",
        "status-info": "#3b82f6",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'SF Pro Text', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
        xs: ["0.6875rem", { lineHeight: "1rem" }],
        sm: ["0.75rem", { lineHeight: "1.125rem" }],
        base: ["0.8125rem", { lineHeight: "1.25rem" }],
        lg: ["0.875rem", { lineHeight: "1.375rem" }],
        xl: ["1rem", { lineHeight: "1.5rem" }],
      },
      spacing: {
        "0.5": "2px",
        "1": "4px",
        "1.5": "6px",
        "2": "8px",
        "2.5": "10px",
        "3": "12px",
        "3.5": "14px",
        "4": "16px",
        "5": "20px",
        "6": "24px",
        "7": "28px",
        "8": "32px",
      },
      borderRadius: {
        DEFAULT: "4px",
        sm: "2px",
        md: "6px",
        lg: "8px",
        xl: "12px",
      },
      boxShadow: {
        "glow-sm": "0 0 8px rgba(59, 130, 246, 0.25)",
        "glow-md": "0 0 16px rgba(59, 130, 246, 0.35)",
        "glow-green": "0 0 8px rgba(34, 197, 94, 0.25)",
        "glow-red": "0 0 8px rgba(239, 68, 68, 0.25)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2s linear infinite",
        "fade-in": "fadeIn 0.2s ease-out",
        "slide-in": "slideIn 0.2s ease-out",
        "price-up": "priceUp 0.5s ease-out",
        "price-down": "priceDown 0.5s ease-out",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideIn: {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        priceUp: {
          "0%": { color: "inherit" },
          "25%": { color: "#22c55e" },
          "100%": { color: "inherit" },
        },
        priceDown: {
          "0%": { color: "inherit" },
          "25%": { color: "#ef4444" },
          "100%": { color: "inherit" },
        },
      },
      transitionDuration: {
        "150": "150ms",
        "200": "200ms",
      },
    },
  },
  plugins: [],
};
export default config;
