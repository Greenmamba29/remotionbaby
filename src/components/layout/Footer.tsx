import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" />
                </svg>
              </div>
              <span className="text-lg font-bold">
                <span className="text-white">Discover</span>
                <span className="gradient-text">Make</span>
              </span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed">
              Order custom software like you order food. Built by vetted engineers, delivered fast.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <div className="space-y-3">
              <Link href="/browse" className="block text-sm text-white/50 hover:text-white transition-colors">Browse Catalog</Link>
              <Link href="/order/new" className="block text-sm text-white/50 hover:text-white transition-colors">Place Order</Link>
              <Link href="/dashboard" className="block text-sm text-white/50 hover:text-white transition-colors">Dashboard</Link>
              <span className="block text-sm text-white/50">Pricing</span>
            </div>
          </div>

          {/* For Makers */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">For Makers</h4>
            <div className="space-y-3">
              <Link href="/maker" className="block text-sm text-white/50 hover:text-white transition-colors">Become a Maker</Link>
              <span className="block text-sm text-white/50">Maker Guidelines</span>
              <span className="block text-sm text-white/50">Earnings</span>
              <span className="block text-sm text-white/50">Community</span>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <div className="space-y-3">
              <span className="block text-sm text-white/50">About</span>
              <span className="block text-sm text-white/50">Blog</span>
              <span className="block text-sm text-white/50">Careers</span>
              <span className="block text-sm text-white/50">Support</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-sm text-white/30">
            &copy; {new Date().getFullYear()} DiscoverMake. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sm text-white/30 hover:text-white/50 cursor-pointer transition-colors">Privacy</span>
            <span className="text-sm text-white/30 hover:text-white/50 cursor-pointer transition-colors">Terms</span>
            <span className="text-sm text-white/30 hover:text-white/50 cursor-pointer transition-colors">Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
