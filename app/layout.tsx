import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MedTrack — Medication Side Effect Tracker',
  description: 'Track medication side effects with mood data. Identify patterns and drug interactions for better health outcomes.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9b98c4c6-236f-47f3-8572-415255c8d9fe"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
