"use client";

import { useState } from "react";

export default function ContactSection() {
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#F7F3EE]">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
        {/* Left info */}
        <div>
          <p className="font-sans text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">
            Get in Touch
          </p>
          <h2 className="text-4xl font-serif text-[#2C2C2C] mb-6">
            You don&rsquo;t have to figure it out alone.
          </h2>
          <p className="font-sans text-[#5A5A5A] leading-relaxed mb-8">
            Whether you&rsquo;re ready to book or just exploring, I&rsquo;m here. Send me a message
            and I&rsquo;ll get back to you within 48 hours.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#A8C5AA] rounded-full flex items-center justify-center flex-shrink-0">
                📍
              </div>
              <div>
                <p className="font-sans text-sm font-medium text-[#2C2C2C]">Location</p>
                <p className="font-sans text-sm text-[#5A5A5A]">Servette – Genève, Switzerland</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#A8C5AA] rounded-full flex items-center justify-center flex-shrink-0">
                🌐
              </div>
              <div>
                <p className="font-sans text-sm font-medium text-[#2C2C2C]">Remote sessions</p>
                <p className="font-sans text-sm text-[#5A5A5A]">Available worldwide via secure video call</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#A8C5AA] rounded-full flex items-center justify-center flex-shrink-0">
                💬
              </div>
              <div>
                <p className="font-sans text-sm font-medium text-[#2C2C2C]">Languages</p>
                <p className="font-sans text-sm text-[#5A5A5A]">English · French · Dutch (Flemish)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl p-8 shadow-sm">
          {sent ? (
            <div className="text-center py-8">
              <span className="text-4xl block mb-4">🌿</span>
              <h3 className="font-serif text-2xl text-[#2C2C2C] mb-2">Thank you.</h3>
              <p className="font-sans text-[#5A5A5A]">
                I&rsquo;ll be in touch within 48 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { key: "fullName", label: "Full Name", type: "text", required: true },
                { key: "email", label: "Email Address", type: "email", required: true },
                { key: "phone", label: "Phone Number", type: "tel", required: false },
              ].map(({ key, label, type, required }) => (
                <div key={key}>
                  <label className="block font-sans text-xs text-[#5A5A5A] mb-1.5">
                    {label} {required && "*"}
                  </label>
                  <input
                    type={type}
                    required={required}
                    value={form[key as keyof typeof form]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    className="w-full border border-[#E0D8CE] rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-[#7C9A7E] bg-[#F7F3EE]"
                  />
                </div>
              ))}
              <div>
                <label className="block font-sans text-xs text-[#5A5A5A] mb-1.5">Message</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full border border-[#E0D8CE] rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-[#7C9A7E] bg-[#F7F3EE] resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#7C9A7E] hover:bg-[#4E6E50] disabled:opacity-50 text-white font-sans px-8 py-4 rounded-full transition-colors text-sm"
              >
                {loading ? "Sending…" : "Send Message"}
              </button>
              <p className="font-sans text-xs text-center text-[#8B8279]">
                Your message is confidential. I respond within 48 hours.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
