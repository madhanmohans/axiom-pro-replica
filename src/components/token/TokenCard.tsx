"use client";

import { memo, useState, useCallback } from "react";
import { cn, formatSol } from "@/lib/utils";
import { Token } from "@/types/token";
import { 
  Flag, 
  Bell, 
  BellOff,
  Clock,
  ChevronDown
} from "lucide-react";
import { Button, IconButton, Tooltip, Badge } from "@/components/ui";
import { 
  ProtocolBadge, 
  TokenImage, 
  PriceMetrics, 
  RiskMetricsRow, 
  SocialLinks, 
  EngagementStats 
} from "@/components/shared";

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
  const [isMuted, setIsMuted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const handleClick = useCallback(() => {
    onClick?.(token);
  }, [onClick, token]);
  
  const handleBuy = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onBuy?.(token, token.userSolAmount || 0);
  }, [onBuy, token]);
  
  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  }, [isMuted]);
  
  const solFormatted = formatSol(token.userSolAmount || 0);
  
  // CEX badge icon mapping
  const getCexBadge = () => {
    if (!token.cexListings || token.cexListings.length === 0) return null;
    const cex = token.cexListings[0];
    const cexIcons: Record<string, string> = {
      binance: "🟡",
      bybit: "🟠",
      kucoin: "🟢",
      gate: "🔵",
      coinex: "⚫",
      indodax: "🔴",
    };
    return cexIcons[cex] || null;
  };
  
  return (
    <div 
      className={cn(
        "group relative flex flex-col gap-2 p-2.5 bg-bg-card border border-border-subtle rounded-lg cursor-pointer",
        "transition-all duration-150 ease-out",
        "hover:bg-bg-card-hover hover:border-border-muted hover:-translate-y-0.5",
        isHovered && "bg-bg-card-hover border-border-muted",
        className
      )}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Top row: Actions, SOL button, Metrics */}
      <div className="flex items-start gap-2">
        {/* Action buttons */}
        <div className="flex items-center gap-0.5 shrink-0">
          <IconButton 
            size="xs" 
            tooltip="Report"
            onClick={(e) => e.stopPropagation()}
          >
            <Flag className="h-3 w-3" />
          </IconButton>
          <IconButton 
            size="xs" 
            tooltip={isMuted ? "Unmute" : "Mute"}
            onClick={toggleMute}
            isActive={isMuted}
          >
            {isMuted ? <BellOff className="h-3 w-3" /> : <Bell className="h-3 w-3" />}
          </IconButton>
        </div>
        
        {/* SOL buy button */}
        <Button 
          variant="buy" 
          size="xs"
          onClick={handleBuy}
          className="shrink-0"
        >
          <img src="/sol.svg" alt="SOL" className="h-3 w-3" />
          {solFormatted.main}
          {solFormatted.subscript && <sub className="text-[8px]">{solFormatted.subscript}</sub>}
          {solFormatted.suffix} SOL
        </Button>
        
        {/* Price Metrics */}
        <PriceMetrics 
          marketCap={token.priceMetrics.marketCap}
          volume={token.priceMetrics.volume}
          fee={token.priceMetrics.fee}
          transactions={token.priceMetrics.transactions}
          priceDirection={priceDirection}
          className="ml-auto"
        />
      </div>
      
      {/* Main content: Token info and risk metrics */}
      <div className="flex items-start gap-2">
        {/* Protocol badge */}
        <ProtocolBadge protocol={token.protocol} size="sm" className="shrink-0 mt-0.5" />
        
        {/* Token image */}
        <TokenImage 
          src={token.image}
          name={token.name}
          symbol={token.symbol}
          isVerified={token.isVerified}
          size="md"
          className="shrink-0"
        />
        
        {/* Token info */}
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          {/* Address */}
          <button 
            className="text-[10px] text-text-muted hover:text-text-secondary transition-colors text-left"
            onClick={(e) => {
              e.stopPropagation();
              navigator.clipboard.writeText(token.address);
            }}
          >
            {token.displayAddress}
          </button>
          
          {/* Symbol and Name */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-sm font-semibold text-text-primary">
              {token.symbol}
            </span>
            <Tooltip content={token.name}>
              <span className="text-xs text-text-secondary truncate max-w-[120px]">
                {token.name}
              </span>
            </Tooltip>
            {token.isVerified && (
              <Badge variant="info" size="xs">✓</Badge>
            )}
          </div>
          
          {/* Age, Social Links, Engagement */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 text-text-muted">
              <Clock className="h-3 w-3" />
              <span className="text-[10px] font-medium">{token.age}</span>
              {token.countdown && (
                <Badge variant="warning" size="xs" className="ml-1">
                  <Clock className="h-2.5 w-2.5" />
                  {token.countdown}
                </Badge>
              )}
            </div>
            
            <SocialLinks socials={token.socials} address={token.address} />
            
            <EngagementStats engagement={token.engagement} />
          </div>
        </div>
        
        {/* Risk metrics */}
        <RiskMetricsRow 
          health={token.riskMetrics.health}
          developerSell={token.riskMetrics.developerSell}
          holdersScore={token.riskMetrics.holdersScore}
          rugScore={token.riskMetrics.rugScore}
          concentration={token.riskMetrics.concentration}
          age={token.riskMetrics.age}
          cexIcon={getCexBadge() || undefined}
          className="shrink-0"
        />
      </div>
      
      {/* Status indicator line on the left */}
      <div 
        className={cn(
          "absolute left-0 top-0 bottom-0 w-0.5 rounded-l-lg transition-colors",
          priceDirection === "up" && "bg-accent-positive",
          priceDirection === "down" && "bg-accent-danger",
          priceDirection === "neutral" && "bg-transparent group-hover:bg-accent-blue/50"
        )}
      />
    </div>
  );
}

export const TokenCard = memo(TokenCardComponent);

