"use client";

import { forwardRef, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "ghost";
  inputSize?: "sm" | "md";
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant = "default", inputSize = "md", leftIcon, rightIcon, error, ...props }, ref) => {
    const variants = {
      default: "bg-bg-input border border-border-subtle focus:border-accent-blue",
      ghost: "bg-transparent border-none",
    };
    
    const sizes = {
      sm: "h-6 px-2 text-xs",
      md: "h-8 px-3 text-sm",
    };
    
    const hasIcons = leftIcon || rightIcon;
    
    if (hasIcons) {
      return (
        <div className="relative inline-flex items-center">
          {leftIcon && (
            <div className="absolute left-2 flex items-center text-text-muted">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={cn(
              "rounded-md text-text-primary placeholder:text-text-muted outline-none transition-colors",
              variants[variant],
              sizes[inputSize],
              leftIcon && "pl-8",
              rightIcon && "pr-8",
              error && "border-accent-danger focus:border-accent-danger",
              className
            )}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-2 flex items-center text-text-muted">
              {rightIcon}
            </div>
          )}
        </div>
      );
    }
    
    return (
      <input
        ref={ref}
        className={cn(
          "rounded-md text-text-primary placeholder:text-text-muted outline-none transition-colors",
          variants[variant],
          sizes[inputSize],
          error && "border-accent-danger focus:border-accent-danger",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };

