import { Check, Star } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'Free/Anonymous',
      price: '$0',
      description: 'Get brutal resume feedback instantly.',
      features: [
        '1 PDF resume upload per session',
        'Savage Roast Mode access 🔥',
        'Basic ATS compatibility check',
        '10 overall section evaluations',
        'Local history browser storage',
      ],
      cta: 'Start Free Scan',
      popular: false,
      border: 'border-white/10 bg-slate-900/40',
    },
    {
      name: 'Unlimited Pro',
      price: '$12',
      period: '/month',
      description: 'Perfect for aggressive job seekers.',
      features: [
        'Unlimited PDF uploads',
        'Both Savage Roast & Professional Mode',
        'Full Google XYZ Bullet Improver',
        'Missing Keyword cloud generator',
        'Job Description custom matching',
        'Cover Letter Auto-Generator',
        'Priority API speed upgrades',
      ],
      cta: 'Upgrade to Pro',
      popular: true,
      border: 'border-indigo-500/30 bg-indigo-950/20 shadow-lg shadow-indigo-900/10',
    },
    {
      name: 'Executive Elite',
      price: '$29',
      period: '/month',
      description: 'Tailored for senior staff/directors.',
      features: [
        'Everything in Unlimited Pro',
        'LinkedIn Profile deep review',
        '1-on-1 mock interview questions',
        'AI resume rewrite downloads',
        'Executive role targeted metrics',
        'Human expert reviewer fallback',
      ],
      cta: 'Get Elite Access',
      popular: false,
      border: 'border-white/10 bg-slate-900/40',
    },
  ];

  return (
    <section className="bg-[#050508] py-20 sm:py-28 border-t border-white/10" id="pricing">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
            Premium Pricing
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Free forever for anonymous roasts. Upgrade when you are ready to dominate your interviews.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl border p-8 flex flex-col justify-between backdrop-blur-md hover:border-white/20 transition-all ${plan.border}`}
            >
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-1 text-xs font-black text-white uppercase tracking-wider shadow">
                  <Star className="h-3 w-3 fill-current animate-pulse" />
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-slate-400 min-h-[40px]">{plan.description}</p>
                <div className="mt-6 flex items-baseline text-white">
                  <span className="text-5xl font-black tracking-tight">{plan.price}</span>
                  {plan.period && <span className="ml-1 text-sm text-slate-400">{plan.period}</span>}
                </div>

                <ul className="mt-8 space-y-4 border-t border-white/10 pt-6">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-400 mt-0.5">
                        <Check className="h-3 w-3" />
                      </div>
                      <span className="ml-3 text-sm text-slate-300 leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button
                  className={`w-full py-3.5 px-6 text-xs font-bold rounded-full transition-all duration-300 ${
                    plan.popular
                      ? 'bg-white text-black hover:bg-slate-200 shadow-lg shadow-white/5'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
