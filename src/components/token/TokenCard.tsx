"use client";

import { memo, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Token } from "@/types/token";
import {
  Bell,
  BellOff,
  Clock,
  Shield // Added Shield
} from "lucide-react";
import { Button, IconButton } from "@/components/ui";
import {
  ProtocolBadge,
  TokenImage,
  SocialLinks
} from "@/components/shared";
import { RiskPill } from "@/components/shared/IconMetric";
import { formatCompact } from "@/lib/utils"; // Added formatCompact import

interface TokenCardProps {
  token: Token;
  onBuy?: (token: Token, amount: number) => void;
  onClick?: (token: Token) => void;
  className?: string;
  priceDirection?: "up" | "down" | "neutral";
}

function TokenCardComponent({
  token,
  onBuy,
  onClick,
  className,
  priceDirection = "neutral"
}: TokenCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = useCallback(() => {
    onClick?.(token);
  }, [onClick, token]);

  const handleBuy = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onBuy?.(token, token.userSolAmount || 0);
  }, [onBuy, token]);

  return (
    <div
      className={cn(
        "group relative grid grid-cols-[auto_1fr_auto] gap-3 p-2 bg-bg-card border-b border-border-subtle hover:bg-bg-card-hover cursor-pointer transition-all duration-300 min-h-[80px]",
        // Flash background on price update
        priceDirection === "up" && "bg-accent-positive/20",
        priceDirection === "down" && "bg-accent-danger/20",
        className
      )}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left Colored Bar Indicator */}
      <div
        className={cn(
          "absolute left-0 top-0 bottom-0 w-[2px] transition-colors duration-500",
          priceDirection === "up" && "bg-accent-positive",
          priceDirection === "down" && "bg-accent-danger",
          priceDirection === "neutral" && "bg-transparent"
        )}
      />

      {/* Col 1: Image & Address */}
      <div className="flex flex-col items-center gap-1 w-[52px]">
        <div className="relative w-12 h-12">
          <TokenImage
            src={token.image}
            name={token.name}
            symbol={token.symbol}
            isVerified={token.isVerified}
            size="lg" // defined locally or in component? assuming it accepts standard sizes or className
            className="w-full h-full rounded-md object-cover"
          />
          {/* Overlay Icons (Left Side) - Mocking the 'Eye/Bell' look */}
          <div className="absolute -left-2 top-0 flex flex-col gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
            {/* These would be functional buttons */}
          </div>
        </div>
        <span className="text-[9px] font-mono text-text-muted truncate w-full text-center">
          {token.displayAddress}
        </span>
      </div>

      {/* Col 2: Info & Badges */}
      <div className="flex flex-col gap-1 min-w-0 justify-between py-0.5">
        {/* Row 1: Identity */}
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-bold text-text-primary truncate leading-none">{token.symbol}</span>
          <span className="text-[10px] text-text-muted truncate leading-none">{token.name}</span>
          <button className="text-text-muted hover:text-text-primary"><code className="text-[10px]">📋</code></button>
        </div>

        {/* Row 2: Stats Line */}
        <div className="flex items-center gap-3 text-[10px] text-text-muted">
          <span className="text-accent-positive font-bold">{token.age}</span>
          <div className="flex items-center gap-2">
            {/* Mock Social Stats */}
            <div className="flex items-center gap-0.5"><span className="text-xs">👤</span> 168</div>
            <div className="flex items-center gap-0.5"><span className="text-xs">🌐</span> 0</div>
          </div>
        </div>

        {/* Row 3: Risk Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <RiskPill type="degen" value={100 - token.riskMetrics.health} /> {/* Simulating 'Red Female' if health low means risk high? Or just pass value */}
          <RiskPill type="snipers" value={0} age="3m" />
          <RiskPill type="concentration" value={token.riskMetrics.concentration} />
          <RiskPill type="dead" value={0} />
          <RiskPill type="contract" value={0} />
        </div>
      </div>

      {/* Col 3: Financials & Actions */}
      <div className="flex flex-col items-end justify-between gap-1 shrink-0 text-right">
        {/* MC & Vol */}
        <div className="flex flex-col items-end leading-tight">
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-text-muted font-bold tracking-wider">MC</span>
            <span className={cn(
              "text-xs font-bold transition-colors duration-500",
              priceDirection === "up" ? "text-accent-positive scale-105" :
                priceDirection === "down" ? "text-accent-danger scale-105" : "text-text-primary"
            )}>
              {formatCompact(token.priceMetrics.marketCap)}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px] text-text-muted font-bold tracking-wider">V</span>
            <span className="text-xs font-bold text-text-primary">{formatCompact(token.priceMetrics.volume)}</span>
          </div>
        </div>

        {/* F / TX / Action */}
        <div className="flex flex-col items-end gap-1.5 mt-auto">
          <div className="flex items-center gap-2 text-[10px]">
            <span className="text-text-muted flex items-center gap-0.5">
              <span>F</span> <span className="text-text-primary font-medium">{formatCompact(token.priceMetrics.fee)}</span>
            </span>
            <span className="text-text-muted flex items-center gap-0.5">
              <span>TX</span> <span className="text-text-primary font-medium">{token.priceMetrics.transactions}</span>
            </span>
            {/* Buy/Sell Bar */}
            <div className="w-8 h-1 bg-gray-700 rounded-full overflow-hidden flex">
              <div className="h-full bg-accent-positive w-[60%]" />
              <div className="h-full bg-accent-danger w-[40%]" />
            </div>
          </div>

          <Button
            size="sm"
            className="h-6 text-[10px] font-bold bg-accent-blue hover:bg-accent-blue/90 text-white min-w-[60px] flex items-center gap-1 px-2 rounded-[4px]"
            onClick={handleBuy}
          >
            <span className="text-[10px]">⚡</span> 0 SOL
          </Button>
        </div>
      </div>

    </div>
  );
}

export const TokenCard = memo(TokenCardComponent);
