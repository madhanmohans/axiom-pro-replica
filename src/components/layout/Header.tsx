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
        "sticky top-0 z-50 flex items-center justify-between h-12 px-3 bg-bg-body border-b border-border-subtle",
        className
      )}>
        {/* Left section: Logo and Navigation */}
        <div className="flex items-center gap-6">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-1.5 rounded-md hover:bg-bg-surface-hover transition-colors"
          >
            <Menu className="h-5 w-5 text-text-secondary" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            {/* Axiom Logo */}
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 text-text-primary"
              fill="currentColor"
            >
              <path d="M12 2L2 19h20L12 2zm0 4l7 11H5l7-11z" />
            </svg>
            <span className="text-base font-bold text-text-primary tracking-tight">AXIOM</span>
          </Link>

          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <button
                  className={cn(
                    "px-3 py-1.5 text-[13px] font-medium transition-colors hover:text-text-primary",
                    link.isActive
                      ? "text-text-primary"
                      : "text-text-secondary"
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
          {/* Chain Selector */}
          <Button variant="ghost" size="sm" className="hidden sm:flex gap-1.5 px-2 h-8 bg-bg-surface border border-border-subtle hover:bg-bg-surface-hover">
            <img src="/sol.svg" alt="SOL" className="h-3.5 w-3.5" />
            <span className="text-xs font-medium">SOL</span>
            <ChevronDown className="h-3 w-3 text-text-muted" />
          </Button>

          {/* Deposit Button */}
          <Button
            variant="primary"
            size="sm"
            className="h-8 px-4 text-xs font-semibold bg-white text-black hover:bg-gray-200 border-none"
            onClick={() => setIsDepositOpen(true)}
          >
            Deposit
          </Button>

          {/* User Actions */}
          <div className="flex items-center border-l border-border-subtle pl-3 gap-2">
            <IconButton tooltip="Notifications" size="sm" className="h-8 w-8">
              <Bell className="h-4 w-4" />
            </IconButton>

            <Button variant="ghost" size="sm" className="gap-2 px-2 h-8 hover:bg-bg-surface-hover">
              <div className="h-5 w-5 rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center">
                <User className="h-3 w-3 text-white" />
              </div>
              <span className="text-xs text-text-secondary hidden sm:inline">...</span>
            </Button>
          </div>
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
                      ? "text-text-primary bg-bg-surface-hover"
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
