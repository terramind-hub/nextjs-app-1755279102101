import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PRD Generator - Create Professional Product Requirements Documents',
  description: 'Generate comprehensive Product Requirements Documents for coding apps and software projects. Define features, technical specifications, user stories, and project requirements with our intelligent PRD generator.',
  keywords: ['PRD', 'Product Requirements Document', 'Software Development', 'Project Planning', 'Technical Specifications', 'User Stories', 'Product Management'],
  authors: [{ name: 'Terramind' }],
  creator: 'Terramind',
  publisher: 'Terramind',
  openGraph: {
    title: 'PRD Generator - Create Professional Product Requirements Documents',
    description: 'Generate comprehensive Product Requirements Documents for coding apps and software projects.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PRD Generator - Create Professional Product Requirements Documents',
    description: 'Generate comprehensive Product Requirements Documents for coding apps and software projects.',
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          {children}
        </div>
      </body>
    </html>
  )
}