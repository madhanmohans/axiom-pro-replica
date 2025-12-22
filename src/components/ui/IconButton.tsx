"use client";

import { forwardRef, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { Tooltip } from "./Tooltip";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "ghost" | "active";
  size?: "xs" | "sm" | "md";
  tooltip?: string;
  tooltipSide?: "top" | "right" | "bottom" | "left";
  isActive?: boolean;
}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "sm",
      tooltip,
      tooltipSide = "top",
      isActive,
      children,
      ...props
    },
    ref
  ) => {
    const variants = {
      default: "text-text-muted hover:text-text-primary hover:bg-bg-surface-hover",
      ghost: "text-text-muted hover:text-text-secondary",
      active: "text-text-primary bg-bg-surface-hover",
    };
    
    const sizes = {
      xs: "h-5 w-5",
      sm: "h-6 w-6",
      md: "h-7 w-7",
    };
    
    const actualVariant = isActive ? "active" : variant;
    
    const button = (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded transition-colors duration-150",
          variants[actualVariant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
    
    if (tooltip) {
      return (
        <Tooltip content={tooltip} side={tooltipSide}>
          {button}
        </Tooltip>
      );
    }
    
    return button;
  }
);

IconButton.displayName = "IconButton";

export { IconButton };

