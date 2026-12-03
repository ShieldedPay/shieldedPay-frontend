import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'ShieldedPay — Privacy-First Global Payroll',
    template: '%s | ShieldedPay',
  },
  description:
    'Enterprise payroll platform with zero-knowledge compliance, private claim vouchers, and instant Stellar blockchain settlements.',
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    siteName: 'ShieldedPay',
    title: 'ShieldedPay — Privacy-First Global Payroll',
    description:
      'Enterprise payroll platform with zero-knowledge compliance, private claim vouchers, and instant Stellar blockchain settlements.',
    images: [
      {
        url: '/placeholder-logo.png',
        width: 1200,
        height: 630,
        alt: 'ShieldedPay — Privacy-First Global Payroll',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShieldedPay — Privacy-First Global Payroll',
    description:
      'Enterprise payroll platform with zero-knowledge compliance, private claim vouchers, and instant Stellar blockchain settlements.',
    images: ['/placeholder-logo.png'],
  },
  icons: {
    icon: [
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    shortcut: '/favicon.svg',
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
