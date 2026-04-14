import SectionHeading from './SectionHeading'
import { Search, Brain, Target, Download } from 'lucide-react'

const iconMap = {
  'Search any market': Search,
  'AI analyzes sentiment & priorities': Brain,
  'Top customer problems to solve': Target,
  'Download your Insight Report': Download,
}

const steps = [
  { title: 'Search any market', description: 'Enter a market, category, or product and scan complaint themes, reviews, and demand signals.' },
  { title: 'AI analyzes sentiment & priorities', description: 'Our engine identifies recurring signals, customer impact, and unmet needs.' },
  { title: 'Top customer problems to solve', description: 'See the most urgent, proven, and revenue-backed issues with clear next steps.' },
  { title: 'Download your Insight Report', description: 'Get a polished PDF report with summary, recommendations, and positioning copy.' },
]

export default function Steps() {
  return (
    <section id="how" className="rounded-4xl border border-white/10 bg-slate-950/80 p-6 shadow-accent sm:p-10">
      <SectionHeading
        eyebrow="How it works"
        title="From search to Insight Report in 4 steps"
        description="A streamlined workflow so you can move from market discovery to actionable recommendations without the usual research overhead."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = iconMap[step.title] || Search
          return (
          <div key={step.title} className="rounded-4xl border border-white/10 bg-slate-900/80 p-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-3xl bg-[#26f195]/10 text-[#26f195]">
              <Icon size={24} />
            </div>
            <h3 className="text-xl font-semibold text-white">{step.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
          </div>
        )})}
      </div>
    </section>
  )
}
