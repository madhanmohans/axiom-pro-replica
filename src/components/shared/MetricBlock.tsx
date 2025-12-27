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
          {typeof formattedValue === "object" ? (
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
  layout?: "row" | "compact"; // Added layout prop
}

function PriceMetricsComponent({
  marketCap,
  volume,
  fee,
  transactions,
  className,
  priceDirection,
  layout = "row",
}: PriceMetricsProps) {
  const solFormatted = formatSol(fee);

  if (layout === "compact") {
    // Just MC and Volume for top row placement if needed, or specific compact style
    return (
      <div className={cn("flex items-center gap-3", className)}>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-text-muted font-medium uppercase tracking-wider">MC</span>
          <span className={cn(
            "text-xs font-bold",
            priceDirection === "up" ? "text-accent-positive" :
              priceDirection === "down" ? "text-accent-danger" : "text-text-primary"
          )}>
            {formatCompact(marketCap)}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-text-muted font-medium uppercase tracking-wider">V</span>
          <span className="text-xs font-bold text-text-primary">{formatCompact(volume)}</span>
        </div>
      </div>
    )
  }

  return (
    <div className={cn("flex items-start justify-between w-full", className)}>
      {/* Fee (FSOL) & TX - Left aligned usually in bottom row */}
      <div className="flex gap-3">
        <div className="flex flex-col md:flex-row md:items-baseline gap-1">
          <span className="text-[10px] text-text-muted font-medium uppercase">F</span>
          <span className="text-xs text-text-primary">
            {solFormatted.main}
            <span className="text-[10px] text-text-muted">{solFormatted.suffix}</span>
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-baseline gap-1">
          <span className="text-[10px] text-text-muted font-medium uppercase">TX</span>
          <span className="text-xs text-text-primary">{transactions}</span>
        </div>
      </div>

      {/* MC & Vol - Right aligned usually */}
      {/* Note: In the new design, MC/Vol might be in the header, so this component might only be used for the bottom row stats (F & TX) if we split them. 
           However, I will keep all here but styled for the 'row' case which might be used elsewhere or legacy. 
           The 'compact' usage above is what TokenCard likely wants for the header.
       */}
    </div>
  );
}

export const PriceMetrics = memo(PriceMetricsComponent);

