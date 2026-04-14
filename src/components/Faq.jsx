import SectionHeading from './SectionHeading'
import faqData from '../data/faq'

export default function Faq() {
  return (
    <section id="faq" className="rounded-4xl border border-white/10 bg-slate-950/80 p-6 shadow-accent sm:p-10">
      <SectionHeading
        eyebrow="FAQ"
        title="Common questions"
        description="A quick reference for how Insight Reports work, where the data comes from, and what makes GlobalInsight different."
      />

      <div className="mt-10 space-y-4">
        {faqData.map((item) => (
          <details key={item.question} className="group rounded-3xl border border-white/10 bg-slate-900/80 p-6 transition hover:border-[#26f195]/30">
            <summary className="flex cursor-pointer items-center justify-between gap-3 text-left text-base font-semibold text-white">
              {item.question}
              <span className="text-[#26f195] transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-4 text-sm leading-7 text-slate-300">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
