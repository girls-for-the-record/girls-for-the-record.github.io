import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Fraunces } from 'next/font/google'
import { BrowserShell } from '@/components/browser-shell'
import { getSite } from '@/lib/content'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['SOFT', 'WONK', 'opsz'],
  variable: '--font-fraunces',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'gftr — girls, for the record',
    template: '%s · gftr',
  },
  description: 'girls, for the record: a girl-led, independent research magazine. fieldnotes from the girls.',
  icons: {
    icon: '/brand/gftr-logo.png',
    apple: '/brand/gftr-logo.png',
  },
  openGraph: {
    title: 'gftr — girls, for the record',
    description: 'a girl-led, independent research magazine.',
    images: ['/brand/gftr-wordmark.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#ff3e9b',
  colorScheme: 'light',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const site = getSite()
  return (
    <html lang="en-GB" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-cream focus:p-3 focus:border-3 focus:border-ink">
          skip to content
        </a>
        <BrowserShell established={site.established} hotlineLocked={site.hotline.locked}>
          {children}
        </BrowserShell>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
