'use client';

import { motion } from 'framer-motion';
import { Check, Sparkles, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';

const packages = [
  {
    name: 'Starter',
    price: 10000,
    displayPrice: '₹10,000',
    period: '/month',
    description: 'Perfect for small businesses starting with digital marketing.',
    features: [
      'Google Ads management (up to ₹50K spend)',
      '1 campaign, 3 ad groups',
      'Basic keyword research',
      'Conversion tracking setup',
      'Monthly performance report',
      'Email support',
    ],
    popular: false,
  },
  {
    name: 'Growth',
    price: 15000,
    displayPrice: '₹15,000',
    period: '/month',
    description: 'Best for growing businesses ready to scale their ads.',
    features: [
      'Google Ads management (up to ₹2L spend)',
      'Meta Ads management',
      'Unlimited campaigns & ad groups',
      'Advanced keyword & audience research',
      'Landing page optimization',
      'A/B testing',
      'Weekly performance report',
      'Priority email + call support',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 20000,
    displayPrice: '₹20,000',
    period: '/month',
    description: 'For established businesses with complex needs.',
    features: [
      'Everything in Growth',
      'Unlimited ad spend',
      'Google Ads + Meta + LinkedIn',
      'Custom landing pages',
      'Full-funnel strategy',
      'Dedicated account manager',
      'Daily monitoring',
      'Bi-weekly strategy calls',
    ],
    popular: false,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const popUp = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 70, damping: 15 },
  },
};

export default function Pricing() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [error, setError] = useState('');

 
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      // If page was restored from cache (back/forward navigation)
      if (event.persisted) {
        setLoadingPlan(null);
        setError('');
      } else {
        // Also reset on normal page show
        setLoadingPlan(null);
        setError('');
      }
    };

    const handleVisibilityChange = () => {
      // When tab becomes visible again, reset loading
      if (document.visibilityState === 'visible') {
        setLoadingPlan(null);
      }
    };

    window.addEventListener('pageshow', handlePageShow);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('pageshow', handlePageShow);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const handlePayment = async (pkg: typeof packages[0]) => {
    setLoadingPlan(pkg.name);
    setError('');

    try {
      const res = await fetch('/api/payu/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planName: pkg.name,
          amount: pkg.price,
          name: '',
          email: '',
          phone: '',
        }),
      });

      const data = await res.json();

      if (!data.success) throw new Error(data.error || 'Failed to initiate');

      // Create hidden form and submit to PayU
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = data.action;

      Object.entries(data.fields).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = String(value);
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
    } catch (err) {
      console.error(err);
      setError('Payment failed to start. Please try again.');
      setLoadingPlan(null);
    }
  };

  return (
    <section id="pricing" className="relative py-16 md:py-24 px-5 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-xs sm:text-sm font-semibold text-purple-400 uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="mt-3 md:mt-4 text-3xl sm:text-4xl md:text-6xl font-bold text-white tracking-tight px-2">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="mt-4 md:mt-6 max-w-2xl mx-auto text-base md:text-lg text-gray-400 px-2">
            No hidden fees. No long-term contracts. Cancel anytime.
          </p>
        </motion.div>

        {error && (
          <div className="text-center text-red-400 text-sm mb-6 bg-red-500/10 border border-red-500/20 rounded-xl p-3 max-w-md mx-auto">
            {error}
          </div>
        )}

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {packages.map((pkg) => (
            <motion.div
              key={pkg.name}
              variants={popUp}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`relative gradient-card p-7 md:p-8 ${
                pkg.popular ? 'border-purple-500/40 shadow-2xl shadow-purple-500/20' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3 h-3" />
                  Most Popular
                </div>
              )}

              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                {pkg.name}
              </h3>
              <p className="text-sm text-gray-400 mb-6">{pkg.description}</p>

              <div className="mb-6">
                <span className="text-4xl md:text-5xl font-bold gradient-text">
                  {pkg.displayPrice}
                </span>
                <span className="text-gray-500 text-sm ml-1">{pkg.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <motion.button
                onClick={() => handlePayment(pkg)}
                disabled={loadingPlan === pkg.name}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                  pkg.popular
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/40'
                    : 'glass text-white hover:bg-white/5'
                }`}
              >
                {loadingPlan === pkg.name ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Redirecting...
                  </>
                ) : (
                  'Get Started'
                )}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-gray-500 mt-10 max-w-2xl mx-auto"
        >
          * Prices exclude ad spend (paid directly to Google/Meta). Custom packages available for enterprise clients.
        </motion.p>
      </div>
    </section>
  );
}