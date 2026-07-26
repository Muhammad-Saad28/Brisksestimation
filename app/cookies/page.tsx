import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Brisks Estimation's cookie policy. Learn how we use cookies and how you can control your preferences.",
  alternates: { canonical: "https://brisksestimation.com/cookies" },
  robots: { index: false, follow: true },
};

export default function Cookies() {
  return (
    <main>
      <section className="bg-[#00263f] pt-32 pb-16 md:pt-36 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(252,170,70,0.08),_transparent_50%)] pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative z-10 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-[0.24em] px-3 py-1.5 rounded-full mb-6">Legal</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Cookie Policy</h1>
          <p className="text-gray-400 text-lg">Last updated: July 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-3xl px-6 space-y-8 text-gray-700 leading-relaxed">
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">1. What Are Cookies</h2><p>Cookies are small text files stored on your device when you visit a website. They help websites function properly, improve user experience, and provide analytics information to site owners.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">2. How We Use Cookies</h2><p>We use essential cookies required for the website to function properly and analytics cookies to understand how visitors interact with our website. Analytics cookies are only loaded after you give explicit consent.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">3. Managing Cookies</h2><p>You can control cookie preferences through your browser settings. To manage cookies in your browser, visit the privacy settings section of Chrome, Firefox, Safari, or Edge.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">4. Third-Party Cookies</h2><p>We do not use third-party advertising cookies. The only third-party cookie service we use is analytics, which is consent-gated.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">5. Contact</h2><p>If you have questions about our cookie policy, contact us at <a href="mailto:info@brisksestimation.com" className="text-orange-500">info@brisksestimation.com</a>.</p></div>
        </div>
      </section>
    </main>
  );
}
