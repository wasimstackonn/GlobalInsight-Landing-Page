import { Menu, X, LogIn, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-transparent backdrop-blur-md">
      <div className="layout-container flex items-center justify-between gap-6 px-4 py-4 sm:px-6">
        {/* Logo */}
        <div className="flex items-center justify-center">
          <a href="#" className="hover:opacity-80">
            <img
              src="./src/assets/Images/logo.svg"
              className="w-56 h-auto"
              alt="GlobalInsight.ai Logo"
            />
          </a>
        </div>

        {/* Desktop nav + actions */}
        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex items-center gap-2 text-sm text-slate-400">
            <a
              href="#how"
              className="transition px-4 py-2 hover:text-white hover:bg-[#26f195]/10 rounded-full border border-transparent hover:border-[#26f195]/50"
            >
              HOW IT WORKS
            </a>
            <a
              href="#features"
              className="transition px-4 py-2 hover:text-white hover:bg-[#26f195]/10 rounded-full border border-transparent hover:border-[#26f195]/50"
            >
              FEATURES
            </a>
            <a
              href="#pricing"
              className="transition px-4 py-2 hover:text-white hover:bg-[#26f195]/10 rounded-full border border-transparent hover:border-[#26f195]/50"
            >
              PRICING
            </a>
            <a
              href="#faq"
              className="transition px-4 py-2 hover:text-white hover:bg-[#26f195]/10 rounded-full border border-transparent hover:border-[#26f195]/50"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden md:inline-flex items-center rounded-lg px-5 py-2 text-base relative overflow-hidden group hover:bg-white/10">
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                  Sign In
                </span>
                <span className="absolute left-0 top-full block transition-transform duration-300 group-hover:-translate-y-full">
                  Sign In
                </span>
              </span>
            </button>
            <button className="rounded-lg bg-[#26f195] px-5 py-2 text-base font-semibold text-slate-950 shadow-lg shadow-[#26f195]/20 transition hover:bg-[#73ffc0] inline-flex items-center relative overflow-hidden group">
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

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-slate-300 hover:text-white transition"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="lg:hidden border-t border-white/10 bg-slate-950/80 backdrop-blur-md">
          <div className="layout-container px-4 py-4 space-y-2">
            <a
              href="#how"
              className="block px-4 py-2 text-slate-300 hover:text-white hover:bg-[#26f195]/10 rounded-lg transition"
            >
              HOW IT WORKS
            </a>
            <a
              href="#features"
              className="block px-4 py-2 text-slate-300 hover:text-white hover:bg-[#26f195]/10 rounded-lg transition"
            >
              FEATURES
            </a>
            <a
              href="#pricing"
              className="block px-4 py-2 text-slate-300 hover:text-white hover:bg-[#26f195]/10 rounded-lg transition"
            >
              PRICING
            </a>
            <a
              href="#faq"
              className="block px-4 py-2 text-slate-300 hover:text-white hover:bg-[#26f195]/10 rounded-lg transition"
            >
              FAQ
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
