import Link from "next/link";
import Image from "next/image";
import Script from "next/script";
import { ArrowRight, CheckCircle2, Clock3, FileUp, ShieldCheck, Sparkles } from "lucide-react";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";

const serviceCards = [
  {
    title: "Professional Estimating",
    text: "Accurate construction estimating services for Architects, Engineers, Developers, General Contractors, Sub Contractors, and Owners.",
  },
  {
    title: "Architectural Services",
    text: "Professional consultancy services for architectural designing, drawings, and practical planning support.",
  },
  {
    title: "Fast Work Turnaround",
    text: "Quick quantity takeoff and cost estimate delivery so you can bid faster and more confidently.",
  },
];

const testimonials = [
  {
    quote:
      "Brisks Estimation designed our house professionally and helped us understand costs before construction started.",
    author: "Janet Morris",
    role: "Home Owner",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB-E8ms9A_LEzu0RbkEs4JDUNUy64CANTWOMOPWf_gomLvUG_8o9dZF5aQ1wFH-yvqwChgdaSBMiv0Ok2ds0W6_OzGUqGiWR5PEcyUIZ78RhoQQytlq5VB7lDf65V8RBUSwtlf4ZYqhkqlgeq4QR-X8wN4dmg7KeQJiuB1bOuTEQKPlR_cFjbZkKIUYq_pX0yKANAeV4M3USZbtN9JxYkgd194Of6bZK8cEGZAFA7qiJ6R_yo7PstwO7DIB7Yh9wHT-XbzaAsQ3XzDe",
  },
  {
    quote:
      "The team is professional, responsive, and consistently accurate in takeoffs and estimation reports.",
    author: "Willie Brown",
    role: "Contractor",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "BrisksEstimating LLC",
  description:
    "Professional construction estimating services for residential, commercial, and civil projects.",
  url: "https://brisksestimating.com",
  email: "info.briskestimating@gmail.com",
  logo: "https://brisksestimating.com/logo.png",
  sameAs: [
    "https://www.facebook.com/briskestimating",
    "https://twitter.com/briskestimating",
  ],
  serviceType: [
    "Construction Estimating",
    "Bid Preparation",
    "Architectural Services",
    "Quantity Takeoff",
    "Cost Consulting",
  ],
  areaServed: { "@type": "Country", name: "United States" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Construction Estimating Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "General Construction Estimating" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Electrical Estimating" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Plumbing Estimating" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Masonry Estimating" },
      },
    ],
  },
};

export default function HomePage() {
  return (
    <main>
      <Script
        id="local-business-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section id="home" className="relative min-h-[86vh] overflow-hidden scroll-mt-32">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjCku7HHRl16c2oNpJ7EicTX0GbgUsYPI2IFnskhkPiXoS-75I_n6i7mImqJhyfRWsby-9cTwABi6jALIoa9OUvMcRrVvi8nQpoh0UM5Gl74SSYMmtHwmHfbr8tioIyUzptJ2ve_5jyfpmi1MCJ5N4ev9Ii8CZIft01JoSg0j4RyaaPVZ05W_KxXNVaAyh-NHjbRRm5pJs_8YRlP4o44d2f2enTdhZDw-kJrfpf5vyuY24qwaisTZqLrq_5EqQ7nzOVUdB169Q5Oi9"
          alt="Construction site"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#00263f]/95 via-[#00263f]/72 to-transparent" />

        <div className="relative mx-auto flex w-full max-w-[1200px] px-6 py-24 md:py-32">
          <div className="max-w-2xl text-white">
            <span className="inline-flex rounded-full bg-[#fcaa46] px-4 py-2 text-[13px] font-semibold text-[#6d4100]">
              Brisks Estimation
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
              Professional Construction Estimating Services
            </h1>
            <p className="mt-5 max-w-xl text-[18px] leading-8 text-white/85">
              Serving the construction industry for 14+ years with accurate takeoffs, bid
              preparation, and architectural support for residential, commercial, and civil projects.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/#contact" className="rounded-xl bg-[#fcaa46] px-7 py-4 text-center text-[14px] font-semibold text-[#6d4100]">
                Get Quote with 30% OFF
              </Link>
              <Link href="/#services" className="rounded-xl border-2 border-white px-7 py-4 text-center text-[14px] font-semibold text-white">
                View Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-12 w-[calc(100%-2rem)] max-w-[1200px] rounded-2xl bg-white py-8 shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
        <div className="grid grid-cols-2 gap-4 px-4 text-center md:grid-cols-4 md:px-10">
          <div><p className="text-4xl font-bold text-[#00263f]">14+</p><p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-[#42474e]">Years Experience</p></div>
          <div><p className="text-4xl font-bold text-[#885200]">98%</p><p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-[#42474e]">Accuracy Guarantee</p></div>
          <div><p className="text-4xl font-bold text-[#00263f]">500+</p><p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-[#42474e]">Projects Delivered</p></div>
          <div><p className="text-4xl font-bold text-[#885200]">Nationwide</p><p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-[#42474e]">Bid Support</p></div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-[1200px] scroll-mt-32 px-6 py-24">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-[#00263f] md:text-5xl">About Brisks Estimation</h2>
          <p className="mx-auto mt-4 max-w-3xl text-[16px] leading-7 text-[#42474e]">
            Our portfolio includes residential, commercial, and civil construction estimates ranging
            from entry-level homes to multi-million dollar projects. We specialize in conceptual,
            bid, and detailed construction cost estimates.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {serviceCards.map((card, i) => (
            <article key={card.title} className="soft-card rounded-xl bg-white p-8 transition-transform hover:-translate-y-1">
              <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-lg ${i === 1 ? "bg-[#fcaa46] text-[#6d4100]" : "bg-[#0b3c5d] text-[#a3cbf2]"}`}>
                <Sparkles size={26} />
              </div>
              <h3 className="text-3xl font-semibold text-[#00263f]">{card.title}</h3>
              <p className="mt-4 text-[16px] leading-7 text-[#42474e]">{card.text}</p>
              <Link href="/#services" className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-[#885200]">
                Learn More <ArrowRight size={15} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <ServicesSection />
      <ProjectsSection />

      <section className="bg-[#00263f] py-24 text-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 md:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold md:text-5xl">Why Contractors Work with Brisks Estimation</h2>
            <div className="mt-10 space-y-7">
              <div className="flex gap-4"><span className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#fcaa46] text-[#6d4100]"><Sparkles size={18} /></span><div><h4 className="text-2xl font-semibold text-[#ffdcbb]">Qualified Estimating Staff</h4><p className="mt-1 text-white/75">Experienced estimators with deep knowledge of project costs and trade-specific quantities.</p></div></div>
              <div className="flex gap-4"><span className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#fcaa46] text-[#6d4100]"><Clock3 size={18} /></span><div><h4 className="text-2xl font-semibold text-[#ffdcbb]">Quick Turnaround</h4><p className="mt-1 text-white/75">Fast delivery of cost estimates and takeoffs to keep your bidding process moving.</p></div></div>
              <div className="flex gap-4"><span className="mt-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#fcaa46] text-[#6d4100]"><ShieldCheck size={18} /></span><div><h4 className="text-2xl font-semibold text-[#ffdcbb]">Confidential and Reliable</h4><p className="mt-1 text-white/75">We protect sensitive project information and stand behind our commitments to clients.</p></div></div>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl soft-card">
            <Image
              src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80"
              alt="Estimator technology"
              width={1200}
              height={800}
              className="h-full min-h-[380px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-24">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-[#00263f] md:text-5xl">Our Estimate Delivery Process</h2>
          <p className="mt-3 text-[#42474e]">Simple workflow from drawings to finalized takeoff report.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[{t:"Request",d:"Send drawings, specs, addenda, and required scope details." ,i:<FileUp size={20} />},{t:"Analysis",d:"We prepare conceptual, bid, and detailed construction cost estimates.",i:<Sparkles size={20} />},{t:"Delivery",d:"Receive your estimate package in your required format.",i:<CheckCircle2 size={20} />}].map((item, idx)=>(
            <article key={item.t} className="soft-card rounded-xl bg-white p-8 text-center">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#00263f] text-white">{item.i}</span>
              <h3 className="mt-5 text-2xl font-semibold text-[#00263f]">{idx + 1}. {item.t}</h3>
              <p className="mt-2 text-[15px] text-[#42474e]">{item.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f3f3f6] py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="text-4xl font-bold text-[#00263f] md:text-5xl">Client Feedback</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonials.map((item) => (
              <article key={item.author} className="soft-card rounded-xl bg-white p-8">
                <p className="text-[#42474e]">{`\"${item.quote}\"`}</p>
                <div className="mt-6 flex items-center gap-3">
                  <Image src={item.image} alt={item.author} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="text-[14px] font-semibold text-[#00263f]">{item.author}</p>
                    <p className="text-[12px] text-[#42474e]">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-32 py-24">
        <div className="mx-auto grid max-w-[1200px] gap-0 overflow-hidden rounded-2xl soft-card bg-white md:grid-cols-2">
          <div className="bg-[#00263f] px-8 py-10 text-white md:px-10">
            <h2 className="text-4xl font-bold">Let&apos;s Work on Your Next Project</h2>
            <p className="mt-4 text-white/80">Send your project details and scope so we can provide pricing and turnaround time.</p>
            <div className="mt-8 space-y-3 text-[14px]">
              <p>+1 (540) 600-4900</p>
              <p>info.brisksestimation@gmail.com</p>
              <p>New York: 1178 Broadway, 3rd Floor, New York, NY 10001, USA</p>
              <p>Irving, TX: 5000 Riverside Dr, Suite 100, Irving, TX 75039, USA</p>
              <p>Sydney: 123 Pitt St, Level 5, Sydney NSW 2000, Australia</p>
            </div>
          </div>

          <form className="space-y-4 p-8 md:p-10">
            <div className="grid gap-4 md:grid-cols-2">
              <input className="h-12 rounded-lg border border-[#c2c7ce] px-3" placeholder="Full Name" />
              <input className="h-12 rounded-lg border border-[#c2c7ce] px-3" placeholder="Email Address" />
            </div>
            <select className="h-12 w-full rounded-lg border border-[#c2c7ce] px-3">
              <option>Project Type</option>
              <option>Residential</option>
              <option>Commercial</option>
              <option>Civil</option>
            </select>
            <textarea className="min-h-28 w-full rounded-lg border border-[#c2c7ce] px-3 py-3" placeholder="Share project scope and drawing details..." />
            <button type="button" className="h-12 w-full rounded-lg bg-[#00263f] text-[14px] font-semibold text-white">Send Message</button>
          </form>
        </div>
      </section>
    </main>
  );
}

