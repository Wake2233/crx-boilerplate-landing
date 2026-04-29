import { Check }      from '../lib/icons'
import { COMPARISON } from '../lib/data'

export default function Problem() {
  return (
    <section className="section border-t border-[#1f2d42]">
      <div className="container-md">

        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-indigo-400 text-sm font-medium uppercase tracking-wider mb-3">
            The problem
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            40+ hours of setup before you write<br className="hidden sm:block" />
            a single product feature
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto leading-relaxed">
            A paid Chrome Extension needs MV3 architecture, a billing layer,
            CORS-safe API calls, icon generation, and more — all before you can
            build anything users actually care about.
          </p>
        </div>

        {/* Comparison table */}
        <div className="rounded-2xl overflow-hidden border border-[#1f2d42]" style={{ background: '#0c1018' }}>
          <table className="comparison-table">
            <thead>
              <tr className="border-b border-[#1f2d42]">
                <th className="py-3 px-6 text-left">Task</th>
                <th className="py-3 px-6 text-center text-red-400">From scratch</th>
                <th className="py-3 px-6 text-center text-emerald-400">With boilerplate</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(({ task, hrs }) => (
                <tr key={task}>
                  <td className="px-6 py-4 text-slate-300">{task}</td>
                  <td className="px-6 py-4 text-center text-red-400 font-medium">{hrs}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                      <Check className="w-3.5 h-3.5" />
                      Done
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-center text-slate-500 text-sm">
          That&apos;s up to{' '}
          <strong className="text-white">27+ hours</strong>{' '}
          back on day one — to spend on features that make your extension worth buying.
        </p>

      </div>
    </section>
  )
}
