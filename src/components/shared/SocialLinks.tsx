"use client";

import { memo } from "react";
import { cn } from "@/lib/utils";
import { ExternalLink, Search, Globe, MessageCircle } from "lucide-react";
import { Tooltip } from "@/components/ui";
import { SocialLinks as SocialLinksType } from "@/types/token";

// X/Twitter icon
function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

// Telegram icon
function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

// Pump.fun icon
function PumpIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.2" />
      <path d="M12 6v12M8 10l4-4 4 4M8 14l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none" />
    </svg>
  );
}

interface SocialLinkProps {
  href: string;
  icon: React.ReactNode;
  tooltip: string;
  className?: string;
}

function SocialLink({ href, icon, tooltip, className }: SocialLinkProps) {
  return (
    <Tooltip content={tooltip}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center justify-center h-5 w-5 rounded text-text-muted",
          "hover:text-text-primary hover:bg-bg-surface-hover transition-colors",
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {icon}
      </a>
    </Tooltip>
  );
}

interface SocialLinksProps {
  socials: SocialLinksType;
  address: string;
  className?: string;
}

function SocialLinksComponent({ socials, address, className }: SocialLinksProps) {
  const hasAnyLink = socials.twitter || socials.website || socials.telegram || socials.pumpFun || socials.bonkFun || socials.devFun;
  
  if (!hasAnyLink && !address) return null;
  
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {/* Twitter/X */}
      {socials.twitter && (
        <SocialLink
          href={socials.twitter}
          icon={<XIcon className="h-3 w-3" />}
          tooltip="Twitter"
        />
      )}
      
      {/* Website */}
      {socials.website && (
        <SocialLink
          href={socials.website}
          icon={<Globe className="h-3 w-3" />}
          tooltip="Website"
        />
      )}
      
      {/* Telegram */}
      {socials.telegram && (
        <SocialLink
          href={socials.telegram}
          icon={<TelegramIcon className="h-3 w-3" />}
          tooltip="Telegram"
        />
      )}
      
      {/* Pump.fun / Bonk.fun / Dev.fun */}
      {(socials.pumpFun || socials.bonkFun || socials.devFun) && (
        <SocialLink
          href={socials.pumpFun || socials.bonkFun || socials.devFun || ""}
          icon={<PumpIcon className="h-3 w-3" />}
          tooltip={socials.pumpFun ? "Pump.fun" : socials.bonkFun ? "Bonk.fun" : "Dev.fun"}
        />
      )}
      
      {/* Search on X */}
      <SocialLink
        href={`https://x.com/search?q=${address}`}
        icon={<Search className="h-3 w-3" />}
        tooltip="Search on X"
      />
    </div>
  );
}

export const SocialLinks = memo(SocialLinksComponent);

