import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ContentSpark - Effortlessly generate and repurpose content',
  description: 'A web application that helps content creators generate initial drafts and repurpose long-form content into short-form clips efficiently.',
  keywords: ['content creation', 'AI writing', 'content repurposing', 'social media', 'content marketing'],
  authors: [{ name: 'ContentSpark' }],
  openGraph: {
    title: 'ContentSpark - Effortlessly generate and repurpose content',
    description: 'A web application that helps content creators generate initial drafts and repurpose long-form content into short-form clips efficiently.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ContentSpark - Effortlessly generate and repurpose content',
    description: 'A web application that helps content creators generate initial drafts and repurpose long-form content into short-form clips efficiently.',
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
        {children}
      </body>
    </html>
  )
}
