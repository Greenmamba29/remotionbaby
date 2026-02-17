'use client';

import { useState, useCallback, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CATEGORY_INFO, URGENCY_CONFIG, type SoftwareCategory, type UrgencyLevel } from '@/lib/types';
import { SOFTWARE_TEMPLATES, MAKERS } from '@/lib/data';
import { formatPrice, cn, calculateTotal } from '@/lib/utils';

type Step = 'category' | 'template' | 'customize' | 'urgency' | 'details' | 'review';

const STEPS: { id: Step; label: string }[] = [
  { id: 'category', label: 'Category' },
  { id: 'template', label: 'Template' },
  { id: 'customize', label: 'Customize' },
  { id: 'urgency', label: 'Urgency' },
  { id: 'details', label: 'Details' },
  { id: 'review', label: 'Review' },
];

export default function OrderBuilderPage() {
  const searchParams = useSearchParams();
  const templateParam = searchParams.get('template');
  const [currentStep, setCurrentStep] = useState<Step>('category');
  const [selectedCategory, setSelectedCategory] = useState<SoftwareCategory | null>(null);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);

  useEffect(() => {
    if (templateParam) {
      const template = SOFTWARE_TEMPLATES.find((t) => t.id === templateParam);
      if (template) {
        setSelectedCategory(template.category);
        setSelectedTemplateId(template.id);
        setSelectedFeatures(template.features.slice(0, 3));
        setCurrentStep('customize');
      }
    }
  }, [templateParam]);
  const [urgency, setUrgency] = useState<UrgencyLevel>('standard');
  const [customDescription, setCustomDescription] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const selectedTemplate = SOFTWARE_TEMPLATES.find((t) => t.id === selectedTemplateId);
  const currentStepIndex = STEPS.findIndex((s) => s.id === currentStep);
  const urgencyConfig = URGENCY_CONFIG[urgency];
  const totalPrice = selectedTemplate
    ? calculateTotal(selectedTemplate.basePrice, urgencyConfig.multiplier, selectedFeatures.length)
    : 0;

  const matchedMaker = selectedCategory
    ? MAKERS.find((m) => m.available && m.specialties.includes(selectedCategory))
    : null;

  const goNext = useCallback(() => {
    const idx = STEPS.findIndex((s) => s.id === currentStep);
    if (idx < STEPS.length - 1) setCurrentStep(STEPS[idx + 1].id);
  }, [currentStep]);

  const goBack = useCallback(() => {
    const idx = STEPS.findIndex((s) => s.id === currentStep);
    if (idx > 0) setCurrentStep(STEPS[idx - 1].id);
  }, [currentStep]);

  const toggleFeature = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature) ? prev.filter((f) => f !== feature) : [...prev, feature]
    );
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="section-container">
          <div className="max-w-lg mx-auto text-center glass-strong p-12 animate-scale-in">
            <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-4xl mx-auto mb-6">
              ✅
            </div>
            <h1 className="text-3xl font-bold text-white mb-3">Order Placed!</h1>
            <p className="text-white/60 mb-2">Your order <span className="text-brand-400 font-mono font-bold">ORD-2024-001</span> has been received.</p>
            <p className="text-white/40 text-sm mb-8">
              We&apos;re matching you with the perfect maker now. You&apos;ll receive a notification within {urgency === 'lightning' ? '15 minutes' : urgency === 'rush' ? '1 hour' : '2 hours'}.
            </p>

            {matchedMaker && (
              <div className="glass p-4 mb-8 text-left">
                <div className="text-xs text-emerald-400 font-medium mb-2">Likely Match</div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
                    {matchedMaker.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{matchedMaker.name}</div>
                    <div className="text-sm text-white/50">{matchedMaker.title} &bull; ★ {matchedMaker.rating}</div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/order/tracking" className="btn-primary">
                Track Your Order
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href="/dashboard" className="btn-secondary">
                Go to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Progress Bar */}
      <div className="sticky top-16 z-40 bg-surface-950/90 backdrop-blur-xl border-b border-white/5">
        <div className="section-container py-4">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-lg font-bold text-white">New Order</h1>
            {selectedTemplate && (
              <div className="text-right">
                <span className="text-2xl font-bold text-white">{formatPrice(totalPrice)}</span>
                <span className="text-sm text-white/40 ml-1">estimated</span>
              </div>
            )}
          </div>

          {/* Step indicators */}
          <div className="flex items-center gap-2">
            {STEPS.map((step, i) => (
              <div key={step.id} className="flex items-center flex-1">
                <button
                  className={cn(
                    'flex items-center gap-2 text-sm font-medium transition-colors',
                    i <= currentStepIndex ? 'text-brand-400' : 'text-white/30'
                  )}
                  onClick={() => i < currentStepIndex && setCurrentStep(step.id)}
                  disabled={i > currentStepIndex}
                >
                  <div
                    className={cn(
                      'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all',
                      i < currentStepIndex && 'bg-brand-500 text-white',
                      i === currentStepIndex && 'bg-brand-500/20 text-brand-400 border border-brand-500/50',
                      i > currentStepIndex && 'bg-white/5 text-white/30 border border-white/10'
                    )}
                  >
                    {i < currentStepIndex ? (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span className="hidden sm:inline">{step.label}</span>
                </button>
                {i < STEPS.length - 1 && (
                  <div className={cn('flex-1 h-px mx-2', i < currentStepIndex ? 'bg-brand-500' : 'bg-white/10')} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="section-container py-12">
        <div className="max-w-4xl mx-auto">
          {/* Step: Category */}
          {currentStep === 'category' && (
            <div className="animate-fade-in">
              <h2 className="text-3xl font-bold text-white mb-2">What type of software do you need?</h2>
              <p className="text-white/50 mb-8">Pick a category to see available templates and pricing.</p>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {CATEGORY_INFO.map((cat) => (
                  <button
                    key={cat.id}
                    className={cn(
                      'card text-center group cursor-pointer transition-all',
                      selectedCategory === cat.id
                        ? 'bg-brand-500/20 border-brand-500/50 shadow-lg shadow-brand-500/20'
                        : 'hover:bg-white/10'
                    )}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSelectedTemplateId(null);
                      setSelectedFeatures([]);
                    }}
                  >
                    <div className="text-3xl mb-2">{cat.icon}</div>
                    <h3 className="font-semibold text-white text-sm">{cat.name}</h3>
                    <p className="text-xs text-white/40 mt-1">{cat.description}</p>
                  </button>
                ))}
              </div>
              <div className="flex justify-end mt-8">
                <button className="btn-primary" disabled={!selectedCategory} onClick={goNext}>
                  Continue
                  <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step: Template */}
          {currentStep === 'template' && (
            <div className="animate-fade-in">
              <h2 className="text-3xl font-bold text-white mb-2">Choose your template</h2>
              <p className="text-white/50 mb-8">Select a starting point for your build. You can customize everything next.</p>
              <div className="space-y-4">
                {SOFTWARE_TEMPLATES.filter((t) => t.category === selectedCategory).map((template) => (
                  <button
                    key={template.id}
                    className={cn(
                      'w-full text-left card transition-all',
                      selectedTemplateId === template.id
                        ? 'bg-brand-500/15 border-brand-500/50 shadow-lg shadow-brand-500/10'
                        : 'hover:bg-white/10 cursor-pointer'
                    )}
                    onClick={() => {
                      setSelectedTemplateId(template.id);
                      setSelectedFeatures(template.features.slice(0, 3));
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <span className="text-3xl">{template.icon}</span>
                        <div>
                          <h3 className="font-bold text-white text-lg">{template.name}</h3>
                          <p className="text-sm text-white/50 mt-1">{template.description}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-yellow-400 text-sm">★ {template.rating}</span>
                            <span className="text-sm text-white/40">{template.estimatedDays} day delivery</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0 ml-4">
                        <div className="text-2xl font-bold text-white">{formatPrice(template.basePrice)}</div>
                        <div className="text-xs text-white/40">starting</div>
                      </div>
                    </div>
                  </button>
                ))}

                {/* Custom option */}
                <button
                  className={cn(
                    'w-full text-left card transition-all border-dashed',
                    selectedTemplateId === 'custom'
                      ? 'bg-brand-500/15 border-brand-500/50'
                      : 'hover:bg-white/10 cursor-pointer'
                  )}
                  onClick={() => setSelectedTemplateId('custom')}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">🛠️</span>
                    <div>
                      <h3 className="font-bold text-white text-lg">Custom Build</h3>
                      <p className="text-sm text-white/50">Describe exactly what you need and we&apos;ll match you with the right maker.</p>
                    </div>
                    <div className="text-right flex-shrink-0 ml-auto">
                      <div className="text-lg font-bold text-white">Custom Quote</div>
                    </div>
                  </div>
                </button>
              </div>

              <div className="flex justify-between mt-8">
                <button className="btn-secondary" onClick={goBack}>Back</button>
                <button className="btn-primary" disabled={!selectedTemplateId} onClick={goNext}>
                  Continue
                  <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step: Customize */}
          {currentStep === 'customize' && (
            <div className="animate-fade-in">
              <h2 className="text-3xl font-bold text-white mb-2">Customize your order</h2>
              <p className="text-white/50 mb-8">Select the features you need. First 3 are included, additional features are $99 each.</p>

              {selectedTemplate && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {selectedTemplate.features.map((feature) => (
                    <button
                      key={feature}
                      className={cn(
                        'flex items-center gap-3 p-4 rounded-xl border transition-all text-left',
                        selectedFeatures.includes(feature)
                          ? 'bg-brand-500/15 border-brand-500/40 text-white'
                          : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
                      )}
                      onClick={() => toggleFeature(feature)}
                    >
                      <div
                        className={cn(
                          'w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-all',
                          selectedFeatures.includes(feature)
                            ? 'bg-brand-500 border-brand-500'
                            : 'border-white/20'
                        )}
                      >
                        {selectedFeatures.includes(feature) && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-sm font-medium">{feature}</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="glass p-4 mb-4">
                <label className="block text-sm font-medium text-white/70 mb-2">Additional requirements (optional)</label>
                <textarea
                  className="input min-h-[120px] resize-y"
                  placeholder="Describe any specific requirements, integrations, or customizations you need..."
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                />
              </div>

              <div className="flex justify-between mt-8">
                <button className="btn-secondary" onClick={goBack}>Back</button>
                <button className="btn-primary" onClick={goNext}>
                  Continue
                  <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step: Urgency */}
          {currentStep === 'urgency' && (
            <div className="animate-fade-in">
              <h2 className="text-3xl font-bold text-white mb-2">How fast do you need it?</h2>
              <p className="text-white/50 mb-8">Choose your delivery speed. Faster delivery = higher priority matching.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(Object.entries(URGENCY_CONFIG) as [UrgencyLevel, typeof URGENCY_CONFIG[UrgencyLevel]][]).map(([key, config]) => (
                  <button
                    key={key}
                    className={cn(
                      'card text-center transition-all cursor-pointer',
                      urgency === key
                        ? 'bg-brand-500/15 border-brand-500/50 shadow-lg shadow-brand-500/10'
                        : 'hover:bg-white/10'
                    )}
                    onClick={() => setUrgency(key)}
                  >
                    <div className="text-4xl mb-3">{config.icon}</div>
                    <h3 className="font-bold text-white text-xl mb-1">{config.label}</h3>
                    <p className="text-brand-400 font-semibold text-lg mb-2">{config.days}</p>
                    <p className="text-sm text-white/40 mb-4">{config.description}</p>
                    {selectedTemplate && (
                      <div className="pt-3 border-t border-white/10">
                        <span className="text-2xl font-bold text-white">
                          {formatPrice(calculateTotal(selectedTemplate.basePrice, config.multiplier, selectedFeatures.length))}
                        </span>
                        {config.multiplier > 1 && (
                          <div className="text-xs text-white/30 mt-1">{config.multiplier}x base price</div>
                        )}
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="flex justify-between mt-8">
                <button className="btn-secondary" onClick={goBack}>Back</button>
                <button className="btn-primary" onClick={goNext}>
                  Continue
                  <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step: Details */}
          {currentStep === 'details' && (
            <div className="animate-fade-in">
              <h2 className="text-3xl font-bold text-white mb-2">Almost there!</h2>
              <p className="text-white/50 mb-8">Just need a few details to get your order started.</p>
              <div className="glass p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Your name</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="John Doe"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Email address</label>
                  <input
                    type="email"
                    className="input"
                    placeholder="john@company.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/70 mb-2">Project name</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="My Awesome Project"
                    defaultValue={selectedTemplate?.name || ''}
                  />
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <button className="btn-secondary" onClick={goBack}>Back</button>
                <button className="btn-primary" disabled={!contactName || !contactEmail} onClick={goNext}>
                  Review Order
                  <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step: Review */}
          {currentStep === 'review' && (
            <div className="animate-fade-in">
              <h2 className="text-3xl font-bold text-white mb-2">Review your order</h2>
              <p className="text-white/50 mb-8">Double-check everything before placing your order.</p>

              <div className="space-y-4">
                {/* Order summary card */}
                <div className="glass-strong p-6">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <span className="text-4xl">{selectedTemplate?.icon || '🛠️'}</span>
                      <div>
                        <h3 className="text-xl font-bold text-white">{selectedTemplate?.name || 'Custom Build'}</h3>
                        <p className="text-sm text-white/50">
                          {CATEGORY_INFO.find((c) => c.id === selectedCategory)?.name} &bull; {urgencyConfig.label} Delivery
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-3">Included Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedFeatures.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-white/70">
                          <svg className="w-4 h-4 text-brand-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>

                  {customDescription && (
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-2">Custom Requirements</h4>
                      <p className="text-sm text-white/50 bg-white/5 p-3 rounded-lg">{customDescription}</p>
                    </div>
                  )}

                  {/* Pricing breakdown */}
                  <div className="border-t border-white/10 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50">Base price</span>
                      <span className="text-white">{formatPrice(selectedTemplate?.basePrice || 0)}</span>
                    </div>
                    {urgencyConfig.multiplier > 1 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-white/50">{urgencyConfig.label} delivery ({urgencyConfig.multiplier}x)</span>
                        <span className="text-white">
                          +{formatPrice((selectedTemplate?.basePrice || 0) * (urgencyConfig.multiplier - 1))}
                        </span>
                      </div>
                    )}
                    {selectedFeatures.length > 3 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-white/50">Extra features ({selectedFeatures.length - 3} x $99)</span>
                        <span className="text-white">+{formatPrice((selectedFeatures.length - 3) * 99)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-lg font-bold pt-2 border-t border-white/10">
                      <span className="text-white">Total</span>
                      <span className="gradient-text">{formatPrice(totalPrice)}</span>
                    </div>
                  </div>
                </div>

                {/* Delivery info */}
                <div className="glass p-4 flex items-center gap-4">
                  <div className="text-2xl">{urgencyConfig.icon}</div>
                  <div>
                    <div className="font-semibold text-white">{urgencyConfig.label} Delivery</div>
                    <div className="text-sm text-white/50">Estimated: {urgencyConfig.days}</div>
                  </div>
                </div>

                {/* Maker preview */}
                {matchedMaker && (
                  <div className="glass p-4">
                    <div className="text-xs text-white/40 uppercase tracking-wider mb-3">Recommended Maker</div>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-brand-500/25">
                        {matchedMaker.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-white">{matchedMaker.name}</div>
                        <div className="text-sm text-white/50">{matchedMaker.title} &bull; ★ {matchedMaker.rating} &bull; {matchedMaker.completedOrders} orders</div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        <span className="text-xs text-emerald-400">Online</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Guarantees */}
                <div className="glass p-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg mb-1">🛡️</div>
                      <div className="text-xs text-white/50">Money-back guarantee</div>
                    </div>
                    <div>
                      <div className="text-lg mb-1">🔒</div>
                      <div className="text-xs text-white/50">Secure payments</div>
                    </div>
                    <div>
                      <div className="text-lg mb-1">📝</div>
                      <div className="text-xs text-white/50">Free revisions</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <button className="btn-secondary" onClick={goBack}>Back</button>
                <button className="btn-primary text-lg !px-8 !py-4" onClick={handlePlaceOrder}>
                  Place Order &bull; {formatPrice(totalPrice)}
                  <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
