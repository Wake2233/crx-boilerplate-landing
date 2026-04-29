import { Arrow } from '../lib/icons'

export default function PopupMockup() {
  return (
    <div className="popup-shell select-none" aria-hidden="true">

      {/* macOS-style title bar */}
      <div className="popup-topbar">
        <span className="popup-dot" style={{ background: '#ff5f57' }} />
        <span className="popup-dot" style={{ background: '#ffbd2e' }} />
        <span className="popup-dot" style={{ background: '#28c840' }} />
        <span className="ml-2 text-[11px] text-slate-500 font-mono">My SaaS Extension</span>
        <span className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-indigo-600/30 text-indigo-300 border border-indigo-500/30">
          PRO
        </span>
      </div>

      <div className="p-4 space-y-3">

        {/* Header row */}
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#1f2d42]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <div>
            <p className="text-[12px] font-semibold text-white leading-none">My SaaS Extension</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Pro plan active</p>
          </div>
        </div>

        {/* usePageData() widget */}
        <div className="bg-[#07090f] rounded-lg p-2.5 border border-[#1f2d42]">
          <p className="text-[9px] text-slate-500 uppercase tracking-wider mb-1.5">
            Current Page · <span className="text-indigo-400">usePageData()</span>
          </p>
          <p className="text-[11px] text-slate-300 truncate font-medium">GitHub — Your Repository</p>
          <p className="text-[10px] text-slate-500 truncate mt-0.5">github.com/you/my-project</p>
        </div>

        {/* Feature action rows */}
        {[
          ['Export to CSV',     'bg-emerald-400'],
          ['Analyse page',      'bg-indigo-400'],
          ['Summarise content', 'bg-violet-400'],
        ].map(([label, dot]) => (
          <div
            key={label}
            className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-[#111827] transition-colors cursor-default"
          >
            <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dot}`} />
            <span className="text-[11px] text-slate-300 flex-1">{label}</span>
            <Arrow className="w-3 h-3 text-slate-600" />
          </div>
        ))}

        {/* PremiumGate locked section demo */}
        <div className="relative rounded-lg overflow-hidden border border-[#1f2d42]">
          <div
            className="px-3 py-2.5 pointer-events-none select-none"
            style={{ filter: 'blur(3px)' }}
          >
            <p className="text-[10px] text-slate-400 mb-1.5">Advanced analytics</p>
            <div className="h-1.5 rounded-full bg-slate-700 w-3/4 mb-1.5" />
            <div className="h-1.5 rounded-full bg-slate-700 w-1/2" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-[#0c1018]/70 backdrop-blur-[2px]">
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-indigo-600 shadow-lg shadow-indigo-900/50">
              <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
              </svg>
              <span className="text-[10px] text-white font-medium">Unlock Pro</span>
            </div>
          </div>
        </div>

        {/* Status footer */}
        <div className="pt-0.5 flex items-center justify-between">
          <span className="text-[10px] text-slate-600">v1.0.0</span>
          <span className="text-[10px] text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
            License valid
          </span>
        </div>

      </div>
    </div>
  )
}
