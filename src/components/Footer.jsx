export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 pt-10 pb-8 text-slate-400">
      <div className="layout-container flex flex-col gap-10 px-4 sm:px-6 lg:px-8 xl:flex-row xl:items-start xl:justify-between">
        <div className="max-w-sm space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#26f195]">GlobalInsight.ai</p>
          <p className="text-sm leading-7 text-slate-300">Discover market signals, customer complaints, and opportunity analysis anywhere you need it.</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3 xl:gap-16">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.26em] text-slate-200">Product</p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>How it works</li>
              <li>Reports</li>
              <li>Pricing</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.26em] text-slate-200">Company</p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>Sign in</li>
              <li>Get started</li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.26em] text-slate-200">Legal</p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>Privacy Policy</li>
              <li>Terms</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
        © 2026 GlobalInsight.ai. All rights reserved.
      </div>
    </footer>
  )
}
