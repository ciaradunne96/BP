import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BP × Cognition | AI-Native Energy',
  description: 'Rewiring BP\'s Digital Core for the AI-Native Energy Era',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
