import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'TechNest Hub',
  description: 'A modern space for exploring technology trends and tips',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <header className="bg-indigo-700 text-white p-4">
          <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">TechNest Hub</h1>
            <div className="space-x-4">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/about" className="hover:underline">About</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </div>
          </nav>
        </header>
        <main className="flex-1 container mx-auto p-6">{children}</main>
        <footer className="bg-indigo-700 text-white text-center p-4">
          © {new Date().getFullYear()} TechNest Hub. All rights reserved.
        </footer>
      </body>
    </html>
  )
}
