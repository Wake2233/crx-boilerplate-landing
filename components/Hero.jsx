import { PURCHASE_URL, STACK } from '../lib/constants'
import { Check, Arrow }        from '../lib/icons'
import PopupMockup              from './PopupMockup'

const TRUST = [
  'One-time payment',
  'Full source code',
  'No proxy server',
  'MV3 compliant',
]

const STATS = [
  { value: '~25 hrs', label: 'saved on day one'    },
  { value: '3',       label: 'unique hooks'         },
  { value: '0',       label: 'proxy servers needed' },
  { value: '100%',    label: 'full source code'     },
]

export default function Hero() {
  return (
    <section className="mesh-bg pt-16 pb-20">
      <div className="container">

        {/* ── Two-column layout ────────────────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left — headline + CTAs */}
          <div className="text-center lg:text-left">

            <div className="badge mb-6 lg:inline-flex mx-auto lg:mx-0">
              <span className="badge-dot" />
              MV3 · React 19 · Vite 6 · Gumroad
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-white leading-[1.1] tracking-tight mb-5">
              Launch your paid Chrome Extension{' '}
              <span className="text-gradient">in days, not weeks</span>
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              A production-ready MV3 boilerplate with Gumroad license validation,
              React&nbsp;19, Tailwind&nbsp;v4, and three utility hooks you won&apos;t find
              anywhere else. Pull. Change two constants. Ship.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-10">
              <a
                href={PURCHASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Get instant access — $49.99
                <Arrow className="w-4 h-4" />
              </a>
              <a href="#features" className="btn-secondary">
                See what&apos;s inside
              </a>
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 justify-center lg:justify-start">
              {TRUST.map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  {t}
                </span>
              ))}
            </div>

          </div>

          {/* Right — popup mockup */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-8 rounded-3xl bg-indigo-600/10 blur-3xl pointer-events-none" />
              <PopupMockup />
            </div>
          </div>

        </div>

        {/* ── Stats row ────────────────────────────────────────────────────── */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATS.map(({ value, label }) => (
            <div key={label} className="stat-card text-center">
              <p className="text-2xl font-bold text-gradient-subtle">{value}</p>
              <p className="text-sm text-slate-500 mt-1">{label}</p>
            </div>
          ))}
        </div>

        {/* ── Stack pills ───────────────────────────────────────────────────── */}
        <div className="mt-8 flex flex-wrap gap-2 justify-center">
          {STACK.map((s) => (
            <span
              key={s}
              className="px-3 py-1 rounded-full text-xs font-medium text-slate-400 border border-[#1f2d42]"
              style={{ background: '#111827' }}
            >
              {s}
            </span>
          ))}
        </div>

      </div>
    </section>
  )
}
