"use client";

import { memo } from "react";
import { cn, formatPercentage, getValueColor } from "@/lib/utils";
import { 
  Shield, 
  TrendingDown, 
  Users, 
  AlertTriangle, 
  PieChart 
} from "lucide-react";
import { Tooltip } from "@/components/ui";

type MetricType = "health" | "dev_sell" | "holders" | "rug" | "concentration";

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
  concentration: {
    icon: PieChart,
    label: "Whale",
    tooltip: "Whale concentration",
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

