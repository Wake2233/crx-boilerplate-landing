import './globals.css'

export const metadata = {
  title:       'Chrome Extension SaaS Boilerplate — Ship in days, not weeks',
  description: 'A production-ready MV3 boilerplate with Gumroad license validation, React 19, Tailwind CSS v4, and three utility hooks. Pull, customise two constants, and ship.',
  openGraph: {
    title:       'Chrome Extension SaaS Boilerplate',
    description: 'Launch a paid Chrome Extension in days, not weeks.',
    type:        'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
