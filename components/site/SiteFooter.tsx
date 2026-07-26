import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#0f172a] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(252,170,70,0.12),_transparent_34%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.15),_transparent_28%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

      <div className="relative mx-auto max-w-[1200px] px-6 py-16 md:py-20">
        <div className="mb-12 flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-orange-300">Ready when your project is</p>
            <h2 className="mt-2 text-3xl font-bold text-white md:text-4xl">Reliable estimating, drafting, and bid support.</h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-[14px] font-bold text-white hover:bg-orange-600 transition-colors"
          >
            Start a Project <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center rounded-2xl bg-white px-3 py-2 shadow-lg">
              <Image
                src="/logo.png"
                alt="Brisks Estimation"
                width={240}
                height={70}
                className="h-12 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-gray-400">
              Professional construction estimating and architectural services for residential, commercial, and civil projects nationwide.
            </p>
            <div className="mt-7 grid gap-3 text-[14px] text-gray-400">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-orange-400 shrink-0" />
                <p>Serving clients across the United States from our offices in New York, Irving (TX), and Sydney.</p>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} className="mt-1 text-orange-400 shrink-0" />
                <p>info@brisksestimation.com</p>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={16} className="mt-1 text-orange-400 shrink-0" />
                <p>+1 (540) 600-4900</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-[0.18em] text-orange-300">Services</h4>
            <div className="mt-5 flex flex-col gap-3 text-[14px] text-gray-400">
              <Link href="/services" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">All Services</Link>
              <Link href="/services" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">Cost Estimating</Link>
              <Link href="/services" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">Construction Takeoff</Link>
              <Link href="/trades" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">All Trades</Link>
              <Link href="/pricing" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">Pricing</Link>
              <Link href="/get-estimate" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">Get Estimate</Link>
            </div>
          </div>

          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-[0.18em] text-orange-300">Company</h4>
            <div className="mt-5 flex flex-col gap-3 text-[14px] text-gray-400">
              <Link href="/about" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">About Us</Link>
              <Link href="/blog" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">Blog</Link>
              <Link href="/projects" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">Projects</Link>
              <Link href="/contact" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">Contact</Link>
              <Link href="/privacy-policy" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">Privacy Policy</Link>
              <Link href="/terms" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">Terms</Link>
              <Link href="/cookies" className="inline-flex w-fit items-center gap-2 transition-colors hover:text-white">Cookies</Link>
            </div>
          </div>

          <div>
            <h4 className="text-[12px] font-bold uppercase tracking-[0.18em] text-orange-300">Offices</h4>
            <div className="mt-5 space-y-4 text-[14px] text-gray-400">
              <div>
                <p className="font-semibold text-white">New York</p>
                <p className="mt-1 leading-6">1178 Broadway, 3rd Floor, New York, NY 10001, USA</p>
              </div>
              <div>
                <p className="font-semibold text-white">Irving, TX</p>
                <p className="mt-1 leading-6">5000 Riverside Dr, Suite 100, Irving, TX 75039, USA</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-[12px] text-gray-500">
          &copy; 2026 Brisks Estimation. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
