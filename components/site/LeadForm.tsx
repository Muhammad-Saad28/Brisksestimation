"use client";

import { useState } from "react";
import type { FormEvent } from "react";

interface Props {
  variant?: "hero" | "contact";
}

export default function SiteLeadForm({ variant = "hero" }: Props) {
  const [data, setData] = useState({ name: "", email: "", phone: "", projectType: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setData((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!data.name || !data.email || !data.message) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name, email: data.email, phone: data.phone, subject: data.projectType || "General Inquiry", message: data.message }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setData({ name: "", email: "", phone: "", projectType: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputClass = variant === "hero"
    ? "h-12 rounded-lg bg-white/10 border border-white/20 px-3 text-white placeholder:text-blue-200/60 text-sm w-full"
    : "h-12 rounded-lg border border-gray-200 px-4 text-sm w-full";
  const selectClass = variant === "hero"
    ? "h-12 rounded-lg bg-white/10 border border-white/20 px-3 text-white text-sm w-full"
    : "h-12 rounded-lg border border-gray-200 px-4 text-sm w-full";
  const textareaClass = variant === "hero"
    ? "w-full min-h-24 rounded-lg bg-white/10 border border-white/20 px-3 py-3 text-white placeholder:text-blue-200/60 text-sm"
    : "w-full min-h-28 rounded-lg border border-gray-200 px-4 py-3 text-sm";
  const btnClass = "w-full h-12 rounded-lg bg-orange-500 text-[14px] font-bold text-white hover:bg-orange-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed";

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <p className="text-lg font-bold text-green-700">Thanks for reaching out!</p>
        <p className="mt-2 text-sm text-green-600">We&rsquo;ll get back to you within a few hours.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input className={inputClass} placeholder="Full Name" value={data.name} onChange={update("name")} required />
        <input className={inputClass} type="email" placeholder="Email Address" value={data.email} onChange={update("email")} required />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input className={inputClass} placeholder="Phone Number" value={data.phone} onChange={update("phone")} />
        <select className={selectClass} value={data.projectType} onChange={update("projectType")}>
          <option value="">Project Type</option>
          <option value="Residential">Residential</option>
          <option value="Commercial">Commercial</option>
          <option value="Industrial">Industrial</option>
          <option value="Civil">Civil</option>
        </select>
      </div>
      <textarea className={textareaClass} placeholder="Tell us about your project..." value={data.message} onChange={update("message")} required />
      {status === "error" && <p className="text-sm text-red-400">Something went wrong. Please try again or email us directly.</p>}
      <button type="submit" disabled={status === "submitting"} className={btnClass}>
        {status === "submitting" ? "Submitting..." : variant === "hero" ? "Submit Request" : "Send Message"}
      </button>
    </form>
  );
}

