"use client";

import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
  variant?: "default" | "shimmer" | "pulse";
}

function Skeleton({ className, variant = "default" }: SkeletonProps) {
  const variants = {
    default: "bg-bg-surface animate-pulse",
    shimmer: "shimmer",
    pulse: "bg-bg-surface animate-pulse-slow",
  };
  
  return (
    <div
      className={cn("rounded", variants[variant], className)}
    />
  );
}

// Pre-built skeleton components for common use cases
function SkeletonText({ className, width = "w-full" }: { className?: string; width?: string }) {
  return <Skeleton className={cn("h-3", width, className)} />;
}

function SkeletonAvatar({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };
  
  return <Skeleton className={cn("rounded-full", sizes[size], className)} />;
}

function SkeletonButton({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "h-7 w-16",
    md: "h-8 w-20",
    lg: "h-9 w-24",
  };
  
  return <Skeleton className={cn("rounded-md", sizes[size], className)} />;
}

// Token row skeleton
function SkeletonTokenRow() {
  return (
    <div className="flex items-start gap-3 p-3 bg-bg-card border border-border-subtle rounded-lg animate-pulse">
      {/* Action buttons */}
      <div className="flex gap-1">
        <Skeleton className="h-5 w-5 rounded" />
        <Skeleton className="h-5 w-5 rounded" />
        <Skeleton className="h-5 w-5 rounded" />
      </div>
      
      {/* SOL button */}
      <Skeleton className="h-6 w-16 rounded" />
      
      {/* Metrics */}
      <div className="flex gap-4">
        <div className="flex flex-col gap-1">
          <Skeleton className="h-2.5 w-6" />
          <Skeleton className="h-3 w-12" />
        </div>
        <div className="flex flex-col gap-1">
          <Skeleton className="h-2.5 w-4" />
          <Skeleton className="h-3 w-10" />
        </div>
        <div className="flex flex-col gap-1">
          <Skeleton className="h-2.5 w-4" />
          <Skeleton className="h-3 w-14" />
        </div>
      </div>
      
      {/* Token info */}
      <div className="flex items-center gap-2 flex-1">
        <Skeleton className="h-10 w-10 rounded-lg" />
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-3.5 w-20" />
          <Skeleton className="h-2.5 w-32" />
        </div>
      </div>
      
      {/* Risk metrics */}
      <div className="flex gap-3">
        <Skeleton className="h-4 w-8" />
        <Skeleton className="h-4 w-8" />
        <Skeleton className="h-4 w-8" />
        <Skeleton className="h-4 w-8" />
        <Skeleton className="h-4 w-8" />
      </div>
    </div>
  );
}

export { Skeleton, SkeletonText, SkeletonAvatar, SkeletonButton, SkeletonTokenRow };

