"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";

const PROJECT_TYPES = [
  "Residential — Single Family", "Residential — Multi Family",
  "Commercial — Office / Retail", "Commercial — Hotel / Hospitality",
  "Industrial — Warehouse", "Industrial — Manufacturing",
  "Renovation / Remodel", "Tenant Improvement", "Other",
];

const TRADES = [
  "General / All Trades", "Concrete", "Masonry", "Metals / Steel",
  "Framing / Lumber", "Drywall / Interior", "Roofing", "Electrical",
  "Plumbing", "HVAC / Mechanical", "Fire Protection",
  "Sitework / Earthwork", "MEP (Combined)", "Other",
];

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada",
  "New Hampshire","New Jersey","New Mexico","New York","North Carolina",
  "North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island",
  "South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont",
  "Virginia","Washington","West Virginia","Wisconsin","Wyoming",
];

export default function GetEstimatePage() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({
    projectType: "", tradeType: "", projectSize: "", projectState: "",
    turnaround: "Standard (24-48 hours)",
    fullName: "", email: "", phone: "", company: "", notes: "",
  });

  const update = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));
  const canAdvance = () => {
    if (step === 1) return form.projectType && form.tradeType && form.projectState;
    if (step === 2) return form.fullName && form.email && form.phone;
    return false;
  };

  const handleSubmit = () => {
    if (!canAdvance()) return;
    const subject = `Estimate Request - ${form.fullName} - ${form.company || "N/A"}`;
    const body = `Project Details:\nType: ${form.projectType}\nTrade: ${form.tradeType}\nSize: ${form.projectSize}\nState: ${form.projectState}\nTurnaround: ${form.turnaround}\n\nContact Info:\nName: ${form.fullName}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company || "N/A"}\n\nNotes:\n${form.notes || "None"}\n\n---\nIMPORTANT: Please attach your PDF plans to this email before sending!`;
    window.location.href = `mailto:info@brisksestimation.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("success");
  };

  if (status === "success") {
    return (
      <main>
        <section className="bg-[#00263f] pt-32 pb-16" />
        <section className="py-20 bg-white">
          <div className="mx-auto max-w-lg px-6 text-center">
            <div className="h-16 w-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6"><CheckCircle2 className="h-8 w-8 text-green-600" /></div>
            <h1 className="font-bold text-2xl text-[#00263f] mb-3">Estimate Request Received!</h1>
            <p className="text-gray-600 mb-2">Thank you, <strong>{form.fullName}</strong>. A certified estimator will review your project and send a fixed-price quote to <strong>{form.email}</strong> within <strong>60 minutes</strong>.</p>
            <p className="text-gray-500 text-sm mb-8">If you don&apos;t hear from us within 1 hour during business hours (Mon-Fri 8 AM – 6 PM EST), please check your spam folder or contact us directly.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://wa.me/15406004900" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003457] transition-colors"><MessageCircle className="h-4 w-4" /> WhatsApp Us</a>
              <a href="/" className="inline-flex items-center gap-2 rounded-xl border-2 border-orange-500 px-6 py-3 text-sm font-semibold text-orange-600 hover:bg-orange-50 transition-colors">Back to Home</a>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="bg-[#00263f] pt-32 pb-12 md:pt-36 md:pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(252,170,70,0.08),_transparent_50%)] pointer-events-none" />
        <div className="mx-auto max-w-[1200px] px-6 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 text-white text-[10px] uppercase tracking-[0.24em] px-3 py-1.5 rounded-full mb-6">Get Started</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 max-w-2xl mx-auto">Get a <span className="text-gradient-orange">Quick Quote</span></h1>
          <p className="text-gray-400 max-w-xl mx-auto">Fill out the form below to generate an email template. Attach your plans there and well send a quote within 60 minutes.</p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gray-50">
        <div className="mx-auto max-w-3xl px-6">
          <div className="flex items-center gap-1 mb-10">{ [1,2].map((s) => (
            <div key={s} className="flex-1"><div className={`h-2 rounded-full transition-colors ${s <= step ? "bg-orange-500" : "bg-gray-200"}`} /></div>
          ))}</div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 md:p-10">
            {step === 1 && (
              <div className="space-y-6">
                <div><h2 className="font-bold text-xl text-[#00263f] mb-1">Project Information</h2><p className="text-gray-500 text-sm">Tell us about your project so we can assign the right estimator.</p></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div><label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Project Type *</label>
                    <select value={form.projectType} onChange={(e) => update("projectType", e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
                      <option value="">Select project type</option>{PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
                  <div><label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Trade / Division *</label>
                    <select value={form.tradeType} onChange={(e) => update("tradeType", e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
                      <option value="">Select trade</option>{TRADES.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
                  <div><label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Project Size (sq ft)</label>
                    <input type="text" placeholder="e.g. 15,000 sq ft" value={form.projectSize} onChange={(e) => update("projectSize", e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" /></div>
                  <div><label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Project State *</label>
                    <select value={form.projectState} onChange={(e) => update("projectState", e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
                      <option value="">Select state</option>{US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}</select></div>
                </div>
                <div><label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Turnaround</label>
                  <select value={form.turnaround} onChange={(e) => update("turnaround", e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500">
                    <option>Standard (24-48 hours)</option><option>Rush — Same Day (additional fee)</option><option>Flexible — No deadline</option></select></div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div><h2 className="font-bold text-xl text-[#00263f] mb-1">Your Contact Details</h2><p className="text-gray-500 text-sm">We&apos;ll email your quote and estimate to the address below.</p></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div><label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Full Name *</label>
                    <input type="text" placeholder="John Doe" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" /></div>
                  <div><label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Company Name</label>
                    <input type="text" placeholder="Your Company LLC" value={form.company} onChange={(e) => update("company", e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" /></div>
                  <div><label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Email Address *</label>
                    <input type="email" placeholder="john@company.com" value={form.email} onChange={(e) => update("email", e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" /></div>
                  <div><label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Phone Number *</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={(e) => update("phone", e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" /></div>
                </div>
                <div><label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Additional Notes</label>
                  <textarea rows={4} placeholder="Any special requirements, scope clarifications, or questions..." value={form.notes} onChange={(e) => update("notes", e.target.value)} className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none" /></div>
              </div>
            )}

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
              {step > 1 ? (
                <button onClick={() => { setStep(step - 1); setStatus("idle"); }} className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 font-medium text-sm transition-colors">
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
              ) : <div />}
              {step < 2 ? (
                <button onClick={() => canAdvance() && setStep(step + 1)} disabled={!canAdvance()} className="inline-flex items-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003457] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">Next Step <ArrowRight className="h-4 w-4" /></button>
              ) : (
                <button onClick={handleSubmit} disabled={!canAdvance()} className="inline-flex items-center gap-2 rounded-xl bg-[#00263f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#003457] transition-colors disabled:opacity-50 disabled:cursor-not-allowed">Draft Email <ArrowRight className="h-4 w-4" /></button>
              )}
            </div>

            <div className="flex justify-center gap-6 mt-6 text-xs text-gray-400">
              <span className={step >= 1 ? "text-orange-500 font-medium" : ""}>1. Project</span>
              <span className={step >= 2 ? "text-orange-500 font-medium" : ""}>2. Contact</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
