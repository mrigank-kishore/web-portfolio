import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { profile } from '@/data/profile'
import { site } from '@/data/site'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' })

export const metadata: Metadata = {
  title: `${profile.name} - ${profile.seoTitle}`,
  description: profile.tagline,
  keywords: 'Principal Architect, Technology Leader, Product Engineering, Platform Engineering, Cloud Migration, AWS, Azure, Data Platforms, GenAI, RAG, AI Agents, MCP, Edge AI',
  metadataBase: new URL(site.url),
  authors: [{ name: profile.name }],
  alternates: { canonical: '/' },
  openGraph: {
    title: `${profile.name} - ${profile.seoTitle}`,
    description: profile.tagline,
    type: 'website',
    url: '/',
    siteName: profile.name,
    locale: 'en_IN',
    images: [{ url: '/og/home.png', width: 1200, height: 630, alt: profile.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} - ${profile.seoTitle}`,
    description: profile.tagline,
    images: ['/og/home.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        {site.analytics.goatcounterCode && (
          <script
            async
            src="https://gc.zgo.at/count.js"
            data-goatcounter={`https://${site.analytics.goatcounterCode}.goatcounter.com/count`}
          />
        )}
      </body>
    </html>
  )
}
