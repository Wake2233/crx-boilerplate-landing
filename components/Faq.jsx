import { FAQ } from '../lib/data'

export default function Faq() {
  return (
    <section className="section border-t border-[#1f2d42]" id="faq">
      <div className="container-sm">

        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-indigo-400 text-sm font-medium uppercase tracking-wider mb-3">
            FAQ
          </p>
          <h2 className="text-3xl font-bold text-white">
            Frequently asked questions
          </h2>
        </div>

        {/* FAQ list */}
        <div className="rounded-2xl overflow-hidden border border-[#1f2d42]">
          {FAQ.map(({ q, a }, i) => (
            <div
              key={q}
              className="p-6 sm:p-8"
              style={{
                background:   '#0c1018',
                borderBottom: i < FAQ.length - 1 ? '1px solid #1f2d42' : undefined,
              }}
            >
              <h3 className="text-white font-semibold mb-3 leading-snug">{q}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
