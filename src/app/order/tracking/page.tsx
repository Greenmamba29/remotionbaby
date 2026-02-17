'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ORDER_STATUS_CONFIG, type OrderStatus } from '@/lib/types';
import { SAMPLE_ORDERS, MAKERS } from '@/lib/data';
import { formatPrice, formatDate, cn } from '@/lib/utils';

export default function OrderTrackingPage() {
  const order = SAMPLE_ORDERS[0]; // Active order
  const maker = MAKERS.find((m) => m.id === order.makerId);
  const statusConfig = ORDER_STATUS_CONFIG[order.status];
  const [messageInput, setMessageInput] = useState('');

  const allStatuses: OrderStatus[] = ['pending', 'matched', 'scoping', 'in_progress', 'review', 'testing', 'delivered', 'completed'];
  const currentStatusIndex = allStatuses.indexOf(order.status);

  return (
    <div className="min-h-screen">
      {/* Live status banner */}
      <div className="bg-brand-500/10 border-b border-brand-500/20">
        <div className="section-container py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-500" />
            </span>
            <span className="text-sm font-medium text-brand-300">Live Tracking</span>
            <span className="text-sm text-white/40">&bull;</span>
            <span className="text-sm text-white/50">{order.id}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-white/50">ETA:</span>
            <span className="text-sm font-semibold text-white">{formatDate(order.estimatedDelivery)}</span>
          </div>
        </div>
      </div>

      <div className="section-container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main tracking panel */}
          <div className="lg:col-span-2 space-y-6">
            {/* Status header */}
            <div className="glass-strong p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className={cn('w-16 h-16 rounded-2xl flex items-center justify-center text-3xl', statusConfig.color + '/20')}>
                  {statusConfig.icon}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">{order.title}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={cn('badge', statusConfig.color + '/20 text-white border', statusConfig.color + '/30')}>
                      {statusConfig.label}
                    </span>
                    <span className="text-sm text-white/40">{statusConfig.description}</span>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white/50">Overall Progress</span>
                  <span className="text-brand-400 font-semibold">{order.progress}%</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full transition-all duration-1000 progress-pulse"
                    style={{ width: `${order.progress}%` }}
                  />
                </div>
              </div>

              {/* Status timeline */}
              <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-2">
                {allStatuses.map((status, i) => {
                  const config = ORDER_STATUS_CONFIG[status];
                  const isCompleted = i < currentStatusIndex;
                  const isCurrent = i === currentStatusIndex;
                  return (
                    <div key={status} className="flex items-center flex-shrink-0">
                      <div className="flex flex-col items-center">
                        <div
                          className={cn(
                            'w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all',
                            isCompleted && 'bg-brand-500 text-white',
                            isCurrent && 'bg-brand-500/20 text-brand-400 border-2 border-brand-500 animate-pulse-slow',
                            !isCompleted && !isCurrent && 'bg-white/5 text-white/20 border border-white/10'
                          )}
                        >
                          {isCompleted ? (
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <span className="text-xs">{config.icon}</span>
                          )}
                        </div>
                        <span className={cn('text-[10px] mt-1 whitespace-nowrap', isCurrent ? 'text-brand-400 font-medium' : 'text-white/30')}>
                          {config.label}
                        </span>
                      </div>
                      {i < allStatuses.length - 1 && (
                        <div className={cn('w-6 h-0.5 mx-1 mb-4', i < currentStatusIndex ? 'bg-brand-500' : 'bg-white/10')} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Milestones */}
            <div className="glass p-6">
              <h2 className="text-lg font-bold text-white mb-4">Build Milestones</h2>
              <div className="space-y-4">
                {order.milestones.map((milestone, i) => (
                  <div key={milestone.id} className="flex gap-4">
                    {/* Timeline connector */}
                    <div className="flex flex-col items-center">
                      <div
                        className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                          milestone.status === 'completed' && 'bg-emerald-500/20 text-emerald-400',
                          milestone.status === 'in_progress' && 'bg-brand-500/20 text-brand-400 animate-pulse-slow',
                          milestone.status === 'pending' && 'bg-white/5 text-white/20'
                        )}
                      >
                        {milestone.status === 'completed' ? (
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : milestone.status === 'in_progress' ? (
                          <div className="w-3 h-3 rounded-full bg-brand-400" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-white/20" />
                        )}
                      </div>
                      {i < order.milestones.length - 1 && (
                        <div className={cn('w-0.5 flex-1 my-1', milestone.status === 'completed' ? 'bg-emerald-500/30' : 'bg-white/5')} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-4">
                      <div className="flex items-center justify-between">
                        <h3 className={cn('font-semibold', milestone.status === 'pending' ? 'text-white/40' : 'text-white')}>
                          {milestone.title}
                        </h3>
                        {milestone.completedAt && (
                          <span className="text-xs text-white/30">{formatDate(milestone.completedAt)}</span>
                        )}
                        {milestone.status === 'in_progress' && (
                          <span className="badge-brand text-xs">In Progress</span>
                        )}
                      </div>
                      <p className={cn('text-sm mt-1', milestone.status === 'pending' ? 'text-white/20' : 'text-white/50')}>
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Messages / Activity */}
            <div className="glass p-6">
              <h2 className="text-lg font-bold text-white mb-4">Activity</h2>
              <div className="space-y-4 mb-4">
                {order.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      'flex gap-3',
                      msg.type === 'system' && 'justify-center'
                    )}
                  >
                    {msg.type === 'system' ? (
                      <div className="badge bg-white/5 text-white/40 text-xs border border-white/5">
                        {msg.content}
                      </div>
                    ) : (
                      <>
                        <div className={cn(
                          'w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0',
                          msg.senderId === 'user-001' ? 'bg-brand-500/20 text-brand-400' : 'bg-white/10 text-white/50'
                        )}>
                          {msg.senderName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-semibold text-white">{msg.senderName}</span>
                            <span className="text-xs text-white/30">{formatDate(msg.timestamp)}</span>
                          </div>
                          <p className="text-sm text-white/60 leading-relaxed">{msg.content}</p>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>

              {/* Message input */}
              <div className="flex gap-3 pt-4 border-t border-white/10">
                <input
                  type="text"
                  className="input flex-1"
                  placeholder="Send a message to your maker..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                />
                <button className="btn-primary !px-6" disabled={!messageInput.trim()}>
                  Send
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Maker card */}
            {maker && (
              <div className="glass p-6">
                <h3 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Your Maker</h3>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-brand-500/25">
                    {maker.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-white">{maker.name}</div>
                    <div className="text-sm text-brand-400">{maker.title}</div>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">Rating</span>
                    <span className="text-white">★ {maker.rating}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">Completed orders</span>
                    <span className="text-white">{maker.completedOrders}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">Response time</span>
                    <span className="text-white">{maker.responseTime}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="text-xs text-emerald-400">Online now</span>
                </div>
                <Link href={`/maker/${maker.id}`} className="btn-ghost w-full text-center text-sm text-brand-400">
                  View Full Profile
                </Link>
              </div>
            )}

            {/* Order details */}
            <div className="glass p-6">
              <h3 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Order Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Order ID</span>
                  <span className="text-white font-mono">{order.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Category</span>
                  <span className="text-white capitalize">{order.category.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Urgency</span>
                  <span className="text-white capitalize">{order.urgency}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Ordered</span>
                  <span className="text-white">{formatDate(order.createdAt)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/40">Est. Delivery</span>
                  <span className="text-white">{formatDate(order.estimatedDelivery)}</span>
                </div>
                <div className="flex justify-between text-sm pt-3 border-t border-white/10">
                  <span className="text-white/40">Total</span>
                  <span className="text-lg font-bold gradient-text">{formatPrice(order.totalPrice)}</span>
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="glass p-6">
              <h3 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="btn-ghost w-full text-left text-sm justify-start">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  Request Changes
                </button>
                <button className="btn-ghost w-full text-left text-sm justify-start">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Extend Deadline
                </button>
                <button className="btn-ghost w-full text-left text-sm justify-start text-red-400">
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  </svg>
                  Cancel Order
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
