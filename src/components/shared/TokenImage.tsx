"use client";

import { memo, useState } from "react";
import { cn } from "@/lib/utils";
import { BadgeCheck, AlertCircle } from "lucide-react";
import { Tooltip } from "@/components/ui";

interface TokenImageProps {
  src?: string;
  name: string;
  symbol: string;
  isVerified?: boolean;
  hasWarning?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function TokenImageComponent({
  src,
  name,
  symbol,
  isVerified,
  hasWarning,
  size = "md",
  className,
}: TokenImageProps) {
  const [hasError, setHasError] = useState(false);
  
  const sizes = {
    sm: { container: "h-8 w-8", badge: "h-3 w-3" },
    md: { container: "h-10 w-10", badge: "h-3.5 w-3.5" },
    lg: { container: "h-12 w-12", badge: "h-4 w-4" },
  };
  
  const sizeConfig = sizes[size];
  
  // Generate gradient background from symbol for fallback
  const generateGradient = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h1 = hash % 360;
    const h2 = (hash * 2) % 360;
    return `linear-gradient(135deg, hsl(${h1}, 70%, 50%), hsl(${h2}, 70%, 40%))`;
  };
  
  return (
    <div className={cn("relative flex-shrink-0", className)}>
      <div
        className={cn(
          "rounded-lg overflow-hidden bg-bg-surface flex items-center justify-center",
          sizeConfig.container
        )}
      >
        {src && !hasError ? (
          <img
            src={src}
            alt={name}
            className="h-full w-full object-cover"
            onError={() => setHasError(true)}
          />
        ) : (
          <div
            className="h-full w-full flex items-center justify-center text-white font-bold text-sm"
            style={{ background: generateGradient(symbol) }}
          >
            {symbol.charAt(0).toUpperCase()}
          </div>
        )}
      </div>
      
      {/* Verification badge */}
      {isVerified && (
        <Tooltip content="Verified">
          <div className={cn(
            "absolute -bottom-0.5 -right-0.5 rounded-full bg-accent-blue p-0.5",
          )}>
            <BadgeCheck className={cn(sizeConfig.badge, "text-white")} />
          </div>
        </Tooltip>
      )}
      
      {/* Warning badge */}
      {hasWarning && !isVerified && (
        <Tooltip content="Potential risk">
          <div className={cn(
            "absolute -bottom-0.5 -right-0.5 rounded-full bg-accent-warning p-0.5",
          )}>
            <AlertCircle className={cn(sizeConfig.badge, "text-bg-body")} />
          </div>
        </Tooltip>
      )}
    </div>
  );
}

export const TokenImage = memo(TokenImageComponent);

