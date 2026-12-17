import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { profile } from '@/data/profile'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-display', display: 'swap' })

export const metadata: Metadata = {
  title: `${profile.name} - ${profile.seoTitle}`,
  description: profile.tagline,
  keywords: 'Principal Architect, Technology Leader, Product Engineering, Platform Engineering, Cloud Migration, AWS, Azure, Data Platforms, GenAI, RAG, AI Agents, MCP, Edge AI',
  metadataBase: new URL('https://portfolio.migbuilds.com'),
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} - ${profile.seoTitle}`,
    description: profile.tagline,
    type: 'website',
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
      </body>
    </html>
  )
}
