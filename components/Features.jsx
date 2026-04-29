// Feature data lives here because each item contains a JSX icon.
const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    label: 'Vite 6 + HMR',
    desc: 'Hot Module Reload lives inside the popup. Edit a component, see it update in milliseconds — no extension reload, no lost state.',
    accent: 'from-amber-500/20 to-orange-500/10 border-amber-500/20',
    color:  'text-amber-400',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
    label: 'Gumroad Billing',
    desc: 'Real license validation via the official Gumroad API — called from the Service Worker, so no CORS proxy is needed. Refund and chargeback guards are built in.',
    accent: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/20',
    color:  'text-emerald-400',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
    label: '<PremiumGate>',
    desc: 'Wrap any JSX in one component to automatically blur it and show an upgrade CTA to free users. Remove the wrapper when they activate.',
    accent: 'from-indigo-500/20 to-violet-500/10 border-indigo-500/20',
    color:  'text-indigo-400',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 2.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
    label: 'useStorage()',
    desc: 'useState backed by chrome.storage with live cross-tab sync, optimistic updates, and rollback on write failure. Three lines replace forty.',
    accent: 'from-violet-500/20 to-purple-500/10 border-violet-500/20',
    color:  'text-violet-400',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.348 14.651a3.75 3.75 0 010-5.303m5.304 0a3.75 3.75 0 010 5.303m-7.425 2.122a6.75 6.75 0 010-9.546m9.546 0a6.75 6.75 0 010 9.546M5.106 18.894c-3.808-3.808-3.808-9.98 0-13.789m13.788 0c3.808 3.808 3.808 9.981 0 13.79M12 12h.008v.007H12V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
      </svg>
    ),
    label: 'usePageData()',
    desc: 'Access content script data in the popup with a single import. Handles caching, SPA navigation detection, and real-time updates automatically.',
    accent: 'from-sky-500/20 to-cyan-500/10 border-sky-500/20',
    color:  'text-sky-400',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    label: 'MV3 Compliant',
    desc: 'Built on Manifest V3 from the ground up. No deprecated APIs, no remote-hosted code. Passes Chrome Web Store review the first time.',
    accent: 'from-rose-500/20 to-pink-500/10 border-rose-500/20',
    color:  'text-rose-400',
  },
]

export default function Features() {
  return (
    <section className="section border-t border-[#1f2d42] dot-grid" id="features">
      <div className="container">

        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-indigo-400 text-sm font-medium uppercase tracking-wider mb-3">
            What&apos;s included
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Every layer wired up and working
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto leading-relaxed">
            Infrastructure that takes weeks to get right — already solved,
            documented, and ready for you to extend.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map(({ icon, label, desc, accent, color }) => (
            <div key={label} className="card p-6" style={{ background: '#0c1018' }}>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br border flex items-center justify-center mb-4 ${accent} ${color}`}>
                {icon}
              </div>
              <h3 className="text-white font-semibold mb-2 font-mono text-sm">{label}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
