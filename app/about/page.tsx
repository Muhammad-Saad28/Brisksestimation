import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe, Camera, Play, ExternalLink, ArrowUpRight, Star, Users, ShieldCheck, Clock3, DollarSign, Upload, FileText, Award, MapPin, RefreshCw, Clock, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About Brisks Estimation",
  description:
    "Learn about Brisks Estimation — 14+ years of construction estimating experience, 5,500+ projects delivered, and a team of certified estimators serving contractors nationwide.",
  alternates: { canonical: "https://brisksestimation.com/about" },
  openGraph: { title: "About Brisks Estimation", description: "Learn about our team, values, and process." },
};

const steps = [
  { num: 1, icon: Upload, title: "Send Your Plans", desc: "Upload blueprints directly through our site, email them, or share via Dropbox/Google Drive. We accept PDF, DWG, DXF, RVT, PNG, and JPG files.", details: ["Any design phase — SD, DD, or CD", "Partial plans accepted for budget estimates", "Secure upload — files deleted after delivery"] },
  { num: 2, icon: FileText, title: "Get a Fixed-Price Quote in 1 Hour", desc: "A certified estimator reviews your plans within 60 minutes and sends you a transparent, all-inclusive quote. No hidden fees. No hourly billing.", details: ["Fixed price — no surprises at delivery", "Quote valid for 30 days", "Rush same-day option available"] },
  { num: 3, icon: CheckCircle2, title: "Receive Your Estimate in 24-48 Hours", desc: "Your detailed, CSI-formatted cost estimate is delivered via email — organized, itemized, and bid-ready.", details: ["Material, labor & equipment breakdown", "Zip-code level pricing accuracy", "Free revisions within 30 days"] },
];

const values = [
  { icon: ShieldCheck, title: "Unmatched Accuracy", text: "We keep estimates tight, organized, and easy to review so you can bid with confidence." },
  { icon: Clock3, title: "Saves Time and Money", text: "Outsourcing takeoffs reduces overhead and helps your team move faster on bids." },
  { icon: Users, title: "Certified Estimators", text: "Your work is handled by estimators who understand construction scope." },
  { icon: DollarSign, title: "Cost-Effective", text: "Competitive pricing that works for one-off bids and repeat estimating needs." },
];

const guarantees = [
  { icon: ShieldCheck, title: "97% Accuracy", desc: "Validated across 5,500+ projects" },
  { icon: Clock, title: "24-48 Hour Delivery", desc: "Rush same-day available" },
  { icon: Award, title: "Certified Estimators", desc: "AACE & ASPE credentialed" },
  { icon: MapPin, title: "Zip-Code Pricing", desc: "Local data for every US market" },
  { icon: DollarSign, title: "Per-Project Pricing", desc: "No retainers, no minimums" },
  { icon: RefreshCw, title: "Free Revisions", desc: "Unlimited changes for 30 days" },
];

const socialLinks = [
  { label: "Facebook", href: "#", icon: Globe, desc: "Join our community for construction industry insights and company news." },
  { label: "Instagram", href: "#", icon: Camera, desc: "Behind the scenes looks at our team and featured projects." },
  { label: "LinkedIn", href: "#", icon: ExternalLink, desc: "Connect with our professionals and see our latest business updates." },
  { label: "YouTube", href: "#", icon: Play, desc: "Watch our project walkthroughs and estimating process guides." },
];

export default function AboutPage() {
  return (
    <main>
      <section className="bg-[#00263f] pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(252,170,70,0.08),_transparent_50%)] pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative z-10 text-center max-w-3xl">
          <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-[0.24em] px-3 py-1.5 rounded-full mb-6">About Us</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Built for Fast, Reliable <span className="text-gradient-orange">Construction Estimating</span></h1>
          <p className="text-gray-400 text-lg leading-relaxed">We support contractors with accurate takeoffs, practical pricing, and responsive bid support so teams can pursue more work with confidence.</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="section-label">Our Story</span>
              <h2 className="section-title mt-3 mb-4">Who We Are</h2>
              <p className="text-gray-600 leading-relaxed mb-6">Brisks Estimation is a professional construction estimating company serving contractors, developers, architects, and project teams across the United States. With 14+ years of industry experience and 5,500+ completed projects, we bring unparalleled accuracy and speed to every estimate we deliver.</p>
              <p className="text-gray-600 leading-relaxed mb-6">Our team of certified estimators uses advanced digital takeoff software, current pricing databases (RSMeans), and zip code-level labor rates to produce estimates that contractors can actually bid from. We cover all CSI divisions across residential, commercial, industrial, and civil construction.</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003457] transition-colors">Get Started <ArrowRight size={14} /></Link>
                <Link href="/services" className="inline-flex items-center gap-2 rounded-xl border-2 border-[#00263f] px-6 py-3 text-sm font-semibold text-[#00263f] hover:bg-[#00263f] hover:text-white transition-colors">View Services</Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[{ value: "5,500+", label: "Projects Delivered" }, { value: "$500M+", label: "Construction Valued" }, { value: "1,000+", label: "Satisfied Contractors" }, { value: "14+", label: "Years Experience" }].map((s) => (
                <div key={s.label} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 text-center">
                  <p className="font-black text-[#00263f] text-3xl">{s.value}</p>
                  <p className="text-xs font-bold text-gray-600 mt-2 uppercase tracking-wider">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gray-50">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center mb-12">
            <span className="section-label">How It Works</span>
            <h2 className="section-title mt-3">From Plans to Estimate in 3 Simple Steps</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">No lengthy onboarding. No contracts. Send your plans, get a quote in under an hour, and receive your bid-ready estimate within 24-48 hours.</p>
          </div>
          <div className="max-w-4xl mx-auto space-y-8">
            {steps.map(({ num, icon: Icon, title, desc, details }) => (
              <div key={num} className="flex flex-col md:flex-row gap-8 items-start p-8 rounded-2xl bg-white border border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all">
                <div className="flex-shrink-0">
                  <div className="h-16 w-16 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-lg"><span className="font-black text-2xl">{num}</span></div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3"><Icon className="h-5 w-5 text-orange-500" /><h3 className="font-bold text-[#00263f] text-xl">{title}</h3></div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{desc}</p>
                  <ul className="space-y-2">{details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-sm text-gray-500"><CheckCircle2 className="h-4 w-4 text-orange-500 mt-0.5 flex-shrink-0" />{d}</li>
                  ))}</ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="section-label">Why Us</span>
            <h2 className="section-title mt-3 mb-4">What Sets Us Apart</h2>
            <p className="text-gray-600">We help contractors win bids with detailed estimating, responsive support, and a workflow built to keep projects moving on time.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {guarantees.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center hover:-translate-y-1 hover:shadow-md transition-all">
                <div className="h-12 w-12 mx-auto rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-4"><Icon className="h-6 w-6 text-orange-500" /></div>
                <h3 className="font-bold text-[#00263f] mb-1">{title}</h3>
                <p className="text-gray-500 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="py-20 bg-gray-50 border-t border-gray-100 scroll-mt-32">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-label">Social Media</span>
            <h2 className="section-title mt-3 mb-4">Follow Our Journey</h2>
            <p className="text-gray-600">Stay updated with our latest projects, industry news, and estimating tips across all our social platforms.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="group block p-8 rounded-3xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all duration-300">
                  <div className="flex items-start justify-between mb-6">
                    <div className="p-4 rounded-2xl bg-gray-50 group-hover:bg-white transition-colors">
                      <Icon className="h-8 w-8 text-gray-700 group-hover:text-[#00263f]" />
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-gray-300 group-hover:text-gray-500 transition-colors" />
                  </div>
                  <h3 className="font-bold text-xl text-[#00263f] mb-3">{social.label}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-6">{social.desc}</p>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#00263f]">Visit Profile</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-10 text-center max-w-3xl mx-auto">
            <p className="text-xs uppercase tracking-[0.24em] text-gray-500 mb-3">Need a quote fast?</p>
            <h2 className="font-bold text-2xl md:text-3xl text-[#00263f] mb-3">Send your project details and plans.</h2>
            <p className="text-gray-600 mb-6">Our team will review your scope and provide a clear next-step estimate response.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/pricing" className="inline-flex items-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003457] transition-colors">Get Estimate</Link>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-xl border-2 border-orange-500 px-6 py-3 text-sm font-semibold text-orange-600 hover:bg-orange-50 transition-colors">Browse Our Services</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
