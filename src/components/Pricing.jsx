export default function Pricing() {
  const pricingPlans = [
    {
      name: "Market Brief",
      reports: "1",
      price: "$19.99",
    },
    {
      name: "Research Pack",
      reports: "3",
      price: "$49.99",
      save: "Save 17%",
    },
    {
      name: "Analysis Pack",
      reports: "5",
      price: "$74.99",
      save: "Save 25%",
      featured: true,
    },
    {
      name: "Intelligence Pack",
      reports: "10",
      price: "$129.99",
      save: "Save 35%",
    },
  ];

  return (
    <section
      id="pricing"
      className="bg-transparent py-12 sm:py-16 lg:py-20"
    >
      {/* Heading */}
      <div className="text-center mb-14 sm:mb-16 lg:mb-20 max-w-3xl mx-auto">
        <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
          Professional research, accessible pricing
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-white/50">
          Insight Reports that would cost thousands from consultants — with
          straightforward, one-time pricing. No subscriptions. No hidden fees.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {pricingPlans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col items-center text-center rounded-3xl border p-6 sm:p-8 transition-all duration-300 hover:scale-105
            ${
              plan.featured
                ? "border-[#26f195] shadow-[0_0_50px_rgba(38,241,149,0.25)] bg-[#26f195]/5"
                : "border-white/10 bg-slate-900/40"
            }`}
          >
            {/* Badge */}
            {plan.featured && (
              <div className="absolute -top-4 px-4 py-1 text-xs font-semibold rounded-full bg-[#26f195] text-black">
                MOST POPULAR
              </div>
            )}

            {/* Title */}
            <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-white mb-6">
              {plan.name}
            </h3>

            {/* Reports */}
            <div className="w-full rounded-2xl border border-white/10 bg-[#1935a8]/10 py-5 sm:py-6 mb-8 shadow-[0_5px_15px_rgba(38,241,149,0.08)]">
              <p className="text-2xl sm:text-3xl font-bold text-[#26f195]">
                {plan.reports}
              </p>
              <p className="text-xs sm:text-sm tracking-[0.25em] text-[#26f195]/70 mt-2">
                INSIGHT REPORTS
              </p>
            </div>

            {/* Price */}
            <p className="text-3xl sm:text-4xl font-bold text-white mb-2">
              {plan.price}
            </p>

            {/* Save */}
            {plan.save && (
              <p className="text-xs sm:text-sm text-[#26f195] bg-[#26f195]/10 px-3 py-1 rounded-full mb-20">
                {plan.save}
              </p>
            )}

            {/* Button */}
            <button
              className={`mt-auto w-full rounded-lg py-3 text-sm sm:text-base font-medium transition
              ${
                plan.featured
                  ? "bg-[#26f195] text-black shadow-[0_10px_30px_rgba(38,241,149,0.3)] hover:bg-[#1fd37b]"
                  : "bg-white/5 text-[#26f195] border border-white/10 hover:bg-white/10"
              }`}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
