export default function Footer() {
  return (
    <footer className="mt-10 border-t border-white/10 bg-transparent py-12 sm:py-16">
      {/* Top */}
      <div className="layout-container flex flex-col gap-12 px-4 sm:px-6 lg:px-8 lg:flex-row lg:justify-between">
        {/* Left */}
        <div className="max-w-sm space-y-4 text-center lg:text-left mx-auto lg:mx-0">
          <img
            src="./src/assets/Images/logo.svg"
            className="w-40 sm:w-48 h-auto mx-auto lg:mx-0"
            alt="GlobalInsight.ai Logo"
          />

          <p className="text-sm sm:text-base leading-6 text-white/60">
            Discover real customer pain points in moments with AI-powered
            analysis. Get frequency-based validation, sentiment analysis, and
            actionable insights from real conversations.
          </p>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16 text-center sm:text-left">
          {/* Product */}
          <div>
            <p className="mb-4 text-sm sm:text-base font-semibold text-white">
              Product
            </p>
            <ul className="space-y-3 text-sm text-white/60 [&>li]:cursor-pointer [&>li]:hover:text-white [&>li]:transition">
              <li>How it works</li>
              <li>Reports</li>
              <li>Pricing</li>
              <li>FAQ</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="mb-4 text-sm sm:text-base font-semibold text-white">
              Company
            </p>
            <ul className="space-y-3 text-sm text-white/60 [&>li]:cursor-pointer [&>li]:hover:text-white [&>li]:transition">
              <li>Sign in</li>
              <li>Get started</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="mb-4 text-sm sm:text-base font-semibold text-white">
              Legal
            </p>
            <ul className="space-y-3 text-sm text-white/60 [&>li]:cursor-pointer [&>li]:hover:text-white [&>li]:transition">
              <li>Privacy Policy</li>
              <li>Terms</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="layout-container mt-12 border-t border-white/10 pt-6 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs sm:text-sm text-white/50 leading-relaxed max-w-3xl mx-auto">
          <b>GlobalInsight.ai</b> provides research, market signals, and
          aggregated consumer sentiment for informational purposes only. Nothing
          on this site should be interpreted as financial, legal, or medical
          advice.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-2 text-white/60 text-xs sm:text-sm">
          <img
            src="./src/assets/Images/logo_icon.svg"
            className="w-8 sm:w-10 h-auto"
            alt="logo icon"
          />
          <span>
            &copy; {new Date().getFullYear()} GlobalInsight.ai. All rights
            reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
