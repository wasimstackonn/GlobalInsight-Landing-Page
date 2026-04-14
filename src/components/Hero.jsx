
import { ArrowRight, FileText } from 'lucide-react';


export default function Hero() {
  return (
    <section className="relative pt-20">
      <div className="grid gap-12 lg:grid-cols-[6fr_4fr] lg:items-center">
        {/* Left Content */}
        <div className="max-w-2xl space-y-7">
          <div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-normal text-white leading-snug">
              Understand what customers
              are really complaining about
              <br />
              <span className="bg-linear-to-r from-[#26f195] to-[#1935a8] bg-clip-text text-transparent">From A Single Prompt</span>
            </h1>
          </div>
          <p className="text-lg leading-8 text-white mb-3">
            Identify pain points, recurring complaints, and opportunity signals in any market, delivered as a structured PDF you can review, save, and share.
          </p>
          <p className="text-base leading-7 text-white/60">
            Built for founders, product teams, and content creators who want to quickly understand what customers are saying about a market.
          </p>
          <div className="flex flex-col gap-4 pt-4 sm:flex-row">
            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#26f195] px-4 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-[#26f195]/20 transition hover:bg-[#73ffc0] hover:scale-103 relative overflow-hidden group">
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  Get Your Insight Report
                </span>
                <span className="absolute left-0 top-full block transition-transform duration-300 group-hover:-translate-y-full">
                  Get Your Insight Report
                </span>
              </span>
              <ArrowRight className="font-bold h-4 w-4" />
            </button>
            <button className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-transparent px-4 py-3 text-base font-semibold text-slate-200 transition hover:bg-white/10 hover:scale-103 relative overflow-hidden group">
            <FileText className="h-4 w-4" />
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  See Sample Report
                </span>
                <span className="absolute left-0 top-full block transition-transform duration-300 group-hover:-translate-y-full">
                  See Sample Report
                </span>
              </span>
            </button>
          </div>
          <div className="flex items-center gap-6 pt-2">
            <div className="flex items-center gap-2 text-sm text-white/60">
              <span className="text-[#26f195]">✓</span>
              PDF Export Included
            </div>
            <div className="flex items-center gap-2 text-sm text-white/60">
              <span className="text-[#26f195]">✓</span>
              Insight Report Ready in Minutes
            </div>
          </div>
        </div>

        {/* Right Showcase */}
        <div className="relative hidden h-full min-h-96 lg:flex lg:items-center lg:justify-center">     
          <div className="w-full max-w-1360 rounded-2xl bg-[#26F195]/10 p-4 border border-[#26F195]/20 animate-float">
            <img className="w-full h-auto" src="./src/assets/Images/PDF_File_IMG.webp" alt="Hero Image" />
          </div>
        </div>
      </div>
    </section>
  )
}
