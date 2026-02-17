'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface-950/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/25 group-hover:shadow-brand-500/40 transition-shadow">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-white">Discover</span>
              <span className="gradient-text">Make</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <Link href="/browse" className="btn-ghost text-sm">
              Browse Software
            </Link>
            <Link href="/order/new" className="btn-ghost text-sm">
              Place Order
            </Link>
            <Link href="/dashboard" className="btn-ghost text-sm">
              Dashboard
            </Link>
            <Link href="/maker" className="btn-ghost text-sm">
              For Makers
            </Link>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button className="btn-ghost text-sm">Sign In</button>
            <Link href="/order/new" className="btn-primary text-sm !px-5 !py-2.5">
              Order Software
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-950/95 backdrop-blur-xl border-b border-white/5 animate-slide-down">
          <div className="px-4 py-4 space-y-2">
            <Link href="/browse" className="block px-4 py-3 rounded-xl hover:bg-white/5 text-white/80 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>
              Browse Software
            </Link>
            <Link href="/order/new" className="block px-4 py-3 rounded-xl hover:bg-white/5 text-white/80 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>
              Place Order
            </Link>
            <Link href="/dashboard" className="block px-4 py-3 rounded-xl hover:bg-white/5 text-white/80 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>
              Dashboard
            </Link>
            <Link href="/maker" className="block px-4 py-3 rounded-xl hover:bg-white/5 text-white/80 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>
              For Makers
            </Link>
            <div className="pt-2 border-t border-white/10">
              <Link href="/order/new" className="btn-primary w-full text-center text-sm mt-2" onClick={() => setMobileOpen(false)}>
                Order Software Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
