import SectionHeading from './SectionHeading'
import pricingPlans from '../data/pricing'

export default function Pricing() {
  return (
    <section id="pricing" className="rounded-4xl border border-white/10 bg-slate-950/80 p-6 shadow-accent sm:p-10">
      <SectionHeading
        eyebrow="Professional research, accessible pricing"
        title="Insight Reports that should cost thousands from consultants — without the long timeline, no hidden fees."
        description="Insight Reports that should cost thousands from consultants — without the long timeline, no hidden fees."
      />

      <div className="mt-10 grid gap-6 xl:grid-cols-4">
        {pricingPlans.map((plan) => (
          <div key={plan.name} className={`rounded-4xl border p-6 shadow-[0_24px_70px_rgba(0,0,0,0.2)] ${plan.featured ? 'border-[#26f195]/30 bg-[#26f195]/10' : 'border-white/10 bg-slate-900/80'}`}>
            <p className="text-sm uppercase tracking-[0.28em] text-[#26f195]">{plan.name}</p>
            <p className="mt-4 text-4xl font-semibold text-white">{plan.price}</p>
            <p className="mt-2 text-sm text-slate-400">{plan.subtitle}</p>
            <div className="mt-6 space-y-4">
              {plan.features.map((feature) => (
                <p key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                  <span className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-2xl bg-[#26f195]/10 text-[#26f195]">✓</span>
                  {feature}
                </p>
              ))}
            </div>
            <button className={`mt-8 w-full rounded-full px-5 py-3 text-sm font-semibold transition ${plan.featured ? 'bg-[#26f195] text-slate-950 hover:bg-[#1fd37b]' : 'border border-white/10 bg-white/5 text-white hover:bg-white/10'}`}>
              {plan.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
