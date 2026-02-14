import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Virginia District Finder',
  description: 'Find your Virginia congressional district by address',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <header className="bg-blue-600 text-white shadow-lg">
            <div className="container mx-auto px-4 py-6">
              <h1 className="text-3xl font-bold">Virginia District Finder</h1>
              <p className="text-blue-100 mt-2">Find your congressional district by address</p>
            </div>
          </header>
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>
          <footer className="bg-gray-800 text-gray-300 mt-16">
            <div className="container mx-auto px-4 py-6 text-center">
              <p>Using Virginia congressional district boundaries from December 2021 (Supreme Court of Virginia)</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}