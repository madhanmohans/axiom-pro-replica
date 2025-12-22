"use client";

import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "positive" | "warning" | "danger" | "info" | "purple" | "orange" | "cyan";
  size?: "xs" | "sm" | "md";
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", size = "sm", children, ...props }, ref) => {
    const variants = {
      default: "bg-bg-surface text-text-secondary",
      positive: "bg-accent-positive-dim text-accent-positive",
      warning: "bg-accent-warning-dim text-accent-warning",
      danger: "bg-accent-danger-dim text-accent-danger",
      info: "bg-accent-blue-dim text-accent-blue",
      purple: "bg-accent-purple-dim text-accent-purple",
      orange: "bg-accent-orange-dim text-accent-orange",
      cyan: "bg-accent-cyan-dim text-accent-cyan",
    };
    
    const sizes = {
      xs: "px-1 py-0.5 text-2xs",
      sm: "px-1.5 py-0.5 text-xs",
      md: "px-2 py-1 text-sm",
    };
    
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1 font-medium rounded whitespace-nowrap",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export { Badge };

