import { PURCHASE_URL } from '../lib/constants'
import { Arrow }         from '../lib/icons'

export default function CtaBanner() {
  return (
    <section className="section-sm border-t border-[#1f2d42] mesh-bg">
      <div className="container-sm text-center">

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-5">
          Stop building infrastructure.{' '}
          <span className="text-gradient">Start building your product.</span>
        </h2>

        <p className="text-slate-400 mb-10 max-w-md mx-auto leading-relaxed">
          Every day spent on boilerplate is a day not shipping features.
          Get the foundation right once, and move on.
        </p>

        <a
          href={PURCHASE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary text-base px-8 py-4"
        >
          Get Chrome Extension SaaS Boilerplate — $49.99
          <Arrow className="w-5 h-5" />
        </a>

        <p className="mt-5 text-slate-600 text-sm">
          One-time payment · Instant access · Full source code
        </p>

      </div>
    </section>
  )
}
