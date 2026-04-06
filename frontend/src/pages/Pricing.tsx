import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Try Qlaa with 3 free videos',
    features: [
      '3 video generations',
      'Basic AI script generation',
      'Standard image quality',
      'Video export (720p)',
      'Community support',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: '/month',
    description: 'For creators who want more',
    features: [
      '50 video generations/month',
      'Advanced AI scripts (GPT-4o)',
      'HD image quality (DALL-E 3)',
      'Video export (1080p)',
      'Premium voices (ElevenLabs)',
      'Background music library',
      'Priority processing',
      'Email support',
    ],
    cta: 'Start Pro',
    highlight: true,
  },
  {
    name: 'Business',
    price: '$49',
    period: '/month',
    description: 'For teams and agencies',
    features: [
      'Unlimited video generations',
      'Everything in Pro',
      'Custom brand templates',
      'Team collaboration',
      'API access',
      'Direct social publishing',
      'Analytics dashboard',
      'Priority support',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-[family-name:var(--font-display)]">Simple Pricing</h1>
          <p className="text-text-muted mt-4 text-lg">Start free, scale as you grow</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 ${
                plan.highlight
                  ? 'bg-gradient-to-b from-primary/10 to-surface border-2 border-primary relative'
                  : 'bg-surface border border-border'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-white text-xs font-medium rounded-full">
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-bold">{plan.name}</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold font-[family-name:var(--font-display)]">{plan.price}</span>
                <span className="text-text-muted">{plan.period}</span>
              </div>
              <p className="text-text-muted text-sm mt-2">{plan.description}</p>

              <Link
                to="/signup"
                className={`block text-center mt-6 px-6 py-3 rounded-lg font-medium transition-all ${
                  plan.highlight
                    ? 'bg-primary hover:bg-primary-dark text-white'
                    : 'bg-surface-lighter hover:bg-border text-white border border-border'
                }`}
              >
                {plan.cta}
              </Link>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? 'text-primary' : 'text-success'}`} />
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
