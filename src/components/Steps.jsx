
import { Search, Brain, Target, Download } from "lucide-react";

const iconMap = {
  "Search any market or industry": Search,
  "AI analyzes sentiment & patterns": Brain,
  "Top customer problems to solve": Target,
  "Download your Insight Report": Download,
};

const steps = [
  {
    title: "Search any market or industry",
    description:
      "Enter a topic, industry, or product. We scan real conversations across communities, forums, and review platforms.",
  },
  {
    title: "AI analyzes sentiment & patterns",
    description:
      "Our system identifies frequency, urgency, and emotional weight behind complaints, desires, and unmet needs.",
  },
  {
    title: "Top customer problems to solve",
    description:
      "See the most repeated, most urgent, and most solvable problems, with real references and demand signals.",
  },
  {
    title: "Download your Insight Report",
    description:
      "Get a professional PDF with competitor analysis, action plans, recommendations, and strategic positioning, ready to share.",
  },
];

export default function Steps() {
  return (
    <section id="how" className="bg-transparent py-16 sm:py-20">
      <div className="text-center mb-20">
        <p className="text-medium md:text-lg text-[#26F195] mb-3">
          How It Works
        </p>

        <h2 className="font-space-grotesk text-white text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
          From search to Insight Report in 4 steps
        </h2>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((step, index) => {
          const Icon = iconMap[step.title] || Search;

          return (
            <div
              key={step.title}
              className="group relative flex flex-col items-center text-center gap-5 rounded-2xl border border-transparent px-5 py-6 transition-all duration-300 hover:border-[#26f195] hover:scale-105"
            >
              {/* Number */}
              <span className="self-start text-5xl font-bold text-[#26f195]/20">
                {`0${index + 1}`}
              </span>

              {/* Icon */}
              <div className=" p-3 rounded-2xl bg-[#26f195]/10 transition-all duration-300 group-hover:bg-[#26f195]/20 group-hover:rotate-6">
                <Icon className="h-6 w-6 text-[#26f195]" />
              </div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-medium text-white leading-snug">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-white/60 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
