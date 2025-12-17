import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aaron Shen | Economics Graduate',
  description: 'UCLA Economics graduate with expertise in accounting, finance, and data analytics',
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

