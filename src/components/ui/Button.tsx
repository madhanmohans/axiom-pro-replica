"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "primary" | "secondary" | "ghost" | "danger" | "buy";
  size?: "xs" | "sm" | "md" | "lg";
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", isLoading, disabled, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center gap-1.5 font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-offset-2 focus-visible:ring-offset-bg-body disabled:opacity-50 disabled:cursor-not-allowed";
    
    const variants = {
      default: "bg-bg-surface border border-border-subtle text-text-primary hover:bg-bg-surface-hover hover:border-border-muted",
      primary: "bg-accent-blue text-white hover:bg-accent-blue/90",
      secondary: "bg-bg-card border border-border-subtle text-text-secondary hover:text-text-primary hover:bg-bg-card-hover",
      ghost: "text-text-secondary hover:text-text-primary hover:bg-bg-surface-hover",
      danger: "bg-accent-danger text-white hover:bg-accent-danger/90",
      buy: "bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan hover:bg-accent-cyan/20 hover:border-accent-cyan/50",
    };
    
    const sizes = {
      xs: "h-6 px-2 text-2xs rounded",
      sm: "h-7 px-2.5 text-xs rounded",
      md: "h-8 px-3 text-sm rounded-md",
      lg: "h-9 px-4 text-base rounded-md",
    };
    
    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };

