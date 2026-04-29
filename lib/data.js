export const COMPARISON = [
  { task: 'MV3 Service Worker + Vite build pipeline', hrs: '4–6 hrs' },
  { task: 'Gumroad license API + CORS workaround',   hrs: '3–5 hrs' },
  { task: 'Refund / chargeback guard logic',          hrs: '1–2 hrs' },
  { task: 'Free / premium gate UI',                   hrs: '2–4 hrs' },
  { task: 'chrome.storage reactive hook',             hrs: '2–3 hrs' },
  { task: 'Content script → popup data pipeline',    hrs: '3–4 hrs' },
  { task: 'Tailwind v4 + PostCSS config',             hrs: '1–2 hrs' },
  { task: 'Icon generator + manifest icons',          hrs: '1 hr'    },
]

export const FAQ = [
  {
    q: 'Can I use a payment processor other than Gumroad?',
    a: 'Yes. The only Gumroad-specific code is callGumroadAPI() in src/background/index.js. Replace it with Stripe, Lemon Squeezy, or Paddle — the rest of the system works unchanged.',
  },
  {
    q: 'Does this work for React-free extensions?',
    a: 'The Service Worker and content script are plain JavaScript with no framework dependency. The hooks and PremiumGate use React, but you can swap the popup layer for any UI library.',
  },
  {
    q: 'Can I ship this to the Chrome Web Store?',
    a: 'Yes. The boilerplate uses only official Chrome Extension APIs, no remote-hosted code, and no deprecated MV2 patterns — the two most common reasons for rejection.',
  },
  {
    q: 'What happens when Gumroad refunds a buyer?',
    a: 'The boilerplate checks refunded, chargebacked, subscription_ended_at, and subscription_cancelled_at on every verification. A refunded buyer cannot unlock premium — even by re-entering their old key.',
  },
  {
    q: 'Is the source code obfuscated?',
    a: 'No. You receive full, heavily-commented source. Chrome Web Store explicitly bans obfuscated extensions. Every file explains the architecture so you can extend it confidently.',
  },
  {
    q: "What's the minimum Chrome version?",
    a: 'Chrome 116. The manifest includes minimum_chrome_version: "116" — the version where WebSocket-based Service Worker lifetime was introduced, which CRXJS uses for stable HMR.',
  },
]

export const PRICING_ITEMS = [
  'Vite 6 + @crxjs/vite-plugin v2 — Hot Module Reload',
  'Gumroad license API — real validation, not a stub',
  'Refund, chargeback & subscription expiry guard',
  '<PremiumGate> blur-lock component',
  'useStorage — reactive chrome.storage hook',
  'usePageData — content script data hook',
  'MV3 Service Worker architecture',
  'React 19 + Tailwind CSS v4',
  'Icon generator script (sharp)',
  'Full inline comments + architecture docs',
  'This landing page (Next.js 15 + Tailwind v4)',
]
