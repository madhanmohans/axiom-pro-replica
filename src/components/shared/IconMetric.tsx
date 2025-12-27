"use client";

import { memo } from "react";
import { cn, formatPercentage, getValueColor } from "@/lib/utils";
import {
  Shield,
  TrendingDown,
  Users,
  AlertTriangle,
  PieChart,
  Venus,
  Home,
  Target,
  Ghost,
  FileWarning
} from "lucide-react";
import { Tooltip } from "@/components/ui";

type MetricType = "health" | "dev_sell" | "holders" | "rug" | "concentration" | "degen" | "snipers" | "dead" | "contract";

interface IconMetricProps {
  type: MetricType;
  value: number | "DS";
  age?: string;
  className?: string;
}

const metricConfig: Record<MetricType, {
  icon: typeof Shield;
  label: string;
  tooltip: string;
}> = {
  health: {
    icon: Shield,
    label: "Health",
    tooltip: "Overall health score",
  },
  degen: {
    icon: Venus,
    label: "Degen Report",
    tooltip: "Women / Degen score (Risk of rug)",
  },
  snipers: {
    icon: Home,
    label: "Snipers",
    tooltip: "Snipers in profit",
  },
  concentration: {
    icon: Target,
    label: "Whale",
    tooltip: "Whale concentration (supply in top wallets)",
  },
  dead: {
    icon: Ghost,
    label: "Dead Wallets",
    tooltip: "Percentage of dead/abandoned wallets",
  },
  contract: {
    icon: FileWarning,
    label: "Contract",
    tooltip: "Contract risks / blacklists",
  },
  // Legacy mappings/Fallbacks if needed
  dev_sell: {
    icon: TrendingDown,
    label: "Dev Sell",
    tooltip: "Developer sell activity",
  },
  holders: {
    icon: Users,
    label: "Holders",
    tooltip: "Holder distribution score",
  },
  rug: {
    icon: AlertTriangle,
    label: "Rug",
    tooltip: "Rug pull risk score",
  },
};

function IconMetricComponent({ type, value, age, className }: IconMetricProps) {
  const config = metricConfig[type];
  const Icon = config.icon;

  // Handle "DS" value (Developer Sell tag)
  const isDS = value === "DS";
  const numericValue = isDS ? 0 : value;
  const colorVariant = isDS ? "warning" : getValueColor(numericValue);

  const colorClasses = {
    positive: "text-accent-positive",
    warning: "text-accent-warning",
    danger: "text-accent-danger",
    neutral: "text-text-muted",
  };

  return (
    <Tooltip content={config.tooltip}>
      <div className={cn("flex items-center gap-1", className)}>
        <Icon className={cn("h-3 w-3", colorClasses[colorVariant])} />
        <span className={cn("text-[10px] font-medium", colorClasses[colorVariant])}>
          {isDS ? "DS" : formatPercentage(numericValue)}
        </span>
        {age && (
          <span className="text-[10px] text-text-muted">{age}</span>
        )}
      </div>
    </Tooltip>
  );
}

export const IconMetric = memo(IconMetricComponent);

// New Component: RiskPill for the distinct badges seen in the pro UI
interface RiskPillProps {
  type: MetricType;
  value: number | "DS";
  age?: string;
  className?: string;
}

export function RiskPill({ type, value, age, className }: RiskPillProps) {
  const config = metricConfig[type];
  const Icon = config.icon || Shield;
  const isDS = value === "DS";
  const numericValue = isDS ? 0 : value;

  // Custom logic for colors based on user description
  let colorState: "positive" | "danger" | "warning" = "positive";

  if (type === "degen") {
    // Red means higher risk
    colorState = numericValue > 10 ? "danger" : "positive";
  } else if (type === "concentration") {
    // 20% suggests notable whale presence -> Red
    colorState = numericValue >= 20 ? "danger" : "positive";
  } else if (type === "contract") {
    // 0% suggests none detected -> Green
    colorState = numericValue > 0 ? "danger" : "positive";
  } else if (type === "dead") {
    // Dead wallets might be neutral or good? User shows "Green ghost 0%"
    colorState = "positive";
  } else if (type === "snipers") {
    // Snipers in profit. If high, maybe bad? But user shows 0% green.
    colorState = numericValue > 50 ? "warning" : "positive";
  } else {
    // Fallback
    // For health, holders, rug, dev_sell, we can use a more general logic
    // Assuming high value is good for health/holders, bad for rug/dev_sell
    if (type === "health" || type === "holders") {
      colorState = numericValue > 50 ? "positive" : numericValue > 20 ? "warning" : "danger";
    } else if (type === "rug" || type === "dev_sell") {
      colorState = numericValue > 0 ? "danger" : "positive"; // 0% is good
    } else {
      colorState = numericValue > 50 ? "positive" : "warning"; // Default fallback
    }
  }

  // Override for DS tag
  if (isDS) colorState = "danger";

  const bgClasses = {
    positive: "bg-accent-positive/10 text-accent-positive border-accent-positive/20",
    danger: "bg-accent-danger/10 text-accent-danger border-accent-danger/20",
    warning: "bg-accent-warning/10 text-accent-warning border-accent-warning/20",
  };

  return (
    <Tooltip content={config?.tooltip || ""}>
      <div className={cn(
        "flex items-center gap-1 px-1.5 py-0.5 rounded-[4px] border cursor-help transition-colors hover:bg-opacity-20",
        bgClasses[colorState],
        className
      )}>
        <Icon className="h-3 w-3" />
        <span className="text-[10px] font-bold">{isDS ? "DS" : formatPercentage(numericValue)}</span>
        {age && <span className="text-[9px] opacity-80 ml-0.5">{age}</span>}
      </div>
    </Tooltip>
  );
}

// Combined risk metrics row
interface RiskMetricsRowProps {
  health: number;
  developerSell: number | "DS";
  holdersScore: number;
  rugScore: number;
  concentration: number;
  age?: string;
  cexIcon?: string;
  className?: string;
}

function RiskMetricsRowComponent({
  health,
  developerSell,
  holdersScore,
  rugScore,
  concentration,
  age,
  cexIcon,
  className,
}: RiskMetricsRowProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <IconMetric type="health" value={health} />
      <div className="flex items-center gap-1">
        <IconMetric type="dev_sell" value={developerSell} />
        {cexIcon && (
          <img src={cexIcon} alt="CEX" className="h-3 w-3 rounded" />
        )}
        {age && <span className="text-[10px] text-text-muted">{age}</span>}
      </div>
      <IconMetric type="holders" value={holdersScore} />
      <IconMetric type="rug" value={rugScore} />
      <IconMetric type="concentration" value={concentration} />
    </div>
  );
}

export const RiskMetricsRow = memo(RiskMetricsRowComponent);

