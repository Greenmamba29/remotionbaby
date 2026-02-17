import Link from 'next/link';
import { MAKERS, PLATFORM_STATS } from '@/lib/data';
import { CATEGORY_INFO } from '@/lib/types';
import { formatNumber, cn } from '@/lib/utils';

export default function MakerHubPage() {
  const availableMakers = MAKERS.filter((m) => m.available);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="orb orb-1 !opacity-15" />
        <div className="orb orb-2 !opacity-15" />
        <div className="section-container relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="badge-brand mb-4">For Makers</div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Build software.<br />
              <span className="gradient-text">Get paid.</span>
            </h1>
            <p className="text-lg text-white/50 max-w-xl mx-auto mb-8">
              Join {formatNumber(PLATFORM_STATS.totalMakers)}+ vetted engineers earning top rates building software for companies worldwide. Work on your terms.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="btn-primary text-lg !px-8 !py-4 w-full sm:w-auto">
                Apply to Become a Maker
              </button>
              <button className="btn-secondary text-lg !px-8 !py-4 w-full sm:w-auto">
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16">
              <div className="glass p-4 text-center">
                <div className="text-3xl font-bold text-white">${formatNumber(PLATFORM_STATS.totalRevenue / PLATFORM_STATS.totalMakers)}</div>
                <div className="text-sm text-white/40 mt-1">Avg Maker Earnings</div>
              </div>
              <div className="glass p-4 text-center">
                <div className="text-3xl font-bold text-white">{PLATFORM_STATS.avgResponseTime}</div>
                <div className="text-sm text-white/40 mt-1">Avg Match Time</div>
              </div>
              <div className="glass p-4 text-center">
                <div className="text-3xl font-bold text-white">{PLATFORM_STATS.countriesServed}</div>
                <div className="text-sm text-white/40 mt-1">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works for makers */}
      <section className="py-24">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-white text-center mb-12">How it works for Makers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '📋', title: 'Get Matched', desc: 'Receive orders that match your skills. Accept the ones that excite you.' },
              { icon: '🔨', title: 'Build & Deliver', desc: 'Build the software using your preferred tools and workflow. We handle the rest.' },
              { icon: '💰', title: 'Get Paid', desc: 'Get paid within 24 hours of delivery acceptance. Weekly payouts available.' },
            ].map((step) => (
              <div key={step.title} className="card text-center">
                <div className="text-4xl mb-4">{step.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-white/50">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Makers Leaderboard */}
      <section className="py-24">
        <div className="section-container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="badge-brand mb-3">Leaderboard</div>
              <h2 className="text-3xl font-bold text-white">Top Makers</h2>
            </div>
            <div className="text-sm text-white/40">{availableMakers.length} makers available now</div>
          </div>

          <div className="space-y-4">
            {MAKERS.sort((a, b) => b.rating - a.rating).map((maker, rank) => (
              <Link
                key={maker.id}
                href={`/maker/${maker.id}`}
                className="card-interactive flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0',
                    rank === 0 && 'bg-yellow-500/20 text-yellow-400',
                    rank === 1 && 'bg-gray-300/20 text-gray-300',
                    rank === 2 && 'bg-amber-600/20 text-amber-600',
                    rank > 2 && 'bg-white/5 text-white/30'
                  )}>
                    #{rank + 1}
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-brand-500/20">
                    {maker.avatar}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-white">{maker.name}</h3>
                      {maker.topMaker && <span className="badge-brand text-xs">Top Maker</span>}
                    </div>
                    <p className="text-sm text-white/50">{maker.title}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 flex-wrap">
                  <div className="text-center">
                    <div className="text-sm font-bold text-yellow-400">★ {maker.rating}</div>
                    <div className="text-xs text-white/30">Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-white">{maker.completedOrders}</div>
                    <div className="text-xs text-white/30">Orders</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-bold text-white">{maker.responseTime}</div>
                    <div className="text-xs text-white/30">Response</div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {maker.skills.slice(0, 3).map((skill) => (
                      <span key={skill} className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-white/40">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div>
                    {maker.available ? (
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        <span className="text-xs text-emerald-400">Available</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-yellow-500" />
                        <span className="text-xs text-yellow-400">Busy</span>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="py-24">
        <div className="section-container">
          <h2 className="text-3xl font-bold text-white text-center mb-12">In-demand specialties</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {CATEGORY_INFO.map((cat) => (
              <div key={cat.id} className="card text-center">
                <div className="text-3xl mb-2">{cat.icon}</div>
                <h3 className="font-semibold text-white text-sm">{cat.name}</h3>
                <p className="text-xs text-white/40 mt-1">{formatNumber(cat.count)} orders</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="section-container">
          <div className="glass-strong p-12 md:p-20 text-center relative overflow-hidden">
            <div className="orb orb-3 !opacity-15" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Ready to start making?</h2>
              <p className="text-lg text-white/50 max-w-lg mx-auto mb-8">
                Apply today and start earning. Top makers earn $15K+ per month building software they love.
              </p>
              <button className="btn-primary text-lg !px-10 !py-4">
                Apply Now
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
