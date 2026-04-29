export default function CodeStart() {
  return (
    <section className="section border-t border-[#1f2d42]" id="quickstart">
      <div className="container-md">

        {/* Section header */}
        <div className="text-center mb-14">
          <p className="text-indigo-400 text-sm font-medium uppercase tracking-wider mb-3">
            Quick start
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Running in under 2 minutes
          </h2>
          <p className="text-slate-400 max-w-md mx-auto">
            Three commands. Two constants. Your paid extension is live in the browser.
          </p>
        </div>

        <div className="space-y-4">

          {/* Step 1 */}
          <Step n="1" title="Install &amp; start the dev server">
            <div><span className="c"># Install dependencies</span></div>
            <div><span className="g">npm install</span></div>
            <div className="mt-2"><span className="c"># Generate extension icons (16 / 32 / 48 / 128 px)</span></div>
            <div><span className="g">node scripts/gen-icons.mjs</span></div>
            <div className="mt-2"><span className="c"># Popup hot-reloads on every file save</span></div>
            <div><span className="g">npm run dev</span></div>
          </Step>

          {/* Step 2 */}
          <Step n="2" title="Connect your Gumroad product — 2 lines">
            <div><span className="c">{'// src/background/index.js  (line 46)'}</span></div>
            <div>
              <span className="k">const </span>
              <span className="v">GUMROAD_PRODUCT_PERMALINK </span>
              <span className="k">= </span>
              <span className="s">&apos;abc123&apos;</span>
              <span className="c ml-3">{'// ← your Gumroad permalink'}</span>
            </div>
            <div className="mt-3"><span className="c">{'// src/App.jsx  (line 51)'}</span></div>
            <div>
              <span className="k">const </span>
              <span className="v">PURCHASE_URL </span>
              <span className="k">= </span>
              <span className="s">&apos;https://you.gumroad.com/l/abc123&apos;</span>
            </div>
          </Step>

          {/* Step 3 */}
          <Step n="3" title="Use the hooks — validation &amp; storage are pre-wired">
            <div><span className="c">{'// Free / premium gate'}</span></div>
            <div>
              <span className="k">const </span>
              <span className="v">{'{ isPremium, verifyKey } '}</span>
              <span className="k">= </span>
              <span className="fn">useLicense</span>
              <span className="v">()</span>
            </div>

            <div className="mt-2"><span className="c">{'// Persist a setting — survives popup close, syncs cross-tab'}</span></div>
            <div>
              <span className="k">const </span>
              <span className="v">{'[dark, setDark] '}</span>
              <span className="k">= </span>
              <span className="fn">useStorage</span>
              <span className="v">(<span className="s">&apos;darkMode&apos;</span>, <span className="num">false</span>)</span>
            </div>

            <div className="mt-2"><span className="c">{'// Read live page data from the content script'}</span></div>
            <div>
              <span className="k">const </span>
              <span className="v">{'{ pageData } '}</span>
              <span className="k">= </span>
              <span className="fn">usePageData</span>
              <span className="v">()</span>
            </div>

            <div className="mt-2"><span className="c">{'// Blur-lock any section behind the paywall'}</span></div>
            <div>
              <span className="v">{'<'}</span>
              <span className="fn">PremiumGate</span>
              <span className="v"> isPremium=</span><span className="num">{'{'}</span><span className="v">isPremium</span><span className="num">{'}'}</span>
              <span className="v"> onUpgrade=</span><span className="num">{'{'}</span><span className="v">openCheckout</span><span className="num">{'}'}</span>
              <span className="v">{'>'}</span>
            </div>
            <div className="ml-5">
              <span className="c">{'<YourPaidFeature />'}</span>
            </div>
            <div>
              <span className="v">{'</'}</span>
              <span className="fn">PremiumGate</span>
              <span className="v">{'>'}</span>
            </div>
          </Step>

        </div>
      </div>
    </section>
  )
}

// ─── Step card ────────────────────────────────────────────────────────────────

function Step({ n, title, children }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-[#1f2d42]" style={{ background: '#0c1018' }}>
      {/* Tab header */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-[#1f2d42]">
        <span className="w-6 h-6 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 text-xs font-bold flex items-center justify-center shrink-0">
          {n}
        </span>
        {/* dangerouslySetInnerHTML is safe here — title is a hardcoded string literal, not user input */}
        <span
          className="text-sm text-slate-300 font-medium"
          dangerouslySetInnerHTML={{ __html: title }}
        />
      </div>
      {/* Code block */}
      <div className="code-block rounded-none border-0">
        {children}
      </div>
    </div>
  )
}
