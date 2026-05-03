export default function Home() {
  const faqs = [
    {
      q: "What types of secrets does it detect?",
      a: "It detects AWS keys, GitHub tokens, Stripe secrets, Twilio credentials, Google API keys, JWT secrets, and hundreds more using regex patterns combined with entropy analysis."
    },
    {
      q: "How does GitHub integration work?",
      a: "Connect your GitHub account via OAuth, select any repository, and the scanner will analyze all files across branches and commit history for exposed secrets."
    },
    {
      q: "Is my code stored after scanning?",
      a: "No. Code is scanned in-memory and immediately discarded. Only the findings report is retained so you can review and remediate issues."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Security Tools
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Stop Leaking{" "}
          <span className="text-[#58a6ff]">API Keys</span>
          <br />Before It Costs You
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Automatically scan your repositories for hardcoded secrets, API keys, and credentials.
          Get actionable security reports in seconds — not days.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-10 py-4 rounded-lg transition-colors duration-200"
        >
          Start Scanning — $39/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card required for trial.</p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">🔍</div>
            <h3 className="text-white font-semibold mb-2">500+ Secret Patterns</h3>
            <p className="text-[#8b949e] text-sm">Regex rules covering every major API provider plus entropy-based detection for unknown secrets.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">⚡</div>
            <h3 className="text-white font-semibold mb-2">GitHub Integration</h3>
            <p className="text-[#8b949e] text-sm">Connect your GitHub org and scan all repos, branches, and commit history automatically.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📋</div>
            <h3 className="text-white font-semibold mb-2">Detailed Reports</h3>
            <p className="text-[#8b949e] text-sm">Pinpoint file, line number, and severity for every finding. Export as PDF or JSON.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <div className="text-5xl font-extrabold text-white mb-1">$39</div>
          <p className="text-[#8b949e] mb-8">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited repository scans",
              "GitHub & GitLab integration",
              "500+ secret detection patterns",
              "Entropy analysis for unknown keys",
              "PDF & JSON report export",
              "Email alerts on new findings",
              "Priority support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg py-4 rounded-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} API Key Security Scanner. All rights reserved.
      </footer>
    </main>
  );
}
