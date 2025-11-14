import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'NEOBRUTALIST EXTREME',
  description: 'Push the limits of neobrutalism',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
