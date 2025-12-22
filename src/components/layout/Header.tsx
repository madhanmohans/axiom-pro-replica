"use client";

import { memo, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { 
  Search, 
  Bell, 
  ChevronDown, 
  Star,
  Wallet,
  User,
  Menu
} from "lucide-react";
import { Button, IconButton, Tooltip, Modal } from "@/components/ui";
import { SearchModal } from "@/components/shared";
import { Token } from "@/types/token";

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  
  // Keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && !isSearchOpen) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen]);
  
  const handleTokenSelect = useCallback((token: Token) => {
    console.log("Selected token:", token);
    // Navigate to token detail or highlight in list
  }, []);
  
  return (
    <>
      <header className={cn(
        "sticky top-0 z-50 flex items-center justify-between h-12 px-3 md:px-4 bg-bg-body/95 backdrop-blur border-b border-border-subtle",
        className
      )}>
        {/* Left section: Logo and Navigation */}
        <div className="flex items-center gap-2 md:gap-6">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded-md hover:bg-bg-surface-hover transition-colors"
          >
            <Menu className="h-5 w-5 text-text-secondary" />
          </button>
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex items-center gap-1">
              {/* Axiom Logo - simplified triangle */}
              <svg 
                viewBox="0 0 24 24" 
                className="h-5 w-5 md:h-6 md:w-6 text-text-primary"
                fill="currentColor"
              >
                <path d="M12 2L2 19h20L12 2zm0 4l7 11H5l7-11z" />
              </svg>
              <span className="text-base md:text-lg font-bold text-text-primary">AXIOM</span>
              <span className="text-[10px] md:text-xs font-medium text-text-muted ml-0.5">Pro</span>
            </div>
          </Link>
          
          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <button
                  className={cn(
                    "px-2.5 py-1.5 text-sm font-medium rounded-md transition-colors",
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
        <div className="flex items-center gap-2 md:gap-3">
          {/* Search - Desktop */}
          <Button 
            variant="secondary" 
            size="sm"
            className="hidden sm:flex gap-2 min-w-[160px] md:min-w-[200px] justify-start"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search className="h-3.5 w-3.5 text-text-muted" />
            <span className="text-text-muted text-xs">Search by token or CA...</span>
            <span className="ml-auto text-[10px] text-text-muted bg-bg-surface px-1.5 py-0.5 rounded">/</span>
          </Button>
          
          {/* Search - Mobile */}
          <IconButton 
            tooltip="Search" 
            size="sm" 
            className="sm:hidden"
            onClick={() => setIsSearchOpen(true)}
          >
            <Search className="h-4 w-4" />
          </IconButton>
          
          {/* Chain Selector */}
          <Button variant="secondary" size="sm" className="gap-1.5 px-2">
            <img src="/sol.svg" alt="SOL" className="h-4 w-4" />
            <span className="hidden sm:inline text-xs">SOL</span>
            <ChevronDown className="h-3 w-3 text-text-muted" />
          </Button>
          
          {/* Deposit Button */}
          <Button 
            variant="primary" 
            size="sm" 
            className="font-semibold text-xs px-3"
            onClick={() => setIsDepositOpen(true)}
          >
            Deposit
          </Button>
          
          {/* Utility Icons - Desktop */}
          <div className="hidden md:flex items-center gap-1">
            <IconButton tooltip="Favorites" size="sm">
              <Star className="h-4 w-4" />
            </IconButton>
            
            <IconButton tooltip="Notifications" size="sm">
              <Bell className="h-4 w-4" />
            </IconButton>
            
            {/* Wallet Balance */}
            <Button variant="ghost" size="sm" className="gap-1.5 px-2">
              <Wallet className="h-3.5 w-3.5 text-text-muted" />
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
          
          {/* User Avatar - Mobile */}
          <Button variant="ghost" size="sm" className="md:hidden p-1">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
              <User className="h-3.5 w-3.5 text-white" />
            </div>
          </Button>
        </div>
      </header>
      
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <nav 
            className="absolute top-12 left-0 right-0 bg-bg-surface border-b border-border-subtle p-2 space-y-1"
            onClick={(e) => e.stopPropagation()}
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)}>
                <button
                  className={cn(
                    "w-full px-3 py-2 text-sm font-medium rounded-md transition-colors text-left",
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
      )}
      
      {/* Search Modal */}
      <SearchModal 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)}
        onSelectToken={handleTokenSelect}
      />
      
      {/* Deposit Modal */}
      <Modal
        open={isDepositOpen}
        onOpenChange={setIsDepositOpen}
        title="Deposit"
        description="Deposit SOL or USDC to your wallet"
      >
        <div className="space-y-4 py-4">
          <div className="flex items-center justify-between p-3 bg-bg-surface rounded-lg border border-border-subtle">
            <div className="flex items-center gap-3">
              <img src="/sol.svg" alt="SOL" className="h-8 w-8" />
              <div>
                <div className="text-sm font-medium text-text-primary">SOL</div>
                <div className="text-xs text-text-muted">Solana</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-text-primary">0.00</div>
              <div className="text-xs text-text-muted">Balance</div>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-bg-surface rounded-lg border border-border-subtle">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-accent-cyan flex items-center justify-center text-sm font-bold text-bg-body">$</div>
              <div>
                <div className="text-sm font-medium text-text-primary">USDC</div>
                <div className="text-xs text-text-muted">USD Coin</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-text-primary">0.00</div>
              <div className="text-xs text-text-muted">Balance</div>
            </div>
          </div>
          
          <Button variant="primary" className="w-full" size="md">
            Connect Wallet
          </Button>
        </div>
      </Modal>
    </>
  );
}

export const Header = memo(HeaderComponent);
