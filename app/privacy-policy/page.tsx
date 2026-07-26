import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Brisks Estimation's privacy policy. Learn how we collect, use, and protect your personal information.",
  alternates: { canonical: "https://brisksestimation.com/privacy-policy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicy() {
  return (
    <main>
      <section className="bg-[#00263f] pt-32 pb-16 md:pt-36 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(252,170,70,0.08),_transparent_50%)] pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative z-10 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-[0.24em] px-3 py-1.5 rounded-full mb-6">Legal</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Privacy Policy</h1>
          <p className="text-gray-400 text-lg">Last updated: July 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-3xl px-6 space-y-8 text-gray-700 leading-relaxed">
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">1. Introduction</h2><p>Brisks Estimation (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information when you visit our website or use our estimating services.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">2. Information We Collect</h2><p>We may collect the following types of information:</p><ul className="list-disc pl-6 space-y-2 mt-2"><li><strong>Personal Identification Information:</strong> Name, email address, phone number, company name, and billing address when you fill out our contact form or request an estimate.</li><li><strong>Project Information:</strong> Construction plans, drawings, specifications, and other project-related documents you upload for estimating purposes.</li><li><strong>Technical Data:</strong> IP address, browser type, device information, and usage data collected through cookies and analytics tools.</li></ul></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">3. How We Use Your Information</h2><ul className="list-disc pl-6 space-y-2"><li>To provide and manage our construction estimating services</li><li>To communicate with you about your project, quotes, and estimates</li><li>To improve our website and services</li><li>To comply with legal obligations</li><li>To send marketing communications (only with your explicit consent)</li></ul></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">4. Data Storage and Security</h2><p>Your project files are stored securely and deleted within 30 days after delivery unless otherwise agreed. We implement appropriate technical and organizational measures to protect your data against unauthorized access, alteration, disclosure, or destruction.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">5. Data Sharing</h2><p>We do not sell your personal information to third parties. We may share your data with service providers who assist us in delivering our estimating services or with legal authorities when required by law.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">6. Your Rights</h2><p>You have the right to access, correct, or delete your personal data. To exercise any of these rights, contact us at <a href="mailto:info@brisksestimation.com" className="text-orange-500">info@brisksestimation.com</a>.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">7. Cookies</h2><p>Our website uses cookies to enhance your browsing experience. Analytics cookies are only loaded after you provide explicit consent through our cookie banner. For more details, see our <Link href="/cookies" className="text-orange-500">Cookie Policy</Link>.</p></div>
          <div><h2 className="text-2xl font-bold text-[#00263f] mb-3">8. Contact Us</h2><p>If you have any questions about this privacy policy, please contact us at <a href="mailto:info@brisksestimation.com" className="text-orange-500">info@brisksestimation.com</a> or call <a href="tel:+15406004900" className="text-orange-500">+1 (540) 600-4900</a>.</p></div>
        </div>
      </section>
    </main>
  );
}
