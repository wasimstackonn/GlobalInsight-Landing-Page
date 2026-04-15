import { ChevronDown } from "lucide-react";

export default function Faq() {
  const faqData = [
    {
      question: "What do I actually get?",
      answer:
        "You receive a fully structured Insight Report as a downloadable PDF. It includes ranked pain points with financial impact estimates, real human quotes with source links, competitor gap analysis, a 6-dimension opportunity score, a SWOT-style market overview, a 30/60/90 day action roadmap, ready-to-use marketing headlines and ad copy, business impact analysis, YouTube and source reference links, and Global Drift baseline tracking.",
    },
    {
      question: "How long does a report take?",
      answer:
        "Most Insight Reports are generated and ready to view within a few minutes of submitting your search.",
    },
    {
      question: "Where does the data come from?",
      answer:
        "GlobalInsight analyzes patterns across large sets of publicly available conversation data including forums, reviews, and discussion platforms.",
    },
    {
      question: "Do I need a subscription?",
      answer:
        "No. We offer one-time report packs with no subscription required.",
    },
    {
      question: "Can I export and share reports?",
      answer:
        "Yes. Every Insight Report is delivered as a fully formatted PDF you can download and share.",
    },
    {
      question: "What if a search doesn't return results?",
      answer: "If no valid result is generated, no report is consumed.",
    },
  ];

  return (
    <section
      id="faq"
      className="bg-transparent py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Heading */}
      <div className="text-center mb-12 sm:mb-16 max-w-2xl mx-auto">
        <p className="text-[#26F195] text-sm sm:text-base mb-2">FAQ</p>

        <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold">
          Common Questions
        </h2>
      </div>

      {/* FAQ List */}
      <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
        {faqData.map((item) => (
          <details
            key={item.question}
            className="group rounded-2xl bg-[#000e34]/80 backdrop-blur-md px-5 py-4 sm:px-6 sm:py-5 border border-white/10 hover:border-[#26F195]/50 transition-all duration-300"
          >
            {/* Question */}
            <summary className="flex cursor-pointer items-center justify-between gap-4 text-left text-base sm:text-lg font-medium text-white">
              {item.question}

              <ChevronDown className="h-5 w-5 text-white/70 transition-transform duration-300 group-open:rotate-180" />
            </summary>

            {/* Answer */}
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-white/60 leading-relaxed">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
