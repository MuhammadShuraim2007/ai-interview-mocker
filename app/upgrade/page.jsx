"use client"
import React, { useState } from 'react'
import Header from '../dashboard/_components/Header'
import { Button } from '@/components/ui/button'
import { Check, X, Sparkles, ShieldCheck, Zap, CreditCard, Lock, ArrowRight, Star } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useUser } from '@clerk/nextjs'
import { toast } from 'sonner'

const Upgrade = () => {
  const { user } = useUser()
  const isDeveloper = user?.primaryEmailAddress?.emailAddress === 'shuraimasifiqbal@gmail.com'

  const [billingPeriod, setBillingPeriod] = useState('monthly') // 'monthly' | 'yearly'
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
  const [cardNumber, setCardNumber] = useState('')
  const [cardExpiry, setCardExpiry] = useState('')
  const [cardCvc, setCardCvc] = useState('')
  const [cardName, setCardName] = useState('')
  const [paymentSuccess, setPaymentSuccess] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [currentPlan, setCurrentPlan] = useState('Free')

  const handleOpenCheckout = (planName) => {
    setSelectedPlan(planName)
    setIsCheckoutOpen(true)
  }

  const handleDevUnlock = (planName) => {
    setCurrentPlan(planName)
    toast.success(`Developer Mode: Activated ${planName} Plan successfully!`)
  }

  const handlePayment = (e) => {
    e.preventDefault()
    setProcessing(true)
    setTimeout(() => {
      setProcessing(false)
      setPaymentSuccess(true)
      setCurrentPlan(selectedPlan)
    }, 2000)
  }

  const closeCheckout = () => {
    setIsCheckoutOpen(false)
    setPaymentSuccess(false)
    setCardNumber('')
    setCardExpiry('')
    setCardCvc('')
    setCardName('')
  }

  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for getting started with interview preparation.',
      features: [
        '5 AI Mock Interviews total',
        'Standard text-based feedback',
        'General interview questions',
        'Basic progress dashboard',
      ],
      notIncluded: [
        'Unlimited interviews',
        'Custom jobs & tech stacks',
        'Detailed performance analytics',
        'Speech-to-text response recording',
        'Priority customer support',
      ],
      cta: 'Current Plan',
      popular: false,
    },
    {
      name: 'Pro',
      price: billingPeriod === 'monthly' ? '$9.99' : '$7.99',
      period: billingPeriod === 'monthly' ? '/mo' : '/mo, billed annually',
      description: 'Accelerate your preparation with unlimited AI interviews.',
      features: [
        'Unlimited AI Mock Interviews',
        'Detailed Gemini feedback & ratings',
        'Custom Job & Experience configurations',
        'Webcam & Speech analysis support',
        'Detailed progress tracking & metrics',
        'AI answer improvements & tips',
        'Priority customer support',
      ],
      notIncluded: [],
      cta: 'Upgrade to Pro',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '$29.99',
      period: '/mo',
      description: 'Collaborative hiring tools and customized questions.',
      features: [
        'Everything in Pro plan',
        'Custom interview template builder',
        'Candidate response sharing & reviews',
        'Team-wide analytics dashboard',
        'Dedicated account manager',
        '99.9% uptime SLA',
      ],
      notIncluded: [],
      cta: 'Upgrade to Enterprise',
      popular: false,
    }
  ]

  const featureComparison = [
    { name: 'Mock Interviews', free: '5 Total', pro: 'Unlimited', enterprise: 'Unlimited' },
    { name: 'Gemini AI Model', free: 'Gemini Flash Lite', pro: 'Gemini Flash/Pro Fallbacks', enterprise: 'Gemini Pro / Dedicated' },
    { name: 'Speech-to-Text Analysis', free: '❌', pro: '✅ (High Accuracy)', enterprise: '✅ (High Accuracy)' },
    { name: 'Webcam Feedback', free: '❌', pro: '✅', enterprise: '✅' },
    { name: 'Role Tailoring', free: 'Basic', pro: 'Advanced (Detailed Stack)', enterprise: 'Custom Templates' },
    { name: 'Team Invites', free: '❌', pro: '❌', enterprise: 'Unlimited' },
    { name: 'Support', free: 'Community', pro: 'Priority (24h)', enterprise: '24/7 Phone & Email' },
  ]

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col">
      <Header />
      
      <main className="flex-1 mx-5 md:mx-20 lg:mx-36 py-12">
        {/* Hero Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 border border-indigo-100">
            <Sparkles className="h-3.5 w-3.5" />
            Empower your career growth
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Upgrade your prep, <span className="text-indigo-600 bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">land the job</span>
          </h1>
          <p className="mt-4 text-slate-500 text-lg">
            Unlock advanced AI feedback, unlimited customized interview runs, and deep performance analysis.
          </p>

          {/* Monthly / Yearly Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-semibold transition-colors ${billingPeriod === 'monthly' ? 'text-indigo-600' : 'text-slate-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-14 h-8 bg-indigo-600 rounded-full transition-colors duration-300 focus:outline-none ring-2 ring-indigo-200 animate-none cursor-pointer"
            >
              <span
                className={`absolute top-1 left-1 bg-white w-6 h-6 rounded-full shadow-md transition-transform duration-300 ${
                  billingPeriod === 'yearly' ? 'transform translate-x-6' : ''
                }`}
              />
            </button>
            <span className={`text-sm font-semibold transition-colors flex items-center gap-1.5 ${billingPeriod === 'yearly' ? 'text-indigo-600' : 'text-slate-500'}`}>
              Yearly 
              <span className="bg-emerald-100 text-emerald-800 text-xxs font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {isDeveloper && (
          <div className="max-w-2xl mx-auto mb-8 bg-indigo-50 border border-indigo-200 text-indigo-800 rounded-2xl p-4 text-center text-sm font-semibold flex items-center justify-center gap-2 shadow-sm animate-pulse">
            🛠️ <strong>Developer Mode Active</strong>: You have free access to all tiers. Click any plan button to activate instantly!
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16">
          {plans.map((plan) => {
            const isPro = plan.popular
            const isCurrent = currentPlan === plan.name

            return (
              <div
                key={plan.name}
                className={`relative rounded-3xl p-8 border bg-white flex flex-col justify-between transition-all duration-300 ${
                  isPro
                    ? 'border-indigo-600 shadow-xl scale-105 md:-translate-y-2 ring-1 ring-indigo-500/20'
                    : 'border-slate-200 shadow-md hover:shadow-lg hover:border-slate-300'
                }`}
              >
                {isPro && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-1 shadow-sm">
                    <Star className="h-3 w-3 fill-white" /> Recommended
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                      <p className="text-slate-400 text-sm mt-1.5 min-h-[40px]">{plan.description}</p>
                    </div>
                  </div>

                  <div className="my-6 flex items-baseline">
                    <span className="text-4xl font-extrabold text-slate-900 tracking-tight">{plan.price}</span>
                    <span className="text-slate-500 ml-1.5 text-sm">{plan.period || '/mo'}</span>
                  </div>

                  <hr className="border-slate-100 my-6" />

                  {/* Feature Checklist */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-600">{feature}</span>
                      </li>
                    ))}
                    {plan.notIncluded && plan.notIncluded.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 opacity-50">
                        <X className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-400 line-through">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  onClick={() => {
                    if (isCurrent) return;
                    if (isDeveloper) {
                      handleDevUnlock(plan.name);
                    } else if (plan.price !== '$0') {
                      handleOpenCheckout(plan.name);
                    }
                  }}
                  disabled={isCurrent && !isDeveloper}
                  className={`w-full py-6 rounded-2xl text-base font-semibold transition-all cursor-pointer ${
                    isCurrent
                      ? 'bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-50 cursor-default font-bold'
                      : isPro
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/10 hover:scale-[1.02]'
                      : 'bg-slate-950 text-white hover:bg-slate-800 hover:scale-[1.02]'
                  }`}
                >
                  {isCurrent ? (
                    <span className="flex items-center justify-center gap-1.5">
                      <ShieldCheck className="h-5 w-5" /> Current Plan {isDeveloper && "(Dev)"}
                    </span>
                  ) : isDeveloper ? (
                    `Activate ${plan.name} (Dev)`
                  ) : (
                    plan.cta
                  )}
                </Button>
              </div>
            )
          })}
        </div>

        {/* Detailed Comparison Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8 mt-12 overflow-hidden">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Compare all plan features</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="pb-4 font-semibold text-slate-800 text-sm">Feature</th>
                  <th className="pb-4 font-semibold text-slate-800 text-sm">Free</th>
                  <th className="pb-4 font-semibold text-slate-800 text-sm">Pro</th>
                  <th className="pb-4 font-semibold text-slate-800 text-sm">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {featureComparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 text-sm font-medium text-slate-700">{row.name}</td>
                    <td className="py-4 text-sm text-slate-500">{row.free}</td>
                    <td className="py-4 text-sm text-slate-800 font-medium">{row.pro}</td>
                    <td className="py-4 text-sm text-slate-600">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Quick Section */}
        <div className="mt-16 text-center max-w-xl mx-auto">
          <p className="text-slate-500 text-sm">
            Have questions about billing, plans, or refunds? Contact our support at <a href="mailto:support@logoipsum.com" className="text-indigo-600 font-semibold hover:underline">support@logoipsum.com</a>
          </p>
        </div>
      </main>

      {/* Interactive Mock Payment Dialog */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="max-w-md p-8 rounded-3xl bg-white shadow-2xl border">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <CreditCard className="h-6 w-6 text-indigo-600" />
              Upgrade to {selectedPlan}
            </DialogTitle>
          </DialogHeader>

          {paymentSuccess ? (
            <div className="text-center py-8 space-y-4">
              <div className="h-16 w-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce">
                🎉
              </div>
              <h3 className="text-2xl font-extrabold text-slate-950">Payment Successful!</h3>
              <p className="text-sm text-slate-500">
                Thank you for upgrading! Your account has been upgraded to the <strong>{selectedPlan} Plan</strong>. You can now use all premium features immediately.
              </p>
              <div className="pt-4">
                <Button onClick={closeCheckout} className="bg-indigo-600 hover:bg-indigo-700 text-white w-full py-5 rounded-xl cursor-pointer">
                  Go Back to Upgrade Page
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePayment} className="space-y-4 mt-2">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex justify-between items-center text-sm">
                <div>
                  <span className="font-semibold text-slate-700">{selectedPlan} Plan</span>
                  <span className="text-slate-400 text-xs block">
                    {billingPeriod === 'yearly' ? 'Billed annually' : 'Billed monthly'}
                  </span>
                </div>
                <span className="text-lg font-bold text-slate-900">
                  {selectedPlan === 'Pro' ? (billingPeriod === 'monthly' ? '$9.99' : '$79.90') : '$29.99'}
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Cardholder Name</label>
                <input
                  type="text"
                  required
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="e.g. John Doe"
                  className="w-full bg-slate-50 hover:bg-slate-100/50 border border-slate-200 outline-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Card Number</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    maxLength={19}
                    value={cardNumber}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\s?/g, '').replace(/\D/g, '');
                      const matches = val.match(/\d{4,16}/g);
                      const match = (matches && matches[0]) || '';
                      const parts = [];
                      for (let i = 0, len = match.length; i < len; i += 4) {
                        parts.push(match.substring(i, i + 4));
                      }
                      if (parts.length > 0) {
                        setCardNumber(parts.join(' '));
                      } else {
                        setCardNumber(val);
                      }
                    }}
                    placeholder="4242 4242 4242 4242"
                    className="w-full bg-slate-50 hover:bg-slate-100/50 border border-slate-200 outline-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
                  />
                  <Lock className="absolute right-3.5 top-3.5 h-4 w-4 text-slate-400" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">Expiration Date</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, '');
                      if (val.length >= 2) {
                        val = val.substring(0, 2) + '/' + val.substring(2, 4);
                      }
                      setCardExpiry(val);
                    }}
                    className="w-full bg-slate-50 hover:bg-slate-100/50 border border-slate-200 outline-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-600">CVC</label>
                  <input
                    type="password"
                    required
                    maxLength={3}
                    placeholder="123"
                    value={cardCvc}
                    onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                    className="w-full bg-slate-50 hover:bg-slate-100/50 border border-slate-200 outline-none rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={closeCheckout}
                  disabled={processing}
                  className="flex-1 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={processing}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {processing ? 'Processing...' : (
                    <>
                      Pay & Upgrade <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Upgrade
