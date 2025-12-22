"use client";

import { memo } from "react";
import { cn } from "@/lib/utils";
import { Eye, ThumbsUp, ThumbsDown, VolumeX, MessageSquare } from "lucide-react";
import { Tooltip } from "@/components/ui";
import { EngagementMetrics } from "@/types/token";

interface EngagementStatsProps {
  engagement: EngagementMetrics;
  className?: string;
}

function EngagementStatsComponent({ engagement, className }: EngagementStatsProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {/* Views */}
      <Tooltip content="Views">
        <div className="flex items-center gap-0.5 text-text-muted">
          <Eye className="h-3 w-3" />
          <span className="text-[10px]">{engagement.views}</span>
        </div>
      </Tooltip>
      
      {/* Likes */}
      <Tooltip content="Likes">
        <div className={cn(
          "flex items-center gap-0.5",
          engagement.likes > 0 ? "text-accent-positive" : "text-text-muted"
        )}>
          <ThumbsUp className="h-3 w-3" />
          <span className="text-[10px]">{engagement.likes}</span>
        </div>
      </Tooltip>
      
      {/* Dislikes */}
      <Tooltip content="Dislikes">
        <div className={cn(
          "flex items-center gap-0.5",
          engagement.dislikes > 0 ? "text-accent-danger" : "text-text-muted"
        )}>
          <ThumbsDown className="h-3 w-3" />
          <span className="text-[10px]">{engagement.dislikes}</span>
        </div>
      </Tooltip>
      
      {/* Total interactions ratio */}
      <Tooltip content="Interactions">
        <div className="flex items-center gap-0.5 text-text-muted">
          <MessageSquare className="h-3 w-3" />
          <span className="text-[10px]">{engagement.totalInteractions}</span>
        </div>
      </Tooltip>
      
      {/* Comments count (if significant) */}
      {engagement.comments > 0 && (
        <Tooltip content="Comments">
          <div className="flex items-center gap-0.5 text-accent-blue">
            <VolumeX className="h-3 w-3" />
            <span className="text-[10px]">{engagement.comments}</span>
          </div>
        </Tooltip>
      )}
    </div>
  );
}

export const EngagementStats = memo(EngagementStatsComponent);

