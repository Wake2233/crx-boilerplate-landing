import { PURCHASE_URL } from '../lib/constants'

export default function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 border-b border-[#1f2d42]/60 backdrop-blur-xl"
      style={{ background: 'rgba(7,9,15,0.88)' }}
    >
      <div className="container flex h-14 items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <span className="font-semibold text-white text-sm tracking-tight">CRX Boilerplate</span>
        </div>

        {/* Nav links — hidden on mobile */}
        <div className="hidden sm:flex items-center gap-6 text-sm text-slate-400">
          <a href="#features"   className="hover:text-white transition-colors">Features</a>
          <a href="#quickstart" className="hover:text-white transition-colors">Quickstart</a>
          <a href="#pricing"    className="hover:text-white transition-colors">Pricing</a>
          <a href="#faq"        className="hover:text-white transition-colors">FAQ</a>
        </div>

        {/* CTA */}
        <a
          href={PURCHASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary py-2 px-4 text-sm"
        >
          Buy — $49.99
        </a>

      </div>
    </nav>
  )
}
