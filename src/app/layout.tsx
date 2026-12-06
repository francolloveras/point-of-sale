import './globals.css'

import { Geist } from 'next/font/google'
import type { Metadata } from 'next'

import Header from '@/src/components/header'
import Footer from '@/src/components/footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Point of Sale',
  description: 'Point of Sale system demo created by Franco Lloveras',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${geistSans.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <div className="flex-1 py-6 container mx-auto">{children}</div>
        <Footer />
      </body>
    </html>
  )
}
