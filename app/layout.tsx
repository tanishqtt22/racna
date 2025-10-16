import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Chatbot } from '@/components/Chatbot'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Rotaract Club of Nashik Airport',
  description: 'Official website of the Rotaract Club of Nashik Airport - Serving the community through leadership and service.',
  keywords: 'Rotaract, Nashik Airport, Community Service, Leadership, Youth Club, Rotary International',
  openGraph: {
    title: 'Rotaract Club of Nashik Airport',
    description: 'Official website of the Rotaract Club of Nashik Airport',
    url: 'https://rotaract-nashik-airport.vercel.app',
    siteName: 'Rotaract Club of Nashik Airport',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Rotaract Club of Nashik Airport',
      },
    ],
    locale: 'en_IN',
    type: 'website',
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
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  )
}