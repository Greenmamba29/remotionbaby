'use client';

import Link from 'next/link';
import { ORDER_STATUS_CONFIG } from '@/lib/types';
import { SAMPLE_ORDERS, MAKERS } from '@/lib/data';
import { formatPrice, formatDate, cn } from '@/lib/utils';

export default function DashboardPage() {
  const activeOrders = SAMPLE_ORDERS.filter((o) => !['completed', 'delivered'].includes(o.status));
  const completedOrders = SAMPLE_ORDERS.filter((o) => ['completed', 'delivered'].includes(o.status));
  const totalSpent = SAMPLE_ORDERS.reduce((sum, o) => sum + o.totalPrice, 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative py-12 overflow-hidden">
        <div className="absolute inset-0 dot-pattern opacity-20" />
        <div className="section-container relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Your Dashboard</h1>
              <p className="text-white/50">Track all your software orders in one place.</p>
            </div>
            <Link href="/order/new" className="btn-primary">
              New Order
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <div className="section-container pb-24">
        {/* Stats cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass p-4">
            <div className="text-sm text-white/40 mb-1">Active Orders</div>
            <div className="text-3xl font-bold text-white">{activeOrders.length}</div>
          </div>
          <div className="glass p-4">
            <div className="text-sm text-white/40 mb-1">Completed</div>
            <div className="text-3xl font-bold text-emerald-400">{completedOrders.length}</div>
          </div>
          <div className="glass p-4">
            <div className="text-sm text-white/40 mb-1">Total Spent</div>
            <div className="text-3xl font-bold gradient-text">{formatPrice(totalSpent)}</div>
          </div>
          <div className="glass p-4">
            <div className="text-sm text-white/40 mb-1">Avg Rating Given</div>
            <div className="text-3xl font-bold text-yellow-400">4.9 ★</div>
          </div>
        </div>

        {/* Active Orders */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500" />
            </span>
            Active Orders
          </h2>
          <div className="space-y-4">
            {activeOrders.map((order) => {
              const statusConfig = ORDER_STATUS_CONFIG[order.status];
              const maker = MAKERS.find((m) => m.id === order.makerId);

              return (
                <Link key={order.id} href="/order/tracking" className="block card-interactive">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0', statusConfig.color + '/20')}>
                        {statusConfig.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-bold text-white">{order.title}</h3>
                          <span className={cn('badge text-xs', statusConfig.color + '/20 text-white border', statusConfig.color + '/30')}>
                            {statusConfig.label}
                          </span>
                        </div>
                        <p className="text-sm text-white/50 line-clamp-1">{order.description}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-white/40">
                          <span className="font-mono">{order.id}</span>
                          {maker && (
                            <>
                              <span>&bull;</span>
                              <span>Maker: {maker.name}</span>
                            </>
                          )}
                          <span>&bull;</span>
                          <span>ETA: {formatDate(order.estimatedDelivery)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 md:flex-shrink-0">
                      {/* Progress mini */}
                      <div className="w-32">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-white/40">Progress</span>
                          <span className="text-brand-400 font-medium">{order.progress}%</span>
                        </div>
                        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full"
                            style={{ width: `${order.progress}%` }}
                          />
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-lg font-bold text-white">{formatPrice(order.totalPrice)}</div>
                        <div className="text-xs text-white/40 capitalize">{order.urgency}</div>
                      </div>

                      <svg className="w-5 h-5 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Completed Orders */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Completed Orders
          </h2>
          <div className="space-y-4">
            {completedOrders.map((order) => {
              const maker = MAKERS.find((m) => m.id === order.makerId);
              return (
                <div key={order.id} className="card">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center text-2xl flex-shrink-0">
                        ✅
                      </div>
                      <div>
                        <h3 className="font-bold text-white">{order.title}</h3>
                        <div className="flex items-center gap-3 mt-1 text-sm text-white/40">
                          <span className="font-mono">{order.id}</span>
                          {maker && <span>by {maker.name}</span>}
                          <span>Completed {formatDate(order.updatedAt)}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-white">{formatPrice(order.totalPrice)}</div>
                      </div>
                      <button className="btn-ghost text-sm text-brand-400">Reorder</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
