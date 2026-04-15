import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#020918]/80 backdrop-blur-md">
      <div className="layout-container flex items-center justify-between px-4 py-4 sm:px-6">
        {/* Logo */}
        <a href="#" className="hover:opacity-80">
          <img
            src="./src/assets/Images/logo.svg"
            className="w-44 sm:w-52 h-auto"
            alt="GlobalInsight.ai Logo"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-2 text-sm text-slate-400">
            {["HOW IT WORKS", "FEATURES", "PRICING", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s/g, "")}`}
                className="px-4 py-2 rounded-full border border-transparent transition hover:text-white hover:bg-[#26f195]/20 hover:border-[#26f195]/50"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Sign In */}
            <button className="hidden md:inline-flex items-center rounded-lg px-5 py-2 relative overflow-hidden group hover:bg-white/10">
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  Sign In
                </span>
                <span className="absolute left-0 top-full block transition-transform duration-300 group-hover:-translate-y-full">
                  Sign In
                </span>
              </span>
            </button>

            {/* Get Started */}
            <button className="inline-flex items-center rounded-lg bg-[#26f195] px-5 py-2 font-semibold text-slate-950 shadow-lg shadow-[#26f195]/20 relative overflow-hidden group">
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  Get Started
                </span>
                <span className="absolute left-0 top-full block transition-transform duration-300 group-hover:-translate-y-full">
                  Get Started
                </span>
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-slate-300 hover:text-white transition z-50"
        >
          {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Overlay */}
      <div
        onClick={() => setIsMenuOpen(false)}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[72px] z-50 transition-all duration-300 ${
          isMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="mx-4 rounded-2xl border border-white/10 bg-[#020918]/95 backdrop-blur-xl shadow-2xl overflow-hidden">
          {/* Links */}
          <div className="flex flex-col p-4 space-y-2">
            {["HOW IT WORKS", "FEATURES", "PRICING", "FAQ"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s/g, "")}`}
                onClick={() => setIsMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-white/70 hover:text-white hover:bg-[#26f195]/10 transition"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="border-t border-white/10" />

          {/* Mobile Actions with animation */}
          <div className="flex flex-col gap-3 p-4">
            {/* Sign In */}
            <button className="w-full rounded-lg border border-white/20 py-3 text-white relative overflow-hidden group hover:bg-white/10">
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  Sign In
                </span>
                <span className="absolute left-0 top-full block transition-transform duration-300 group-hover:-translate-y-full">
                  Sign In
                </span>
              </span>
            </button>

            {/* Get Started */}
            <button className="w-full rounded-lg bg-[#26f195] py-3 font-semibold text-slate-950 relative overflow-hidden group">
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  Get Started
                </span>
                <span className="absolute left-0 top-full block transition-transform duration-300 group-hover:-translate-y-full">
                  Get Started
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
