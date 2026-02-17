'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CATEGORY_INFO, type SoftwareCategory, type PricingTier } from '@/lib/types';
import { SOFTWARE_TEMPLATES } from '@/lib/data';
import { formatPrice, formatNumber, cn } from '@/lib/utils';

export default function BrowsePage() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState<SoftwareCategory | 'all'>('all');

  useEffect(() => {
    if (categoryParam && CATEGORY_INFO.some((c) => c.id === categoryParam)) {
      setSelectedCategory(categoryParam as SoftwareCategory);
    }
  }, [categoryParam]);
  const [selectedTier, setSelectedTier] = useState<PricingTier | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'price_low' | 'price_high' | 'rating'>('popular');

  const filteredTemplates = useMemo(() => {
    let results = SOFTWARE_TEMPLATES;

    if (selectedCategory !== 'all') {
      results = results.filter((t) => t.category === selectedCategory);
    }
    if (selectedTier !== 'all') {
      results = results.filter((t) => t.tier === selectedTier);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    switch (sortBy) {
      case 'popular':
        return results.sort((a, b) => b.ordersCompleted - a.ordersCompleted);
      case 'price_low':
        return results.sort((a, b) => a.basePrice - b.basePrice);
      case 'price_high':
        return results.sort((a, b) => b.basePrice - a.basePrice);
      case 'rating':
        return results.sort((a, b) => b.rating - a.rating);
      default:
        return results;
    }
  }, [selectedCategory, selectedTier, searchQuery, sortBy]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="orb orb-1 !opacity-15" />
        <div className="section-container relative">
          <div className="max-w-3xl">
            <div className="badge-brand mb-4">Software Menu</div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Browse the <span className="gradient-text">menu</span>
            </h1>
            <p className="text-lg text-white/50">
              {SOFTWARE_TEMPLATES.length} software templates ready to order. Pick one or customize your own.
            </p>
          </div>
        </div>
      </section>

      <div className="section-container pb-24">
        {/* Search and filters bar */}
        <div className="glass p-4 mb-8 flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search software (e.g., chatbot, landing page, API...)"
              className="input !pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Sort */}
          <select
            className="input !w-auto min-w-[180px] cursor-pointer"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
          </select>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            {/* Categories */}
            <div className="glass p-4 mb-4">
              <h3 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-3">Category</h3>
              <div className="space-y-1">
                <button
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors',
                    selectedCategory === 'all' ? 'bg-brand-500/20 text-brand-300' : 'text-white/50 hover:bg-white/5 hover:text-white'
                  )}
                  onClick={() => setSelectedCategory('all')}
                >
                  <span>All Categories</span>
                  <span className="text-xs">{SOFTWARE_TEMPLATES.length}</span>
                </button>
                {CATEGORY_INFO.map((cat) => {
                  const count = SOFTWARE_TEMPLATES.filter((t) => t.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      className={cn(
                        'w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors',
                        selectedCategory === cat.id ? 'bg-brand-500/20 text-brand-300' : 'text-white/50 hover:bg-white/5 hover:text-white'
                      )}
                      onClick={() => setSelectedCategory(cat.id)}
                    >
                      <span className="flex items-center gap-2">
                        <span>{cat.icon}</span>
                        <span>{cat.name}</span>
                      </span>
                      <span className="text-xs">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pricing Tier */}
            <div className="glass p-4">
              <h3 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-3">Pricing Tier</h3>
              <div className="space-y-1">
                {([['all', 'All Tiers'], ['starter', 'Starter'], ['pro', 'Professional'], ['enterprise', 'Enterprise']] as const).map(([value, label]) => (
                  <button
                    key={value}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                      selectedTier === value ? 'bg-brand-500/20 text-brand-300' : 'text-white/50 hover:bg-white/5 hover:text-white'
                    )}
                    onClick={() => setSelectedTier(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Template Grid */}
          <div className="flex-1">
            {filteredTemplates.length === 0 ? (
              <div className="glass p-12 text-center">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-white mb-2">No templates found</h3>
                <p className="text-white/50 mb-6">Try adjusting your filters or search query.</p>
                <button className="btn-secondary text-sm" onClick={() => { setSelectedCategory('all'); setSelectedTier('all'); setSearchQuery(''); }}>
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTemplates.map((template) => {
                  const catInfo = CATEGORY_INFO.find((c) => c.id === template.category);
                  return (
                    <Link
                      key={template.id}
                      href={`/order/new?template=${template.id}`}
                      className="card-interactive group relative"
                    >
                      {template.popular && (
                        <div className="absolute -top-2 -right-2 badge-brand text-xs !rounded-lg shadow-lg">
                          Popular
                        </div>
                      )}

                      <div className="flex items-start gap-4 mb-4">
                        <div className="text-3xl flex-shrink-0">{template.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-white text-lg truncate">{template.name}</h3>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-yellow-400 text-sm">★ {template.rating}</span>
                            <span className="text-white/30">|</span>
                            <span className="text-sm text-white/50">{formatNumber(template.ordersCompleted)} orders</span>
                            <span className="text-white/30">|</span>
                            <span className="text-sm text-white/50">{template.estimatedDays}d delivery</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-white/50 mb-4 leading-relaxed line-clamp-2">{template.description}</p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {template.features.slice(0, 3).map((f) => (
                          <span key={f} className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-white/50 border border-white/5">
                            {f}
                          </span>
                        ))}
                        {template.features.length > 3 && (
                          <span className="px-2 py-0.5 text-xs rounded-md bg-brand-500/10 text-brand-400">
                            +{template.features.length - 3}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-white/5">
                        <div>
                          <span className="text-2xl font-bold text-white">{formatPrice(template.basePrice)}</span>
                          <span className="text-sm text-white/40 ml-1">starting</span>
                        </div>
                        <div className={`px-2.5 py-1 text-xs rounded-lg bg-gradient-to-r ${catInfo?.color || 'from-brand-500 to-purple-500'} bg-opacity-10`}>
                          <span className="text-white font-medium">{catInfo?.name}</span>
                        </div>
                      </div>

                      <div className="mt-3 flex items-center text-brand-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Order now
                        <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
