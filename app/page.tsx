export default function Home() {
  const faqs = [
    {
      q: 'How does it connect to my Stripe account?',
      a: 'You securely enter your Stripe restricted API key. We only request read access to your transaction history — we never store your key or move funds.'
    },
    {
      q: 'Which payment processors do you compare?',
      a: 'We compare Stripe against Paddle, Square, PayPal, and Braintree using their current published pricing, factoring in transaction amount, currency, and card type.'
    },
    {
      q: 'What if I process less than $10k/month?',
      a: 'The tool works at any volume, but savings become most significant above $10k/month. You can still run a free analysis to see your potential upside.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Payment Fee Analysis
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Overpaying on{' '}
          <span className="text-[#58a6ff]">Payment Fees</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your Stripe account and instantly see how much you could save by switching to Paddle, Square, or PayPal — broken down by transaction type, geography, and card brand.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Saving — $19/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">Cancel anytime. No credit card required to preview.</p>
      </section>

      {/* Social proof strip */}
      <section className="border-y border-[#21262d] bg-[#161b22] py-6">
        <div className="max-w-3xl mx-auto px-6 flex flex-wrap justify-center gap-8 text-center">
          {[['$2.4M+', 'Fees Analyzed'], ['340+', 'Stores Optimized'], ['Avg 23%', 'Fee Reduction']].map(([stat, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-[#58a6ff]">{stat}</div>
              <div className="text-xs text-[#6e7681] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10 text-sm">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8">
          <div className="text-4xl font-bold text-white mb-1">$19<span className="text-lg font-normal text-[#6e7681]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Billed monthly via Lemon Squeezy</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Full Stripe transaction analysis',
              'Side-by-side fee comparison (5 processors)',
              'Savings breakdown by card type & region',
              'Monthly re-analysis as fees change',
              'CSV export of recommendations',
              'Email alerts when better rates appear'
            ].map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <span className="text-[#3fb950] mt-0.5 font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started — $19/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#21262d] rounded-xl p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-6 text-center text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Stripe Fee Optimizer. Not affiliated with Stripe, Inc.
      </footer>
    </main>
  )
}
