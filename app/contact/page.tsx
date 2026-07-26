"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";

const faqs = [
  {
    q: "What are your payment terms?",
    a: "Our standard terms are 50% payment upon approval and 50% payment before final submission of the estimate package.",
  },
  {
    q: "Do you offer a refund policy?",
    a: "We provide a refund policy for verified quantity errors in takeoff based on drawings provided by the client.",
  },
  {
    q: "What files should I send for an accurate estimate?",
    a: "Please provide scaled PDF drawings, specifications, addenda, and clear scope requirements so we can prepare a complete estimate.",
  },
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Residential Project",
    message: "",
  });

  function handleInputChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function validateForm(): string | null {
    if (formData.name.trim().length < 2) return "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      return "Please enter a valid email address.";
    }
    if (formData.message.trim().length < 10) {
      return "Please provide a brief project scope (at least 10 characters).";
    }
    return null;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitStatus(null);

    const validationError = validateForm();
    if (validationError) {
      setSubmitStatus({ type: "error", message: validationError });
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: `${formData.projectType} Estimate Request`,
        message: `Phone: ${formData.phone.trim() || "Not provided"}\n\n${formData.message.trim()}`,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        const errorMessage =
          errorBody?.error || "Submission failed. Please try again or contact us directly.";
        setSubmitStatus({ type: "error", message: errorMessage });
        return;
      }

      setSubmitStatus({
        type: "success",
        message:
          "Your request has been submitted successfully. We will review your details and contact you shortly.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "Residential Project",
        message: "",
      });
    } catch {
      setSubmitStatus({
        type: "error",
        message: "A network error occurred. Please try again in a moment.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main>
      <section className="bg-[#00263f] px-6 py-24 text-white md:py-28">
        <div className="mx-auto max-w-[1200px]">
          <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-6xl">Contact Brisks Estimation</h1>
          <p className="mt-5 max-w-3xl text-[18px] leading-8 text-white/80">Share your project drawings and exact scope of work. We will review plans and provide quote details including turnaround time and service charges.</p>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-5">
          <div className="soft-card rounded-2xl bg-white p-8 lg:col-span-3 md:p-10">
            <h2 className="text-4xl font-bold text-[#00263f]">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="h-12 rounded-lg border border-[#c2c7ce] px-4"
                  placeholder="Full Name"
                />
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="h-12 rounded-lg border border-[#c2c7ce] px-4"
                  placeholder="Email Address"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="h-12 rounded-lg border border-[#c2c7ce] px-4"
                  placeholder="Phone Number"
                />
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  className="h-12 rounded-lg border border-[#c2c7ce] px-4"
                >
                  <option>Residential Project</option>
                  <option>Commercial Project</option>
                  <option>Civil Project</option>
                </select>
              </div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                className="min-h-28 w-full rounded-lg border border-[#c2c7ce] px-4 py-3"
                placeholder="Tell us about your project scope, bid deadline, and drawing set..."
              />
              {submitStatus && (
                <p
                  className={`rounded-lg px-4 py-3 text-sm ${
                    submitStatus.type === "success"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {submitStatus.message}
                </p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="h-12 w-full rounded-xl bg-[#fcaa46] text-[16px] font-semibold text-[#6d4100] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-4xl font-bold text-[#00263f]">Contact Information</h2>
            <p className="mt-3 text-[#42474e]">You can contact us by email or phone using the details below.</p>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4"><span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#cee5ff] text-[#1f4a6c]"><MapPin size={18} /></span><div><p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#42474e]">Our Offices</p><p className="text-[#1a1c1e]">New York: 1178 Broadway, 3rd Floor, New York, NY 10001, USA<br/>Irving, TX: 5000 Riverside Dr, Suite 100, Irving, TX 75039, USA<br/>Sydney: 123 Pitt St, Level 5, Sydney NSW 2000, Australia</p></div></div>
              <div className="flex gap-4"><span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#cee5ff] text-[#1f4a6c]"><Phone size={18} /></span><div><p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#42474e]">Phone Number</p><p className="text-[#1a1c1e]">+1 (540) 600-4900</p></div></div>
              <div className="flex gap-4"><span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#cee5ff] text-[#1f4a6c]"><Mail size={18} /></span><div><p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#42474e]">Email Support</p>              <p className="text-[#1a1c1e]">info@brisksestimation.com</p></div></div>
            </div>

            <div className="soft-card mt-8 overflow-hidden rounded-xl bg-white p-2">
              <Image src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" alt="Map preview" width={1200} height={640} className="h-48 w-full rounded-lg object-cover" />
              <button type="button" className="mt-3 rounded-lg border border-[#c2c7ce] px-3 py-2 text-[13px] font-semibold text-[#00263f]">View on Google Maps</button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f3f3f6] px-6 py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center">
            <h2 className="text-5xl font-bold text-[#00263f]">Frequently Asked Questions</h2>
            <p className="mt-3 text-[#42474e]">Common questions related to estimate scope, payment, and delivery.</p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl space-y-4">
            {faqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <article key={faq.q} className="overflow-hidden rounded-xl border border-[#e2e2e5] bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left"
                  >
                    <span className="text-[22px] font-semibold text-[#00263f]">{faq.q}</span>
                    <ChevronDown className={`transition-transform ${open ? "rotate-180" : ""}`} size={20} />
                  </button>
                  {open && <p className="border-t border-[#e2e2e5] px-6 py-4 text-[#42474e]">{faq.a}</p>}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

