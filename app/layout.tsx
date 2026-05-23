import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Fee Optimizer – Find Cheaper Payment Processors',
  description: 'Analyze your Stripe transactions and discover cheaper alternatives like Paddle, Square, or PayPal. Save money on payment processing fees starting today.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="35e8f39d-8625-4bb0-aeb7-ecab65f06657"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
