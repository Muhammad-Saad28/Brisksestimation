import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Brisks Estimation's terms and conditions for using our construction estimating services and website.",
  alternates: { canonical: "https://brisksestimation.com/terms" },
  robots: { index: false, follow: true },
};

export default function Terms() {
  return (
    <main>
      <section className="bg-[#00263f] pt-32 pb-16 md:pt-36 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(252,170,70,0.08),_transparent_50%)] pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative z-10 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-[0.24em] px-3 py-1.5 rounded-full mb-6">Legal</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Terms &amp; Conditions</h1>
          <p className="text-gray-400 text-lg">Last updated: July 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-3xl px-6 space-y-8 text-gray-700 leading-relaxed">
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">1. Acceptance of Terms</h2><p>By accessing or using the Brisks Estimation website and services, you agree to be bound by these terms and conditions. If you do not agree with any part of these terms, you should not use our services.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">2. Services Description</h2><p>Brisks Estimation provides professional construction cost estimating and takeoff services. We deliver detailed, CSI-formatted cost estimates based on the plans and specifications provided by the client. Our estimates are prepared with professional care but are recommendations and should be verified by the client before use in bidding.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">3. Client Responsibilities</h2><ul className="list-disc pl-6 space-y-2"><li>Provide accurate and complete project plans and specifications</li><li>Review the estimate promptly upon delivery</li><li>Not hold Brisks Estimation liable for bid errors resulting from incomplete or inaccurate plans provided</li></ul></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">4. Accuracy and Limitations</h2><p>While we strive for 96% accuracy across all estimates, our deliverables are professional estimates and not guaranteed bids. Material prices and labor rates are based on current market data at the time of preparation and may vary at the time of actual procurement.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">5. Revisions Policy</h2><p>We offer free revisions within 30 days of estimate delivery. Revision requests must be accompanied by revised plans or clear written instructions describing the changes needed.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">6. Governing Law</h2><p>These terms shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law provisions.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">7. Contact</h2><p>For questions about these terms, contact us at <a href="mailto:info@brisksestimation.com" className="text-orange-500">info@brisksestimation.com</a>.</p></div>
        </div>
      </section>
    </main>
  );
}
