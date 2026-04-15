import {
  TrendingUp,
  MessageSquare,
  Zap,
  Star,
  Calendar,
  BarChart3,
  Lightbulb,
  DollarSign,
  Link,
  Globe,
} from "lucide-react";

const iconMap = {
  "Ranked Insights with Financial Impact Estimates": TrendingUp,
  "Real Human Quotes with Source Links": MessageSquare,
  "Competitor Gap Analysis": Zap,
  "6-Dimension Opportunity Score": Star,
  "SWOT-Style Market Overview": BarChart3,
  "30/60/90 Day Action Roadmap": Calendar,
  "Ready-to-Use Marketing Headlines & Ad Copy": Lightbulb,
  "Business Impact Analysis": DollarSign,
  "YouTube & Source Reference Links": Link,
  "Global Drift Baseline Tracking": Globe,
};

const features = [
  {
    title: "Ranked Insights with Financial Impact Estimates",
    description:
      "See which customer frustrations carry the most revenue risk ranked by frequency and financial weight.",
  },
  {
    title: "Real Human Quotes with Source Links",
    description:
      "Every finding is backed by actual quotes from real conversations, with direct links to the original source.",
  },
  {
    title: "Competitor Gap Analysis",
    description:
      "Understand exactly where competitors are weak, what they're missing, and where you can win.",
  },
  {
    title: "6-Dimension Opportunity Score",
    description:
      "A multi-factor score that rates each pain point across urgency, frequency, market size, competition, solvability, and trend direction.",
  },
  {
    title: "SWOT-Style Market Overview",
    description:
      "A structured snapshot of the market landscape derived from real conversation data.",
  },
  {
    title: "30/60/90 Day Action Roadmap",
    description:
      "A phased plan showing what to do immediately, short term, and over the next quarter.",
  },
  {
    title: "Ready-to-Use Marketing Headlines & Ad Copy",
    description:
      "Tested messaging angles and headline ideas built directly from what your target customers are saying.",
  },
  {
    title: "Business Impact Analysis",
    description:
      "Understand the scale of each problem, how many customers are affected and estimated revenue at risk.",
  },
  {
    title: "YouTube & Source Reference Links",
    description:
      "Every insight includes curated references so you can dig deeper into the raw data behind each finding.",
  },
  {
    title: "Global Drift Baseline Tracking",
    description:
      "Re-search the same topic over time to see how complaints and opportunity signals are shifting.",
  },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="relative scroll-mt-20 bg-transparent py-16 sm:py-20">
      <div className="text-center mb-16 transition-all duration-1000 opacity-100 translate-y-0">
        <p className="text-medium md:text-lg text-[#26F195] max-w-3xl mx-auto mb-3 leading-relaxed">
          What You Actually Get
        </p>
        <h2 className="font-space-grotesk text-[#ffffff] text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
          Structured insight reports, delivered in minutes
        </h2>
        <p className="text-lg md:text-xl text-white/50 max-w-3xl mx-auto">
          Every search generates a comprehensive Insight Report with data-backed
          signals that would typically take weeks and significant investment to
          produce.
        </p>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
        {features.map((feature) => {
          const Icon = iconMap[feature.title] || TrendingUp;
          return (
            <article
              key={feature.title}
              className="group rounded-xl p-6 transition border border-transparent hover:border-[#26f195] hover:scale-105"
            >
              <div className="flex items-center md:items-start lg:items-start gap-6">
                <div class="shrink-0 p-3 rounded-2xl bg-[#26F195]/10 group-hover:bg-[#26F195]/20 transition-all duration-300 group-hover:scale-105 group-hover:rotate-12">
                  <Icon className="h-6 w-6 text-[#26F195]" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg md:text-xl font-medium text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-base md:text-base leading-relaxed text-white/50">
                    {feature.description}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
