import { ArrowRight } from "lucide-react";

export default function BottomCTA() {
  return (
    <section className="bg-transparent py-16 sm:py-20">
      <div className="relative mx-auto rounded-3xl border border-white/10 bg-[#061025] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 shadow-2xl shadow-[#1935A8]/10 overflow-hidden">
        {/* Background Glow (separate layer) */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(38,241,149,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(25,53,168,0.18),transparent_30%)]" />

        {/* Content */}
        <div className="relative z-10 text-center">
          {/* Heading */}
          <h2 className="text-white text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
            Ready to uncover your market's biggest opportunities?
          </h2>

          {/* Subtext */}
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto mb-10">
            Get your first Insight Report for $19.99. No subscription required.
          </p>

          {/* Button (animation unchanged) */}
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#26f195] px-6 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-[#26f195]/20 transition hover:bg-[#73ffc0] hover:scale-105 relative overflow-hidden group">
            <span className="relative block overflow-hidden">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                Get Started
              </span>
              <span className="absolute left-0 top-full block transition-transform duration-300 group-hover:-translate-y-full">
                Get Started
              </span>
            </span>
            <ArrowRight className="font-bold h-4 w-4 transition-all duration-500 group-hover:rotate-320 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
