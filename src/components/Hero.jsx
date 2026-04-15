import { ArrowRight, FileText } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pb-20 pt-10">
      <div className="layout-container grid items-center gap-12 lg:grid-cols-2">
        {/* Left Content */}
        <div className="max-w-2xl mx-auto lg:mx-0 space-y-6 text-center lg:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-snug">
            Understand what customers are really complaining about
            <br />
            <span className="bg-linear-to-r from-[#26f195] to-[#1935a8] bg-clip-text text-transparent">
              From A Single Prompt
            </span>
          </h1>

          <p className="text-base sm:text-lg text-white">
            Identify pain points, recurring complaints, and opportunity signals
            in any market, delivered as a structured PDF you can review, save,
            and share.
          </p>

          <p className="text-sm sm:text-base text-white/60">
            Built for founders, product teams, and content creators who want to
            quickly understand what customers are saying about a market.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#26f195] px-5 py-3 text-sm sm:text-base font-semibold text-slate-950 shadow-lg shadow-[#26f195]/20 transition hover:bg-[#73ffc0] hover:scale-105 relative overflow-hidden group">
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  Get Your Insight Report
                </span>
                <span className="absolute left-0 top-full block transition-transform duration-300 group-hover:-translate-y-full">
                  Get Your Insight Report
                </span>
              </span>
              <ArrowRight className="h-4 w-4 transition-all duration-500 group-hover:rotate-320 group-hover:translate-x-1" />
            </button>

            <button className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/40 px-5 py-3 text-sm sm:text-base font-semibold text-white transition hover:bg-white/10 hover:scale-105 relative overflow-hidden group">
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

          {/* Features */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start pt-2">
            <div className="flex items-center justify-center lg:justify-start gap-2 text-sm text-white/60">
              <span className="text-[#26f195]">✓</span>
              PDF Export Included
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-2 text-sm text-white/60">
              <span className="text-[#26f195]">✓</span>
              Insight Report Ready in Minutes
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex justify-center lg:justify-end">
          <img
            className="w-full max-w-87.5 sm:max-w-115 md:max-w-130 lg:max-w-180 h-auto object-contain animate-float"
            src="./src/assets/Images/PDF_File_IMG.webp"
            alt="Hero Image"
          />
        </div>
      </div>
    </section>
  );
}
