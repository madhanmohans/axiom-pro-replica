"use client";

import { memo } from "react";
import { cn } from "@/lib/utils";
import { Protocol } from "@/types/token";
import { Tooltip } from "@/components/ui";

// Protocol display configurations
const protocolConfig: Record<Protocol, { name: string; color: string; bgColor: string }> = {
  pump_v1: {
    name: "Pump V1",
    color: "#22c55e",
    bgColor: "rgba(34, 197, 94, 0.15)",
  },
  pump_amm: {
    name: "Pump AMM",
    color: "#22c55e",
    bgColor: "rgba(34, 197, 94, 0.15)",
  },
  virtual_curve: {
    name: "Virtual Curve",
    color: "#3b82f6",
    bgColor: "rgba(59, 130, 246, 0.15)",
  },
  launchlab: {
    name: "LaunchLab",
    color: "#f97316",
    bgColor: "rgba(249, 115, 22, 0.15)",
  },
  meteora_amm: {
    name: "Meteora AMM",
    color: "#a855f7",
    bgColor: "rgba(168, 85, 247, 0.15)",
  },
  meteora_amm_v2: {
    name: "Meteora AMM V2",
    color: "#a855f7",
    bgColor: "rgba(168, 85, 247, 0.15)",
  },
  raydium_cpmm: {
    name: "Raydium CPMM",
    color: "#06b6d4",
    bgColor: "rgba(6, 182, 212, 0.15)",
  },
  raydium_amm: {
    name: "Raydium AMM",
    color: "#06b6d4",
    bgColor: "rgba(6, 182, 212, 0.15)",
  },
};

interface ProtocolBadgeProps {
  protocol: Protocol;
  size?: "sm" | "md";
  showTooltip?: boolean;
  className?: string;
}

function ProtocolBadgeComponent({ protocol, size = "md", showTooltip = true, className }: ProtocolBadgeProps) {
  const config = protocolConfig[protocol];
  
  const sizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
  };
  
  // Protocol icon - simplified circle with first letter
  const badge = (
    <div
      className={cn(
        "flex items-center justify-center rounded-md font-semibold text-[8px]",
        sizes[size],
        className
      )}
      style={{ backgroundColor: config.bgColor, color: config.color }}
    >
      {config.name.charAt(0)}
    </div>
  );
  
  if (showTooltip) {
    return (
      <Tooltip content={config.name}>
        {badge}
      </Tooltip>
    );
  }
  
  return badge;
}

export const ProtocolBadge = memo(ProtocolBadgeComponent);

