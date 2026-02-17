import Link from 'next/link';
import { MAKERS } from '@/lib/data';
import { CATEGORY_INFO } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function MakerProfilePage({ params }: { params: { id: string } }) {
  const maker = MAKERS.find((m) => m.id === params.id) || MAKERS[0];

  return (
    <div className="min-h-screen">
      {/* Hero header */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="orb orb-1 !opacity-10" />
        <div className="section-container relative">
          <div className="flex flex-col md:flex-row items-start gap-8">
            {/* Avatar */}
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-2xl shadow-brand-500/30">
              {maker.avatar}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl font-bold text-white">{maker.name}</h1>
                {maker.topMaker && <span className="badge-brand">Top Maker</span>}
                {maker.available ? (
                  <div className="flex items-center gap-1.5">
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </span>
                    <span className="text-sm text-emerald-400">Available</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" />
                    <span className="text-sm text-yellow-400">Busy</span>
                  </div>
                )}
              </div>
              <p className="text-lg text-brand-400 mb-2">{maker.title}</p>
              <p className="text-white/50 mb-4 max-w-2xl">{maker.bio}</p>

              <div className="flex items-center gap-4 text-sm text-white/40">
                <span>📍 {maker.location}</span>
                <span>&bull;</span>
                <span>🌐 {maker.languages.join(', ')}</span>
                <span>&bull;</span>
                <span>⚡ {maker.responseTime} response</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link href="/order/new" className="btn-primary">
                Order from {maker.name.split(' ')[0]}
              </Link>
              <button className="btn-secondary text-sm">Send Message</button>
            </div>
          </div>
        </div>
      </section>

      <div className="section-container pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              <div className="glass p-4 text-center">
                <div className="text-2xl font-bold text-yellow-400">★ {maker.rating}</div>
                <div className="text-xs text-white/40 mt-1">Rating</div>
              </div>
              <div className="glass p-4 text-center">
                <div className="text-2xl font-bold text-white">{maker.completedOrders}</div>
                <div className="text-xs text-white/40 mt-1">Orders</div>
              </div>
              <div className="glass p-4 text-center">
                <div className="text-2xl font-bold text-white">{maker.responseTime}</div>
                <div className="text-xs text-white/40 mt-1">Response</div>
              </div>
              <div className="glass p-4 text-center">
                <div className="text-2xl font-bold text-white">${maker.hourlyRate}</div>
                <div className="text-xs text-white/40 mt-1">Per Hour</div>
              </div>
            </div>

            {/* Skills */}
            <div className="glass p-6">
              <h2 className="text-lg font-bold text-white mb-4">Skills & Technologies</h2>
              <div className="flex flex-wrap gap-2">
                {maker.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1.5 text-sm rounded-lg bg-brand-500/10 text-brand-300 border border-brand-500/20">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Specialties */}
            <div className="glass p-6">
              <h2 className="text-lg font-bold text-white mb-4">Specialties</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {maker.specialties.map((spec) => {
                  const catInfo = CATEGORY_INFO.find((c) => c.id === spec);
                  return catInfo ? (
                    <div key={spec} className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
                      <span className="text-2xl">{catInfo.icon}</span>
                      <div>
                        <div className="font-medium text-white text-sm">{catInfo.name}</div>
                        <div className="text-xs text-white/40">{catInfo.description}</div>
                      </div>
                    </div>
                  ) : null;
                })}
              </div>
            </div>

            {/* Portfolio */}
            <div className="glass p-6">
              <h2 className="text-lg font-bold text-white mb-4">Portfolio</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {maker.portfolio.map((item) => (
                  <div key={item.id} className="glass p-4 hover:bg-white/10 transition-colors">
                    <div className="w-full h-32 rounded-lg bg-gradient-to-br from-brand-500/20 to-purple-500/20 flex items-center justify-center mb-3">
                      <span className="text-4xl">
                        {CATEGORY_INFO.find((c) => c.id === item.category)?.icon || '📁'}
                      </span>
                    </div>
                    <h3 className="font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-white/50 mt-1">{item.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 text-xs rounded-md bg-white/5 text-white/40">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick order */}
            <div className="glass-strong p-6">
              <h3 className="font-bold text-white mb-4">Quick Order</h3>
              <p className="text-sm text-white/50 mb-4">
                Start a project with {maker.name.split(' ')[0]} directly.
              </p>
              <Link href="/order/new" className="btn-primary w-full text-center">
                Start a Project
              </Link>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-white/50">
                  <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Money-back guarantee
                </div>
                <div className="flex items-center gap-2 text-white/50">
                  <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Free revisions
                </div>
                <div className="flex items-center gap-2 text-white/50">
                  <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Source code included
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="glass p-6">
              <h3 className="font-bold text-white mb-4">Recent Reviews</h3>
              <div className="space-y-4">
                {[
                  { name: 'Alex M.', rating: 5, text: 'Incredible work. Delivered ahead of schedule and the code quality was outstanding.' },
                  { name: 'Sarah K.', rating: 5, text: 'Best developer I\'ve worked with. Communication was perfect throughout.' },
                  { name: 'Mike R.', rating: 5, text: 'Exactly what I needed. Will definitely order again.' },
                ].map((review, i) => (
                  <div key={i} className="pb-4 border-b border-white/5 last:border-0 last:pb-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-yellow-400 text-sm">{'★'.repeat(review.rating)}</span>
                      <span className="text-sm font-medium text-white">{review.name}</span>
                    </div>
                    <p className="text-sm text-white/50">{review.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="glass p-6">
              <h3 className="font-bold text-white mb-4">Availability</h3>
              <div className="space-y-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
                  <div key={day} className="flex items-center justify-between text-sm">
                    <span className="text-white/50">{day}</span>
                    <span className="text-emerald-400">Available</span>
                  </div>
                ))}
                {['Sat', 'Sun'].map((day) => (
                  <div key={day} className="flex items-center justify-between text-sm">
                    <span className="text-white/50">{day}</span>
                    <span className="text-white/30">Limited</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
