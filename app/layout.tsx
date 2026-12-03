import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'ShieldedPay - Privacy-First Global Payroll',
    template: '%s | ShieldedPay',
  },
  description: 'Enterprise payroll platform with zero-knowledge compliance and Stellar blockchain settlements',
  generator: 'v0.app',
  openGraph: {
    title: 'ShieldedPay - Privacy-First Global Payroll',
    description:
      'Enterprise payroll platform with zero-knowledge compliance and Stellar blockchain settlements',
    type: 'website',
    siteName: 'ShieldedPay',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ShieldedPay - Privacy-First Global Payroll',
    description:
      'Enterprise payroll platform with zero-knowledge compliance and Stellar blockchain settlements',
  },
  icons: {
    icon: [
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
