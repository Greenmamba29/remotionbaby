import Link from 'next/link';
import { CATEGORY_INFO } from '@/lib/types';
import { SOFTWARE_TEMPLATES, MAKERS, TESTIMONIALS, PLATFORM_STATS } from '@/lib/data';
import { formatPrice, formatNumber } from '@/lib/utils';

function HeroSection() {
  return (
    <section className="relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Background effects */}
      <div className="absolute inset-0 dot-pattern opacity-50" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-950/50 to-surface-950" />

      <div className="section-container relative z-10 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-sm text-white/70">
              <span className="text-emerald-400 font-medium">{formatNumber(PLATFORM_STATS.totalOrders)}</span> projects delivered &bull; {PLATFORM_STATS.satisfactionRate}% satisfaction
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.9] mb-6 animate-slide-up">
            <span className="text-white">Order Software</span>
            <br />
            <span className="gradient-text-hero">Like You Order Food</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Browse the menu. Pick what you need. Get matched with a vetted engineer.
            Track your build in real-time. Software delivered to your door.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link href="/order/new" className="btn-primary text-lg !px-8 !py-4 w-full sm:w-auto">
              Start Your Order
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link href="/browse" className="btn-secondary text-lg !px-8 !py-4 w-full sm:w-auto">
              Browse the Menu
            </Link>
          </div>

          {/* Quick stats */}
          <div className="flex items-center justify-center gap-8 md:gap-12 mt-16 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">{formatNumber(PLATFORM_STATS.totalMakers)}+</div>
              <div className="text-sm text-white/40 mt-1">Vetted Makers</div>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">{PLATFORM_STATS.avgDeliveryDays} days</div>
              <div className="text-sm text-white/40 mt-1">Avg Delivery</div>
            </div>
            <div className="h-8 w-px bg-white/10" />
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-white">{PLATFORM_STATS.satisfactionRate}%</div>
              <div className="text-sm text-white/40 mt-1">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      title: 'Browse & Order',
      description: 'Pick from our software menu or describe what you need. Choose features, set urgency, and place your order in minutes.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
        </svg>
      ),
    },
    {
      number: '02',
      title: 'Get Matched',
      description: 'Our algorithm matches you with the perfect maker based on skills, availability, and track record. Average match time: 47 minutes.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      number: '03',
      title: 'Track in Real-Time',
      description: 'Watch your software being built with live progress updates, milestone notifications, and direct messaging with your maker.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
    {
      number: '04',
      title: 'Receive & Launch',
      description: 'Get your production-ready software delivered with documentation, source code, and deployment. Review, request revisions, and launch.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-pattern" />
      <div className="section-container relative">
        <div className="text-center mb-16">
          <div className="badge-brand mb-4">How It Works</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Four steps to your <span className="gradient-text">custom software</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            As easy as ordering delivery. Pick what you want, we handle the rest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={step.number} className="card group relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 -right-3 w-6 h-px bg-gradient-to-r from-white/20 to-transparent" />
              )}
              <div className="text-5xl font-black text-white/5 mb-4">{step.number}</div>
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 mb-4 group-hover:bg-brand-500/20 transition-colors">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="section-container">
        <div className="text-center mb-16">
          <div className="badge-brand mb-4">Software Menu</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What are you <span className="gradient-text">building</span> today?
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            From simple landing pages to complex SaaS platforms. Pick a category and start ordering.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORY_INFO.map((cat) => (
            <Link
              key={cat.id}
              href={`/browse?category=${cat.id}`}
              className="card-interactive text-center group"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="font-semibold text-white text-sm mb-1">{cat.name}</h3>
              <p className="text-xs text-white/40">{formatNumber(cat.count)} built</p>
              <div className={`mt-3 h-1 rounded-full bg-gradient-to-r ${cat.color} w-0 group-hover:w-full transition-all duration-500`} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function PopularTemplatesSection() {
  const popular = SOFTWARE_TEMPLATES.filter((t) => t.popular).slice(0, 4);

  return (
    <section className="relative py-24 md:py-32">
      <div className="absolute inset-0 grid-pattern" />
      <div className="section-container relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="badge-brand mb-4">Most Ordered</div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
              Popular <span className="gradient-text">orders</span>
            </h2>
            <p className="text-lg text-white/50">Tried, tested, and loved by thousands.</p>
          </div>
          <Link href="/browse" className="btn-ghost mt-4 md:mt-0 text-brand-400">
            View all templates
            <svg className="ml-1 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {popular.map((template) => (
            <Link key={template.id} href={`/order/new?template=${template.id}`} className="card-interactive group">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{template.icon}</span>
                  <div>
                    <h3 className="font-bold text-white text-lg">{template.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-yellow-400 text-sm">{'★'.repeat(Math.floor(template.rating))}</span>
                      <span className="text-sm text-white/50">{template.rating}</span>
                      <span className="text-white/20">|</span>
                      <span className="text-sm text-white/50">{formatNumber(template.ordersCompleted)} orders</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white">{formatPrice(template.basePrice)}</div>
                  <div className="text-xs text-white/40">starting from</div>
                </div>
              </div>
              <p className="text-sm text-white/50 mb-4 leading-relaxed">{template.description}</p>
              <div className="flex flex-wrap gap-2">
                {template.features.slice(0, 4).map((f) => (
                  <span key={f} className="px-2.5 py-1 text-xs rounded-lg bg-white/5 text-white/60 border border-white/5">
                    {f}
                  </span>
                ))}
                {template.features.length > 4 && (
                  <span className="px-2.5 py-1 text-xs rounded-lg bg-brand-500/10 text-brand-400 border border-brand-500/20">
                    +{template.features.length - 4} more
                  </span>
                )}
              </div>
              <div className="mt-4 flex items-center text-brand-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Order this
                <svg className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function TopMakersSection() {
  const topMakers = MAKERS.filter((m) => m.topMaker).slice(0, 4);

  return (
    <section className="relative py-24 md:py-32">
      <div className="section-container">
        <div className="text-center mb-16">
          <div className="badge-brand mb-4">Top Makers</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Built by the <span className="gradient-text">best engineers</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            Every maker is vetted through a rigorous process. Only the top 3% are accepted.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topMakers.map((maker) => (
            <Link key={maker.id} href={`/maker/${maker.id}`} className="card-interactive text-center group">
              {/* Avatar */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-xl font-bold text-white mx-auto mb-4 shadow-lg shadow-brand-500/25">
                {maker.avatar}
              </div>
              <h3 className="font-bold text-white text-lg">{maker.name}</h3>
              <p className="text-sm text-brand-400 mb-2">{maker.title}</p>
              <div className="flex items-center justify-center gap-2 mb-3">
                <span className="text-yellow-400 text-sm">★</span>
                <span className="text-sm text-white/70">{maker.rating}</span>
                <span className="text-white/20">|</span>
                <span className="text-sm text-white/50">{maker.completedOrders} orders</span>
              </div>
              <div className="flex flex-wrap justify-center gap-1.5">
                {maker.skills.slice(0, 3).map((skill) => (
                  <span key={skill} className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-white/50">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-center gap-1.5">
                {maker.available ? (
                  <>
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="text-xs text-emerald-400">Available now</span>
                  </>
                ) : (
                  <>
                    <span className="h-2 w-2 rounded-full bg-yellow-500" />
                    <span className="text-xs text-yellow-400">Busy</span>
                  </>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 grid-pattern" />
      <div className="section-container relative">
        <div className="text-center mb-16">
          <div className="badge-brand mb-4">Testimonials</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Loved by <span className="gradient-text">{formatNumber(PLATFORM_STATS.totalOrders)}+</span> customers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="card">
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-white/70 leading-relaxed mb-6">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500/50 to-purple-500/50 flex items-center justify-center text-sm font-bold text-white">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
                <div className="badge-brand text-xs">{t.orderType}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="section-container">
        <div className="relative glass-strong p-12 md:p-20 text-center overflow-hidden">
          <div className="orb orb-1 !opacity-20 !w-[300px] !h-[300px]" />
          <div className="orb orb-2 !opacity-20 !w-[200px] !h-[200px]" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Ready to order your<br /><span className="gradient-text">next software build?</span>
            </h2>
            <p className="text-lg text-white/50 max-w-xl mx-auto mb-8">
              Join {formatNumber(PLATFORM_STATS.totalOrders)}+ teams who&apos;ve replaced months of hiring and agency work with a single order.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/order/new" className="btn-primary text-lg !px-10 !py-4">
                Start Your Order
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href="/browse" className="btn-secondary text-lg !px-10 !py-4">
                Explore the Menu
              </Link>
            </div>
            <p className="text-sm text-white/30 mt-6">No commitment. Cancel anytime. 100% satisfaction guarantee.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorksSection />
      <CategoriesSection />
      <PopularTemplatesSection />
      <TopMakersSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
