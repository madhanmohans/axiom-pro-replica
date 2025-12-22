"use client";

import { memo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { 
  Wallet, 
  Globe,
  ChevronDown, 
  Settings,
  Zap,
  FileText,
  BarChart3,
  Activity,
  TrendingUp
} from "lucide-react";
import { Button, IconButton, Tooltip, Badge } from "@/components/ui";

// Quick nav items
const quickNavItems = [
  { icon: Wallet, label: "Wallet", href: "/wallet" },
  { icon: Globe, label: "Twitter", href: "https://x.com/axiomexchange", external: true },
  { icon: BarChart3, label: "Discover", href: "/discover" },
  { icon: Activity, label: "Pulse", href: "/pulse" },
  { icon: TrendingUp, label: "PnL", href: "/pnl" },
];

// Protocol icons
const protocolIcons = [
  { name: "Pump", color: "#22c55e" },
  { name: "Bonk", color: "#f97316" },
  { name: "Virtual Curve", color: "#3b82f6" },
];

interface FooterProps {
  className?: string;
}

function FooterComponent({ className }: FooterProps) {
  return (
    <footer className={cn(
      "sticky bottom-0 z-50 flex items-center justify-between h-10 px-4 bg-bg-body/95 backdrop-blur border-t border-border-subtle",
      className
    )}>
      {/* Left section: Preset and filters */}
      <div className="flex items-center gap-3">
        {/* Preset selector */}
        <Button variant="secondary" size="xs" className="gap-1.5">
          <Settings className="h-3 w-3" />
          <span className="font-medium">PRESET 1</span>
        </Button>
        
        {/* SOL filter */}
        <Button variant="secondary" size="xs" className="gap-1.5">
          <Zap className="h-3 w-3 text-accent-cyan" />
          <span>1</span>
          <img src="/sol.svg" alt="SOL" className="h-3 w-3" />
          <span>0</span>
          <ChevronDown className="h-3 w-3 text-text-muted" />
        </Button>
        
        {/* Divider */}
        <div className="hidden sm:block h-4 w-px bg-border-subtle" />
        
        {/* Quick nav */}
        <div className="hidden sm:flex items-center gap-1">
          {quickNavItems.map((item) => (
            <Tooltip key={item.label} content={item.label}>
              <Link href={item.href} target={item.external ? "_blank" : undefined}>
                <Button variant="ghost" size="xs" className="gap-1">
                  <item.icon className="h-3 w-3" />
                  <span className="hidden lg:inline text-xs">{item.label}</span>
                </Button>
              </Link>
            </Tooltip>
          ))}
        </div>
        
        {/* Protocol icons */}
        <div className="hidden md:flex items-center gap-1 ml-2">
          {protocolIcons.map((protocol) => (
            <Tooltip key={protocol.name} content={protocol.name}>
              <div 
                className="h-5 w-5 rounded flex items-center justify-center text-[8px] font-bold text-white"
                style={{ backgroundColor: protocol.color }}
              >
                {protocol.name.charAt(0)}
              </div>
            </Tooltip>
          ))}
        </div>
      </div>
      
      {/* Center section: Price tickers */}
      <div className="hidden lg:flex items-center gap-4">
        {/* BTC */}
        <div className="flex items-center gap-1.5">
          <div className="h-4 w-4 rounded-full bg-accent-warning flex items-center justify-center text-[8px] font-bold text-bg-body">₿</div>
          <span className="text-xs text-text-secondary">$90.2K</span>
        </div>
        
        {/* ETH */}
        <div className="flex items-center gap-1.5">
          <div className="h-4 w-4 rounded-full bg-text-muted flex items-center justify-center text-[8px] font-bold text-bg-body">Ξ</div>
          <span className="text-xs text-text-secondary">$3054</span>
        </div>
        
        {/* SOL */}
        <div className="flex items-center gap-1.5">
          <img src="/sol.svg" alt="SOL" className="h-4 w-4" />
          <span className="text-xs text-text-secondary">$126.85</span>
        </div>
      </div>
      
      {/* Right section: Stats and connection */}
      <div className="flex items-center gap-3">
        {/* Volume stats */}
        <div className="hidden md:flex items-center gap-3 text-xs text-text-muted">
          <Tooltip content="24h Volume">
            <div className="flex items-center gap-1">
              <Zap className="h-3 w-3" />
              <span>$52.2K</span>
            </div>
          </Tooltip>
          
          <Tooltip content="Fee Rate">
            <div className="flex items-center gap-1">
              <span className="text-text-muted">0.0</span>
              <sub className="text-[8px]">2</sub>
              <span>21</span>
            </div>
          </Tooltip>
          
          <Tooltip content="Gas Price">
            <div className="flex items-center gap-1">
              <span>0.006</span>
            </div>
          </Tooltip>
        </div>
        
        {/* Connection status */}
        <div className="flex items-center gap-2">
          <Badge variant="positive" size="xs" className="gap-1">
            <div className="h-1.5 w-1.5 rounded-full bg-accent-positive animate-pulse" />
            <span className="hidden sm:inline">Connection is stable</span>
          </Badge>
          
          <Button variant="ghost" size="xs" className="gap-1">
            <span className="font-medium">GLOBAL</span>
            <ChevronDown className="h-3 w-3" />
          </Button>
        </div>
        
        {/* External links */}
        <div className="flex items-center gap-1">
          <IconButton tooltip="Settings" size="xs">
            <Settings className="h-3.5 w-3.5" />
          </IconButton>
          
          <Tooltip content="Discord">
            <Link href="https://discord.gg/axiomtrade" target="_blank">
              <IconButton size="xs">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                </svg>
              </IconButton>
            </Link>
          </Tooltip>
          
          <Tooltip content="Twitter">
            <Link href="https://x.com/axiomexchange" target="_blank">
              <IconButton size="xs">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </IconButton>
            </Link>
          </Tooltip>
          
          <Tooltip content="Docs">
            <Link href="https://docs.axiom.trade" target="_blank">
              <Button variant="ghost" size="xs" className="gap-1">
                <FileText className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Docs</span>
              </Button>
            </Link>
          </Tooltip>
        </div>
      </div>
    </footer>
  );
}

export const Footer = memo(FooterComponent);

