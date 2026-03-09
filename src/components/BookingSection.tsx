"use client";

import { useState } from "react";

const timeSlots = [
  { id: "b1", date: "Tue 11 Mar", time: "09:00", type: "15-min Discovery Call" },
  { id: "b2", date: "Tue 11 Mar", time: "10:00", type: "50-min Session" },
  { id: "b5", date: "Wed 12 Mar", time: "11:00", type: "50-min Session" },
  { id: "b6", date: "Thu 13 Mar", time: "09:00", type: "15-min Discovery Call" },
  { id: "b7", date: "Thu 13 Mar", time: "14:00", type: "50-min Session" },
  { id: "b8", date: "Fri 14 Mar", time: "10:00", type: "15-min Discovery Call" },
];

type Step = "slots" | "form" | "confirm";

export default function BookingSection() {
  const [step, setStep] = useState<Step>("slots");
  const [selectedSlot, setSelectedSlot] = useState<(typeof timeSlots)[0] | null>(null);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    challenge: "", language: "en", format: "either", insurance: "",
  });
  const [loading, setLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState("");

  const handleBook = async () => {
    if (!selectedSlot) return;
    setLoading(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, slotId: selectedSlot.id }),
      });
      const data = await res.json();
      setAiSuggestion(data.aiMessage || "");
      setStep("confirm");
      if (typeof window !== "undefined" && (window as any).fbq) (window as any).fbq("track", "Lead");
      if (typeof window !== "undefined" && (window as any).gtag) (window as any).gtag("event", "conversion", { send_to: "GA_MEASUREMENT_ID/CONVERSION_LABEL" });
    } finally {
      setLoading(false);
    }
  };

  const field = (key: keyof typeof formData, label: string, type = "text", placeholder = "") => (
    <div>
      <label className="block font-sans text-xs text-[#5A5A5A] mb-1.5">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={formData[key]}
        onChange={(e) => setFormData((f) => ({ ...f, [key]: e.target.value }))}
        className="w-full border border-[#E0D8CE] rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-[#7C9A7E] bg-[#F7F3EE]"
      />
    </div>
  );

  if (step === "confirm") {
    return (
      <section id="book" className="py-16 md:py-24 bg-[#F7F3EE]">
        <div className="max-w-2xl mx-auto px-5 sm:px-6 text-center">
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm">
            <span className="text-5xl block mb-6">🌿</span>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2C2C2C] mb-4">Your session is confirmed.</h2>
            <p className="font-sans text-[#5A5A5A] mb-6">
              A confirmation email is on its way. I look forward to meeting you, <strong>{formData.firstName}</strong>.
            </p>
            {aiSuggestion && (
              <div className="bg-[#F7F3EE] rounded-2xl p-5 text-left mb-6">
                <p className="font-sans text-xs text-[#7C9A7E] uppercase tracking-wide mb-2">A note before we meet</p>
                <p className="font-sans text-sm text-[#5A5A5A] italic leading-relaxed">{aiSuggestion}</p>
              </div>
            )}
            <p className="font-sans text-sm text-[#8B8279]">
              {selectedSlot?.date} · {selectedSlot?.time} · {selectedSlot?.type}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="book" className="py-16 md:py-24 bg-[#F7F3EE]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-center mb-10 md:mb-12">
          <p className="font-sans text-xs sm:text-sm uppercase tracking-widest text-[#7C9A7E] mb-3">Book an Appointment</p>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#2C2C2C]">
            {step === "slots" ? "Choose a time that works for you" : "A little about you"}
          </h2>
          <p className="mt-3 font-sans text-[#5A5A5A] text-sm">
            Don&rsquo;t see a suitable time? <a href="#contact" className="underline text-[#7C9A7E]">Contact me directly</a> — I keep extra availability.
          </p>
        </div>

        {step === "slots" && (
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {timeSlots.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => { setSelectedSlot(slot); setStep("form"); }}
                  className="bg-white rounded-2xl p-4 sm:p-5 text-left hover:border-[#7C9A7E] border-2 border-transparent hover:shadow-md transition-all group focus:outline-none focus:border-[#7C9A7E]"
                >
                  <p className="font-sans text-xs text-[#7C9A7E] uppercase tracking-wide mb-1 leading-tight">{slot.type}</p>
                  <p className="font-serif text-lg text-[#2C2C2C]">{slot.time}</p>
                  <p className="font-sans text-xs text-[#8B8279] mt-0.5">{slot.date}</p>
                  <p className="font-sans text-xs text-[#7C9A7E] mt-3 group-hover:underline">Select →</p>
                </button>
              ))}
            </div>
            <p className="text-center mt-5 font-sans text-xs text-[#8B8279]">Showing next available slots · All times CET</p>
          </div>
        )}

        {step === "form" && selectedSlot && (
          <div className="max-w-2xl mx-auto">
            {/* Selected slot bar */}
            <div className="bg-[#4E6E50] text-white rounded-2xl px-5 py-4 mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="font-sans text-xs text-[#A8C5AA] uppercase tracking-wide">Selected</p>
                <p className="font-serif text-base sm:text-lg">{selectedSlot.date} · {selectedSlot.time}</p>
                <p className="font-sans text-sm text-[#C5DCC6]">{selectedSlot.type}</p>
              </div>
              <button onClick={() => setStep("slots")} className="font-sans text-xs text-[#A8C5AA] hover:text-white underline flex-shrink-0">
                Change
              </button>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {field("firstName", "First Name *", "text", "Your first name")}
                {field("lastName", "Last Name *", "text", "Your last name")}
              </div>
              {field("email", "Email *", "email", "your@email.com")}
              {field("phone", "Phone (optional)", "tel", "+41 79...")}

              <div>
                <label className="block font-sans text-xs text-[#5A5A5A] mb-1.5">What brings you here? (optional)</label>
                <textarea
                  rows={3}
                  placeholder="Feel free to share as much or as little as you like..."
                  value={formData.challenge}
                  onChange={(e) => setFormData((f) => ({ ...f, challenge: e.target.value }))}
                  className="w-full border border-[#E0D8CE] rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-[#7C9A7E] bg-[#F7F3EE] resize-none"
                />
              </div>

              {/* 3 selects — stacked on mobile, row on sm+ */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { key: "language", label: "Language", opts: [["en", "English"], ["fr", "French"], ["nl", "Dutch"]] },
                  { key: "format", label: "Format", opts: [["either", "Either"], ["in-person", "In-person"], ["remote", "Remote"]] },
                ].map(({ key, label, opts }) => (
                  <div key={key}>
                    <label className="block font-sans text-xs text-[#5A5A5A] mb-1.5">{label}</label>
                    <select
                      value={formData[key as keyof typeof formData]}
                      onChange={(e) => setFormData((f) => ({ ...f, [key]: e.target.value }))}
                      className="w-full border border-[#E0D8CE] rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-[#7C9A7E] bg-[#F7F3EE]"
                    >
                      {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </select>
                  </div>
                ))}
                <div>
                  <label className="block font-sans text-xs text-[#5A5A5A] mb-1.5">Insurance</label>
                  <input
                    type="text"
                    placeholder="e.g. Cigna, UNSMIS"
                    value={formData.insurance}
                    onChange={(e) => setFormData((f) => ({ ...f, insurance: e.target.value }))}
                    className="w-full border border-[#E0D8CE] rounded-xl px-4 py-3 font-sans text-sm focus:outline-none focus:border-[#7C9A7E] bg-[#F7F3EE]"
                  />
                </div>
              </div>

              <button
                onClick={handleBook}
                disabled={loading || !formData.firstName || !formData.email}
                className="w-full bg-[#7C9A7E] hover:bg-[#4E6E50] disabled:opacity-50 text-white font-sans px-8 py-4 rounded-full transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-[#4E6E50] focus:ring-offset-2"
              >
                {loading ? "Confirming…" : "Confirm Appointment"}
              </button>
              <p className="font-sans text-xs text-center text-[#8B8279]">Your information is handled with full confidentiality.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
