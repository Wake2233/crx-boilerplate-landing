import { PURCHASE_URL } from '../lib/constants'

export default function Footer() {
  return (
    <footer className="border-t border-[#1f2d42] py-10">
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-5">

        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shrink-0">
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <span className="text-slate-500 text-sm">Chrome Extension SaaS Boilerplate</span>
        </div>

        {/* Links */}
        <nav className="flex items-center gap-6 text-sm text-slate-600">
          <a href="#features"   className="hover:text-slate-400 transition-colors">Features</a>
          <a href="#quickstart" className="hover:text-slate-400 transition-colors">Quickstart</a>
          <a href="#pricing"    className="hover:text-slate-400 transition-colors">Pricing</a>
          <a href="#faq"        className="hover:text-slate-400 transition-colors">FAQ</a>
          <a
            href={PURCHASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Buy on Gumroad →
          </a>
        </nav>

      </div>
    </footer>
  )
}
