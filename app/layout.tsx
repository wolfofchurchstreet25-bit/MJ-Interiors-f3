import type { Metadata, Viewport } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces' })

export const metadata: Metadata = {
  title: 'MJ Interiors — Interior Design Studio, Akshayanagar, Bengaluru',
  description:
    'MJ Interiors is an interior design studio in Akshayanagar, Bengaluru, designing thoughtful interiors for homes and workspaces. Enquire on WhatsApp.',
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f7f4ef',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="antialiased">
        <div className="bg-foreground px-5 py-2 text-center text-sm text-background">
          Sample design, not yet published
        </div>
        {children}
      </body>
    </html>
  )
}
