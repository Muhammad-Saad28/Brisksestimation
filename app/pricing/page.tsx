import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { PRICING_PLANS, FEE_POINTS } from "@/data/pricingData";

export const metadata: Metadata = {
  title: "Pricing Plans | Construction Estimating Fees",
  description:
    "Transparent pricing for construction estimating services. Single trade takeoffs starting at $200, full estimates from $500. No hidden fees. Get a quote in 1 hour.",
  alternates: { canonical: "https://brisksestimation.com/pricing" },
  openGraph: { title: "Pricing Plans | Brisks Estimation", description: "Transparent pricing for construction estimating services." },
};

export default function PricingPage() {
  return (
    <main>
      <section className="bg-[#00263f] pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative z-10 text-center max-w-4xl">
          <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-[0.24em] px-3 py-1.5 rounded-full mb-6">
            Estimating Fees
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Choose a Competitive Pricing Plan</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Clear, fixed pricing for one-off takeoffs, recurring estimating work, and monthly packages built around your bidding volume.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_PLANS.map((plan, index) => (
              <article key={plan.title} className={`relative bg-white border ${plan.badge ? "border-orange-300 ring-2 ring-orange-200" : "border-gray-200"} rounded-2xl p-7 flex flex-col hover:shadow-lg transition-all duration-300`}>
                {plan.badge && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[10px] font-bold uppercase tracking-wider px-4 py-1 rounded-full">{plan.badge}</span>}
                <p className="text-xs uppercase tracking-[0.25em] text-gray-400 mb-2">{plan.subtitle}</p>
                <h2 className="font-bold text-[#00263f] text-xl leading-tight min-h-[3.25rem]">{plan.title}</h2>
                <div className="mt-6 mb-6 flex items-end gap-1">
                  <span className="text-5xl font-black text-[#00263f]">{plan.price}</span>
                  <span className="text-gray-400 pb-1">{plan.unit}</span>
                </div>
                <ul className="space-y-3 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="tel:+15406004900" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003457] transition-colors mt-7 w-full">
                  Call to Get Started <ArrowRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <span className="section-label">How fees work</span>
              <h2 className="section-title mt-3 mb-4">Estimating Fee</h2>
            </div>
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5 text-gray-600 leading-relaxed">
                <p>Our fee depends on the scope of work and project size. For small jobs and continuous business needs, we keep pricing simple and clear so you can move quickly from plans to bid.</p>
                <p>After reviewing the plans, we confirm the scope, ask about your deadline, and provide a transparent quote. If you approve it, we start the work and keep the process organized from start to finish.</p>
                <p>When the estimate is ready, we can send the file with the details to your email and keep your submission available for follow-up changes or revisions.</p>
              </div>
              <div className="lg:col-span-5">
                <div className="bg-white border border-gray-200 rounded-2xl p-7">
                  <h3 className="font-bold text-[#00263f] text-lg mb-4">What affects the fee?</h3>
                  <div className="space-y-4">
                    {FEE_POINTS.map((point) => (
                      <div key={point} className="flex items-start gap-3">
                        <div className="h-8 w-8 rounded-lg bg-[#00263f]/10 border border-[#00263f]/20 flex items-center justify-center shrink-0">
                          <FileText className="h-4 w-4 text-[#00263f]" />
                        </div>
                        <p className="text-sm text-gray-600 leading-relaxed">{point}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-100 flex items-center gap-3 text-sm text-gray-500">
                    <ShieldCheck className="h-4 w-4 text-green-500" />
                    Fixed-price quotes, no hidden fees, and clear scope before we start.
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+15406004900" className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 transition-colors">
                Call Now: +1 (540) 600-4900 <ArrowRight className="h-4 w-4" />
              </a>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-xl border-2 border-orange-500 px-6 py-3 text-sm font-semibold text-orange-600 hover:bg-orange-50 transition-colors">
                Browse Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
