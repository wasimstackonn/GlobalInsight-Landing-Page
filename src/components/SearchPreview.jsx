import { Search } from 'lucide-react'

export default function SearchPreview() {
  return (
    <section className="rounded-4xl border border-white/10 bg-slate-950/80 p-6 shadow-accent sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#26f195]">See it in action</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">One search. Clear market insight.</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">Type any industry, product, or market and get ranked customer complaints, competitor gaps, and a preview of your Insight Report.</p>
        </div>

        <div className="space-y-6 rounded-4xl border border-white/10 bg-slate-900/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.24)]">
          <div className="rounded-3xl bg-slate-950/90 p-5">
            <label className="block text-sm font-semibold text-slate-100">Try “Cyber secu”</label>
            <div className="mt-4 flex items-center gap-2 rounded-3xl border border-white/10 bg-slate-800/80 p-4">
              <Search size={20} className="text-[#26f195] flex-shrink-0" />
              <input
                className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                placeholder="Type a market, product, or industry"
                defaultValue="Cyber secu"
              />
              <button className="rounded-full bg-[#26f195] px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-[#1fd37b]">
                Analyze
              </button>
            </div>
          </div>

          <div className="rounded-4xl border border-white/10 bg-[#1935a8]/10 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#26f195]">Popular searches</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-300">
              {['Dental clinic', 'Cyber security', 'Coffee shop', 'Supermarket', 'Web development', 'Gym'].map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
