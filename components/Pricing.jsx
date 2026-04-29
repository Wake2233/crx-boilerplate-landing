import { Check, Arrow }  from '../lib/icons'
import { PURCHASE_URL }  from '../lib/constants'
import { PRICING_ITEMS } from '../lib/data'

export default function Pricing() {
  return (
    <section className="section border-t border-[#1f2d42]" id="pricing">
      <div className="container-sm">

        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-indigo-400 text-sm font-medium uppercase tracking-wider mb-3">
            Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            One price. Everything included.
          </h2>
          <p className="text-slate-400">No subscriptions. No seat limits. No upsells.</p>
        </div>

        {/* Animated glowing border card */}
        <div className="card-glow-border">
          <div className="rounded-2xl p-8 sm:p-10" style={{ background: '#0c1018' }}>

            {/* Price row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
              <div>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-5xl font-bold text-white">$49.99</span>
                  <span className="text-slate-500 mb-1.5 text-base">one-time</span>
                </div>
                <p className="text-slate-400 text-sm">
                  One commercial product · Full source code
                </p>
              </div>
              <a
                href={PURCHASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary whitespace-nowrap"
              >
                Buy on Gumroad
                <Arrow className="w-4 h-4" />
              </a>
            </div>

            <hr className="divider mb-8" />

            {/* Feature checklist */}
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
              {PRICING_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-indigo-400" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-8 text-center text-slate-600 text-xs">
              Secure checkout via Gumroad · Instant download · License key by email
            </p>

          </div>
        </div>

      </div>
    </section>
  )
}
