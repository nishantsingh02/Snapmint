import React from 'react';
import { Check, X } from 'lucide-react';

export const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for occasional use',
      features: [
        'Standard Export (1x, 2x)',
        'Basic Backgrounds',
        '3 Browser Frames',
        'Standard Shadows',
        'Watermark included',
      ],
      notIncluded: [
        '3x High-Res Export',
        'Mesh Gradients',
        'Device Frames (iPhone, Mac)',
        '3D Tilt Controls',
        'Cloud Presets',
      ],
      cta: 'Current Plan',
      highlight: false,
    },
    {
      name: 'Pro',
      price: '$9',
      description: 'For creators & developers',
      features: [
        'Everything in Free',
        '3x High-Res Export',
        'Mesh Gradients',
        'All Device Frames',
        '3D Tilt Controls',
        'No Watermark',
      ],
      notIncluded: [
        'Priority Support',
        'API Access',
        'Batch Export',
      ],
      cta: 'Upgrade to Pro',
      highlight: true,
    },
    {
      name: 'Ultra Pro',
      price: '$19',
      description: 'Ultimate power for teams',
      features: [
        'Everything in Pro',
        'Priority Support',
        'API Access',
        'Batch Export',
        'Custom Domain',
        'Team Collaboration',
      ],
      notIncluded: [],
      cta: 'Get Ultra Pro',
      highlight: false,
    },
  ];

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">Choose Your Plan</h2>
        <p className="text-zinc-400">Unlock more features and take your screenshots to the next level.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div 
            key={plan.name}
            className={`relative flex flex-col p-8 rounded-2xl border ${
              plan.highlight 
                ? 'bg-zinc-900 border-emerald-500 shadow-xl shadow-emerald-500/10' 
                : 'bg-zinc-900/50 border-zinc-800'
            }`}
          >
            {plan.highlight && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-bold uppercase py-1 px-3 rounded-full">
                Most Popular
              </span>
            )}

            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">{plan.price}</span>
                <span className="text-zinc-500 text-sm">/month</span>
              </div>
              <p className="text-zinc-500 text-sm mt-2">{plan.description}</p>
            </div>

            <div className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature) => (
                <div key={feature} className="flex gap-3 items-start text-sm text-zinc-300">
                  <Check size={16} className="text-emerald-500 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
              {plan.notIncluded.map((feature) => (
                <div key={feature} className="flex gap-3 items-start text-sm text-zinc-600">
                  <X size={16} className="mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <button 
              className={`w-full py-3 rounded-xl font-bold transition-all ${
                plan.highlight
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20'
                  : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-300'
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
