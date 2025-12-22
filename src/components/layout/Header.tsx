"use client";

import { memo, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { 
  Search, 
  Bell, 
  ChevronDown, 
  Star,
  Wallet,
  User
} from "lucide-react";
import { Button, IconButton, Tooltip } from "@/components/ui";

// Navigation links
const navLinks = [
  { href: "/discover", label: "Discover" },
  { href: "/pulse", label: "Pulse", isActive: true },
  { href: "/trackers", label: "Trackers" },
  { href: "/perpetuals", label: "Perpetuals" },
  { href: "/yield", label: "Yield" },
  { href: "/vision", label: "Vision" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/rewards", label: "Rewards" },
];

interface HeaderProps {
  className?: string;
}

function HeaderComponent({ className }: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  return (
    <header className={cn(
      "sticky top-0 z-50 flex items-center justify-between h-12 px-4 bg-bg-body/95 backdrop-blur border-b border-border-subtle",
      className
    )}>
      {/* Left section: Logo and Navigation */}
      <div className="flex items-center gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex items-center gap-1">
            {/* Axiom Logo - simplified triangle */}
            <svg 
              viewBox="0 0 24 24" 
              className="h-6 w-6 text-text-primary"
              fill="currentColor"
            >
              <path d="M12 2L2 19h20L12 2zm0 4l7 11H5l7-11z" />
            </svg>
            <span className="text-lg font-bold text-text-primary">AXIOM</span>
            <span className="text-xs font-medium text-text-muted ml-0.5">Pro</span>
          </div>
        </Link>
        
        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <button
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                  link.isActive 
                    ? "text-accent-cyan bg-accent-cyan/10" 
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-surface-hover"
                )}
              >
                {link.label}
              </button>
            </Link>
          ))}
        </nav>
      </div>
      
      {/* Right section: Search, Chain, Wallet */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <Button 
          variant="secondary" 
          size="sm"
          className="hidden sm:flex gap-2 min-w-[200px] justify-start"
          onClick={() => setIsSearchOpen(true)}
        >
          <Search className="h-3.5 w-3.5 text-text-muted" />
          <span className="text-text-muted">Search by token or CA...</span>
          <span className="ml-auto text-[10px] text-text-muted bg-bg-surface px-1.5 py-0.5 rounded">/</span>
        </Button>
        
        {/* Chain Selector */}
        <Button variant="secondary" size="sm" className="gap-2">
          <img src="/sol.svg" alt="SOL" className="h-4 w-4" />
          <span className="hidden sm:inline">SOL</span>
          <ChevronDown className="h-3 w-3 text-text-muted" />
        </Button>
        
        {/* Deposit Button */}
        <Button variant="primary" size="sm" className="font-semibold">
          Deposit
        </Button>
        
        {/* Utility Icons */}
        <div className="hidden md:flex items-center gap-1">
          <IconButton tooltip="Favorites" size="sm">
            <Star className="h-4 w-4" />
          </IconButton>
          
          <IconButton tooltip="Notifications" size="sm">
            <Bell className="h-4 w-4" />
          </IconButton>
          
          {/* Wallet Balance */}
          <Button variant="ghost" size="sm" className="gap-2 px-2">
            <Wallet className="h-4 w-4 text-text-muted" />
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                <img src="/sol.svg" alt="SOL" className="h-3 w-3" />
                <span className="text-xs text-text-secondary">0</span>
              </div>
              <div className="flex items-center gap-0.5">
                <div className="h-3 w-3 rounded-full bg-accent-cyan flex items-center justify-center text-[8px] font-bold text-bg-body">$</div>
                <span className="text-xs text-text-secondary">0</span>
              </div>
            </div>
            <ChevronDown className="h-3 w-3 text-text-muted" />
          </Button>
          
          {/* User Avatar */}
          <Button variant="ghost" size="sm" className="p-1">
            <div className="h-7 w-7 rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
          </Button>
        </div>
      </div>
    </header>
  );
}

export const Header = memo(HeaderComponent);

