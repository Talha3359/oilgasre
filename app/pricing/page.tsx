'use client';

import { useState } from 'react';
import Link from 'next/link';
import { pricingPlans } from '@/lib/mock-data';
import { Check, Zap, Loader2 } from 'lucide-react';

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [loading, setLoading] = useState<string | null>(null);

  const handleCheckout = async (planId: string, planName: string, planPrice: number) => {
    if (planPrice === 0) {
      // Free plan - redirect to signup
      window.location.href = '/signup';
      return;
    }

    try {
      setLoading(planId);

      // Create checkout session
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          planName,
          planPrice,
          isYearly,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      // Redirect to Stripe checkout
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL received');
      }
    } catch (error: any) {
      console.error('Checkout error:', error);
      alert(error.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Choose Your Plan
            </h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              Access premium energy intelligence tailored to your needs
            </p>
            
            {/* Billing Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className={`text-sm ${!isYearly ? 'font-semibold' : 'text-blue-100'}`}>
                Monthly
              </span>
              <button
                onClick={() => setIsYearly(!isYearly)}
                className="relative w-14 h-7 bg-white/20 rounded-full transition-colors"
              >
                <div
                  className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                    isYearly ? 'translate-x-7' : ''
                  }`}
                />
              </button>
              <span className={`text-sm ${isYearly ? 'font-semibold' : 'text-blue-100'}`}>
                Yearly <span className="text-xs">(Save 20%)</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => {
            const price = isYearly && plan.price > 0 ? Math.round(plan.price * 0.8) : plan.price;
            const isRecommended = plan.recommended;

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-xl shadow-lg overflow-hidden ${
                  isRecommended ? 'ring-2 ring-blue-600 relative' : ''
                }`}
              >
                {isRecommended && (
                  <div className="absolute top-0 right-0">
                    <div className="bg-blue-600 text-white px-4 py-1 text-xs font-semibold rounded-bl-lg flex items-center space-x-1">
                      <Zap className="w-3 h-3" />
                      <span>RECOMMENDED</span>
                    </div>
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  
                  <div className="mb-6">
                    <div className="flex items-baseline">
                      <span className="text-5xl font-bold text-gray-900">
                        ${price}
                      </span>
                      <span className="text-gray-600 ml-2">
                        /{isYearly ? 'year' : 'month'}
                      </span>
                    </div>
                    {isYearly && price > 0 && (
                      <p className="text-sm text-green-600 mt-1">
                        Save ${plan.price * 12 - price * 12}/year
                      </p>
                    )}
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleCheckout(plan.id, plan.name, price)}
                    disabled={loading === plan.id}
                    className={`block w-full py-3 px-6 rounded-lg font-semibold text-center transition-all ${
                      isRecommended
                        ? 'bg-gradient-to-r from-blue-600 to-green-500 text-white hover:shadow-lg'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {loading === plan.id ? (
                      <span className="flex items-center justify-center">
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                        Processing...
                      </span>
                    ) : (
                      plan.cta
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison Table */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Compare Plans
          </h2>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                      Feature
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      Free
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      Energy Pro
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">
                      Enterprise
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { feature: 'Daily News Articles', free: true, pro: true, enterprise: true },
                    { feature: 'Basic Market Data', free: true, pro: true, enterprise: true },
                    { feature: 'Premium Analysis', free: false, pro: true, enterprise: true },
                    { feature: 'Real-time Data', free: false, pro: true, enterprise: true },
                    { feature: 'API Access', free: false, pro: true, enterprise: true },
                    { feature: 'Custom Research', free: false, pro: false, enterprise: true },
                    { feature: 'Dedicated Support', free: false, pro: false, enterprise: true },
                    { feature: 'White-label Reports', free: false, pro: false, enterprise: true },
                  ].map((row, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 text-sm text-gray-900">{row.feature}</td>
                      <td className="px-6 py-4 text-center">
                        {row.free && <Check className="w-5 h-5 text-green-500 mx-auto" />}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.pro && <Check className="w-5 h-5 text-green-500 mx-auto" />}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.enterprise && <Check className="w-5 h-5 text-green-500 mx-auto" />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: 'Can I change plans later?',
                a: 'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.',
              },
              {
                q: 'Is there a free trial?',
                a: 'Yes, the Energy Pro plan comes with a 14-day free trial. No credit card required.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and wire transfers for Enterprise plans.',
              },
              {
                q: 'Can I cancel anytime?',
                a: "Yes, you can cancel your subscription at any time. You'll retain access until the end of your billing period.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-green-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Still Have Questions?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Contact our sales team for a personalized demo and custom pricing
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Sales
          </Link>
        </div>
      </section>
    </div>
  );
}
