"use client";

import { memo } from "react";
import { cn, formatCompact, formatSol } from "@/lib/utils";

interface MetricBlockProps {
  label: string;
  value: number;
  type?: "usd" | "sol" | "count";
  subValue?: string | number;
  subLabel?: string;
  className?: string;
  priceDirection?: "up" | "down" | "neutral";
}

function MetricBlockComponent({
  label,
  value,
  type = "usd",
  subValue,
  subLabel,
  className,
  priceDirection = "neutral",
}: MetricBlockProps) {
  // Format value based on type
  const formatValue = () => {
    switch (type) {
      case "usd":
        return formatCompact(value);
      case "sol":
        return formatSol(value);
      case "count":
        return value.toString();
      default:
        return value.toString();
    }
  };
  
  const formattedValue = formatValue();
  
  // Animation class for price changes
  const priceAnimationClass = 
    priceDirection === "up" ? "animate-price-up" :
    priceDirection === "down" ? "animate-price-down" : "";
  
  return (
    <div className={cn("flex flex-col gap-0.5", className)}>
      <span className="text-[10px] text-text-muted uppercase tracking-wide font-medium">
        {label}
      </span>
      <div className="flex items-center gap-1">
        <span className={cn(
          "text-xs font-medium text-text-primary",
          priceAnimationClass
        )}>
          {type === "sol" && typeof formattedValue === "object" ? (
            <>
              {formattedValue.main}
              {formattedValue.subscript && (
                <sub className="text-[8px] text-text-muted">{formattedValue.subscript}</sub>
              )}
              {formattedValue.suffix}
            </>
          ) : (
            formattedValue
          )}
        </span>
        {subLabel && subValue !== undefined && (
          <span className="text-[10px] text-text-muted">
            {subLabel} {subValue}
          </span>
        )}
      </div>
    </div>
  );
}

export const MetricBlock = memo(MetricBlockComponent);

// Combined metrics for the token row
interface PriceMetricsProps {
  marketCap: number;
  volume: number;
  fee: number;
  transactions: number;
  className?: string;
  priceDirection?: "up" | "down" | "neutral";
}

function PriceMetricsComponent({
  marketCap,
  volume,
  fee,
  transactions,
  className,
  priceDirection,
}: PriceMetricsProps) {
  const solFormatted = formatSol(fee);
  
  return (
    <div className={cn("flex items-start gap-3", className)}>
      {/* Market Cap */}
      <div className="flex flex-col gap-0.5 min-w-[48px]">
        <span className="text-[10px] text-text-muted font-medium">MC</span>
        <span className={cn(
          "text-xs font-medium text-text-primary",
          priceDirection === "up" && "animate-price-up",
          priceDirection === "down" && "animate-price-down"
        )}>
          {formatCompact(marketCap)}
        </span>
      </div>
      
      {/* Volume */}
      <div className="flex flex-col gap-0.5 min-w-[40px]">
        <span className="text-[10px] text-text-muted font-medium">V</span>
        <span className="text-xs font-medium text-text-primary">
          {formatCompact(volume)}
        </span>
      </div>
      
      {/* Fee and TX combined */}
      <div className="flex flex-col gap-0.5">
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-text-muted font-medium">F</span>
          <span className="text-xs font-medium text-text-primary flex items-baseline">
            <img src="/sol.svg" alt="SOL" className="h-2.5 w-2.5 mr-0.5 inline-block" />
            {solFormatted.main}
            {solFormatted.subscript && (
              <sub className="text-[8px] text-text-muted">{solFormatted.subscript}</sub>
            )}
            {solFormatted.suffix}
          </span>
        </div>
        <span className="text-[10px] text-text-muted">TX {transactions}</span>
      </div>
    </div>
  );
}

export const PriceMetrics = memo(PriceMetricsComponent);

