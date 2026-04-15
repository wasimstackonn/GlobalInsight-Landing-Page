import { ArrowRight, Search } from "lucide-react";
import { useEffect, useState } from "react";

export default function SearchPreview() {
  const suggestions = [
    "Best dental clinics in Lahore",
    "Top SaaS tools for startups",
    "Local restaurants with bad reviews",
    "Gym services customer complaints",
    "E-commerce delivery issues Pakistan",
    "Real estate agent feedback trends",
  ];

  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isUserTyping, setIsUserTyping] = useState(false);

  useEffect(() => {
    if (isUserTyping) return;

    const current = suggestions[index];
    const speed = isDeleting ? 15 : 25;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(current.substring(0, text.length + 1));

        if (text === current) {
          setTimeout(() => setIsDeleting(true), 800);
        }
      } else {
        setText(current.substring(0, text.length - 1));

        if (text === "") {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % suggestions.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, index, isUserTyping]);

  return (
    <section className="relative bg-transparent py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      {/* Gradient Borders */}
      <div className="pointer-events-none absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#26f195]/80 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#26f195]/80 to-transparent" />

      <div className="mx-auto max-w-4xl text-center">
        {/* Heading */}
        <div className="mb-12 sm:mb-16">
          <p className="text-[#26F195] text-sm sm:text-base mb-2">
            See It In Action
          </p>

          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            One search. Clear market insight.
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-white/50 max-w-2xl mx-auto">
            Type any industry, product, or market — see ranked customer
            complaints, competitor gaps, and a preview of your Insight Report.
          </p>
        </div>

        {/* Input + Button */}
        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          {/* Input */}
          <div className="flex w-full max-w-xl items-center gap-3 rounded-xl border border-[#26f195] bg-slate-900/90 px-4 py-3 sm:px-5 shadow-lg shadow-black/20">
            <Search size={20} className="text-[#26f195] shrink-0" />

            <input
              value={text}
              onFocus={() => {
                setIsUserTyping(true);
                setText("");
              }}
              onChange={(e) => {
                setIsUserTyping(true);
                setText(e.target.value);
              }}
              onBlur={() => {
                if (text.trim() === "") {
                  setIsUserTyping(false);
                }
              }}
              className={`w-full bg-transparent text-sm sm:text-base md:text-lg focus:outline-none ${
                isUserTyping ? "text-white" : "text-white/50"
              }`}
              placeholder=""
            />
          </div>

          {/* Button */}
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#26f195] hover:bg-[#73ffc0] px-6 py-3 sm:py-4 text-sm sm:text-base font-semibold text-slate-950 transition hover:scale-105">
            Analyze
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
