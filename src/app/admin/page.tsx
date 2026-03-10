"use client";

import { useState, useEffect } from "react";
import { Lead, Campaign } from "@/lib/types";

type Tab = "overview" | "leads" | "campaigns" | "automation";

const statusColors: Record<string, string> = {
  new: "bg-blue-100 text-blue-700",
  qualified: "bg-green-100 text-green-700",
  unqualified: "bg-gray-100 text-gray-500",
  contacted: "bg-yellow-100 text-yellow-700",
  converted: "bg-emerald-100 text-emerald-700",
  lost: "bg-red-100 text-red-500",
};

const sourceIcons: Record<string, string> = {
  google_ads: "🔍",
  meta_ads: "📘",
  referral: "🤝",
  website: "🌐",
  organic: "🌱",
};

function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    setSubmitting(false);
    if (res.ok) {
      onSuccess();
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EE] flex items-center justify-center px-5">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8">
        <div className="text-center mb-8">
          <p className="font-serif text-2xl text-[#2C2C2C]">An Cuypers</p>
          <p className="text-sm text-[#8B8279] mt-1">Admin Dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-[#8B8279] mb-1.5 font-sans">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-[#E0D8CE] rounded-xl px-4 py-3 text-sm font-sans text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#7C9A7E]"
              placeholder="an cuypers"
              required
              autoFocus
            />
          </div>
          <div>
            <label className="block text-xs text-[#8B8279] mb-1.5 font-sans">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#E0D8CE] rounded-xl px-4 py-3 text-sm font-sans text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-[#7C9A7E]"
              placeholder="••••••••"
              required
            />
          </div>
          {error && (
            <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#7C9A7E] hover:bg-[#4E6E50] text-white font-sans py-3 rounded-xl text-sm transition-colors disabled:opacity-60"
          >
            {submitting ? "Signing in…" : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null); // null = checking
  const [tab, setTab] = useState<Tab>("overview");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    setLoading(true);
    Promise.all([
      fetch("/api/leads").then((r) => r.json()),
      fetch("/api/campaigns").then((r) => r.json()),
    ]).then(([l, c]) => {
      setLeads(Array.isArray(l) ? l : []);
      setCampaigns(Array.isArray(c) ? c : []);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetch("/api/admin/verify").then((r) => {
      if (r.ok) {
        setAuthenticated(true);
        loadData();
      } else {
        setAuthenticated(false);
        setLoading(false);
      }
    });
  }, []);

  const handleLoginSuccess = () => {
    setAuthenticated(true);
    loadData();
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setLeads([]);
    setCampaigns([]);
  };

  if (authenticated === null) {
    return (
      <div className="min-h-screen bg-[#F7F3EE] flex items-center justify-center">
        <p className="font-sans text-[#5A5A5A]">Checking session…</p>
      </div>
    );
  }

  if (!authenticated) {
    return <LoginForm onSuccess={handleLoginSuccess} />;
  }

  const updateStatus = async (id: string, status: Lead["status"]) => {
    const updated = await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    }).then((r) => r.json());
    setLeads((prev) => prev.map((l) => (l.id === id ? updated : l)));
    if (selectedLead?.id === id) setSelectedLead(updated);
  };

  // Metrics
  const totalLeads = leads.length;
  const qualified = leads.filter((l) => l.status === "qualified").length;
  const avgScore = leads.length
    ? Math.round(leads.reduce((a, b) => a + b.score, 0) / leads.length)
    : 0;
  const totalCampaignLeads = campaigns.reduce((a, c) => a + c.leads, 0);
  const totalSpend = campaigns.reduce((a, c) => a + c.spent, 0);
  const costPerLead = totalCampaignLeads ? Math.round(totalSpend / totalCampaignLeads) : 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F3EE] flex items-center justify-center">
        <p className="font-sans text-[#5A5A5A]">Loading dashboard…</p>
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-[#F7F3EE] font-sans">
      {/* Header */}
      <header className="bg-[#2C2C2C] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="font-serif text-lg">An Cuypers</span>
          <span className="text-[#7C9A7E] text-sm">Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="/" className="text-sm text-[#A0A0A0] hover:text-white transition-colors">
            ← View Website
          </a>
          <button
            onClick={handleLogout}
            className="text-sm text-[#A0A0A0] hover:text-white transition-colors border border-[#4C4C4C] hover:border-[#7C9A7E] px-3 py-1.5 rounded-lg"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Tab bar */}
      <div className="bg-white border-b border-[#E0D8CE] px-6">
        <div className="flex gap-0 max-w-6xl mx-auto">
          {(["overview", "leads", "campaigns", "automation"] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-4 text-sm capitalize border-b-2 transition-colors ${
                tab === t
                  ? "border-[#7C9A7E] text-[#4E6E50] font-medium"
                  : "border-transparent text-[#8B8279] hover:text-[#2C2C2C]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* ── OVERVIEW ── */}
        {tab === "overview" && (
          <div className="space-y-8">
            <h1 className="text-2xl font-serif text-[#2C2C2C]">Dashboard Overview</h1>

            {/* KPI cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Inquiries", value: totalLeads, icon: "👥", color: "bg-white" },
                { label: "Qualified Leads", value: qualified, icon: "✅", color: "bg-[#E8F0E9]" },
                { label: "Avg Fit Score", value: `${avgScore}/100`, icon: "🎯", color: "bg-white" },
                { label: "Cost per Lead", value: `CHF ${costPerLead}`, icon: "💰", color: "bg-white" },
              ].map((kpi) => (
                <div key={kpi.label} className={`${kpi.color} rounded-2xl p-5 shadow-sm`}>
                  <span className="text-2xl block mb-2">{kpi.icon}</span>
                  <p className="text-2xl font-serif text-[#2C2C2C]">{kpi.value}</p>
                  <p className="text-xs text-[#8B8279] mt-1">{kpi.label}</p>
                </div>
              ))}
            </div>

            {/* Recent leads */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E0D8CE] flex items-center justify-between">
                <h2 className="font-serif text-lg text-[#2C2C2C]">Recent Inquiries</h2>
                <button
                  onClick={() => setTab("leads")}
                  className="text-xs text-[#7C9A7E] hover:underline"
                >
                  View all
                </button>
              </div>
              <div className="divide-y divide-[#F7F3EE]">
                {leads.slice(0, 5).map((lead) => (
                  <div
                    key={lead.id}
                    className="px-6 py-4 flex items-center gap-4 hover:bg-[#F7F3EE] cursor-pointer"
                    onClick={() => { setSelectedLead(lead); setTab("leads"); }}
                  >
                    <div className="w-9 h-9 rounded-full bg-[#A8C5AA] flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                      {lead.firstName[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#2C2C2C] truncate">
                        {lead.firstName} {lead.lastName}
                      </p>
                      <p className="text-xs text-[#8B8279] truncate">
                        {lead.company || lead.email}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-lg" title={lead.source}>
                        {sourceIcons[lead.source]}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[lead.status]}`}>
                        {lead.status}
                      </span>
                      <span className="text-sm font-medium text-[#4E6E50]">{lead.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Campaign summary */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E0D8CE]">
                <h2 className="font-serif text-lg text-[#2C2C2C]">Active Campaigns</h2>
              </div>
              <div className="divide-y divide-[#F7F3EE]">
                {campaigns.map((c) => (
                  <div key={c.id} className="px-6 py-4 grid grid-cols-5 gap-4 text-sm items-center">
                    <div className="col-span-2">
                      <p className="font-medium text-[#2C2C2C] text-sm">{c.name}</p>
                      <p className="text-xs text-[#7C9A7E] uppercase mt-0.5">
                        {c.platform === "google" ? "🔍 Google" : "📘 Meta"}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-[#2C2C2C]">CHF {c.spent}</p>
                      <p className="text-xs text-[#8B8279]">spent of {c.budget}</p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-[#2C2C2C]">{c.leads}</p>
                      <p className="text-xs text-[#8B8279]">leads</p>
                    </div>
                    <div className="text-center">
                      <p className="font-medium text-[#4E6E50]">
                        CHF {c.leads ? Math.round(c.spent / c.leads) : "—"}
                      </p>
                      <p className="text-xs text-[#8B8279]">CPL</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── LEADS ── */}
        {tab === "leads" && (
          <div className="flex gap-6">
            {/* Leads list */}
            <div className="flex-1 min-w-0 bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-[#E0D8CE]">
                <h2 className="font-serif text-lg text-[#2C2C2C]">All Inquiries ({leads.length})</h2>
              </div>
              <div className="divide-y divide-[#F7F3EE] overflow-auto max-h-[70vh]">
                {leads.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className={`px-5 py-4 flex items-start gap-3 cursor-pointer hover:bg-[#F7F3EE] transition-colors ${
                      selectedLead?.id === lead.id ? "bg-[#E8F0E9]" : ""
                    }`}
                  >
                    <div className="w-9 h-9 rounded-full bg-[#A8C5AA] flex items-center justify-center text-white text-sm font-medium flex-shrink-0 mt-0.5">
                      {lead.firstName[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-sm font-medium text-[#2C2C2C]">
                          {lead.firstName} {lead.lastName}
                        </p>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${statusColors[lead.status]}`}>
                          {lead.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#8B8279] truncate">{lead.company || lead.email}</p>
                      {lead.aiQualificationNotes && (
                        <p className="text-xs text-[#7C9A7E] italic mt-1 line-clamp-1">
                          AI: {lead.aiQualificationNotes}
                        </p>
                      )}
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="text-sm font-medium text-[#4E6E50]">{lead.score}</p>
                      <p className="text-xs text-[#8B8279]">{sourceIcons[lead.source]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Lead detail panel */}
            {selectedLead && (
              <div className="w-80 flex-shrink-0 bg-white rounded-2xl shadow-sm overflow-hidden max-h-[80vh] overflow-y-auto">
                <div className="p-5 border-b border-[#E0D8CE] flex items-center justify-between">
                  <h3 className="font-serif text-base text-[#2C2C2C]">
                    {selectedLead.firstName} {selectedLead.lastName}
                  </h3>
                  <button
                    onClick={() => setSelectedLead(null)}
                    className="text-[#8B8279] hover:text-[#2C2C2C] text-sm"
                  >
                    ✕
                  </button>
                </div>
                <div className="p-5 space-y-4 text-sm">
                  {/* Score bar */}
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-[#8B8279]">Fit Score</span>
                      <span className="text-xs font-medium text-[#4E6E50]">{selectedLead.score}/100</span>
                    </div>
                    <div className="w-full h-2 bg-[#F7F3EE] rounded-full">
                      <div
                        className="h-2 rounded-full bg-[#7C9A7E]"
                        style={{ width: `${selectedLead.score}%` }}
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-[#5A5A5A]">
                    <p><span className="text-[#8B8279]">Email: </span>{selectedLead.email}</p>
                    {selectedLead.phone && <p><span className="text-[#8B8279]">Phone: </span>{selectedLead.phone}</p>}
                    {selectedLead.company && <p><span className="text-[#8B8279]">Org: </span>{selectedLead.company}</p>}
                    {selectedLead.jobTitle && <p><span className="text-[#8B8279]">Title: </span>{selectedLead.jobTitle}</p>}
                    <p><span className="text-[#8B8279]">Source: </span>{sourceIcons[selectedLead.source]} {selectedLead.source.replace("_", " ")}</p>
                    {selectedLead.preferredLanguage && (
                      <p><span className="text-[#8B8279]">Language: </span>{selectedLead.preferredLanguage.toUpperCase()}</p>
                    )}
                    {selectedLead.sessionFormat && (
                      <p><span className="text-[#8B8279]">Format: </span>{selectedLead.sessionFormat}</p>
                    )}
                    {selectedLead.insuranceProvider && (
                      <p><span className="text-[#8B8279]">Insurance: </span>{selectedLead.insuranceProvider}</p>
                    )}
                    {selectedLead.utmCampaign && (
                      <p><span className="text-[#8B8279]">Campaign: </span>{selectedLead.utmCampaign}</p>
                    )}
                  </div>

                  {selectedLead.challenge && (
                    <div className="bg-[#F7F3EE] rounded-xl p-3">
                      <p className="text-xs text-[#7C9A7E] uppercase tracking-wide mb-1">What they shared</p>
                      <p className="text-xs text-[#5A5A5A] italic">{selectedLead.challenge}</p>
                    </div>
                  )}

                  {selectedLead.aiQualificationNotes && (
                    <div className="bg-[#E8F0E9] rounded-xl p-3">
                      <p className="text-xs text-[#4E6E50] uppercase tracking-wide mb-1">AI Assessment</p>
                      <p className="text-xs text-[#5A5A5A]">{selectedLead.aiQualificationNotes}</p>
                    </div>
                  )}

                  {selectedLead.suggestedBookingSlot && (
                    <div className="bg-[#FFF8F0] rounded-xl p-3">
                      <p className="text-xs text-[#C17A5A] uppercase tracking-wide mb-1">Suggested slot</p>
                      <p className="text-xs text-[#5A5A5A]">
                        {new Date(selectedLead.suggestedBookingSlot).toLocaleString()}
                      </p>
                    </div>
                  )}

                  {/* Status changer */}
                  <div>
                    <p className="text-xs text-[#8B8279] mb-2">Update status</p>
                    <div className="flex flex-wrap gap-1.5">
                      {(["new", "qualified", "contacted", "converted", "lost"] as Lead["status"][]).map((s) => (
                        <button
                          key={s}
                          onClick={() => updateStatus(selectedLead.id, s)}
                          className={`px-2.5 py-1 rounded-full text-xs transition-colors ${
                            selectedLead.status === s
                              ? statusColors[s] + " ring-1 ring-current"
                              : "bg-[#F7F3EE] text-[#5A5A5A] hover:bg-[#E0D8CE]"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-[#8B8279]">
                    Submitted {new Date(selectedLead.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── CAMPAIGNS ── */}
        {tab === "campaigns" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-serif text-[#2C2C2C]">Ad Campaigns</h1>
              <div className="flex gap-2">
                <span className="bg-[#E8F0E9] text-[#4E6E50] text-xs px-3 py-1.5 rounded-full font-medium">
                  🔍 Google Ads
                </span>
                <span className="bg-[#E8F2FF] text-blue-700 text-xs px-3 py-1.5 rounded-full font-medium">
                  📘 Meta Ads
                </span>
              </div>
            </div>

            <div className="grid gap-4">
              {campaigns.map((c) => {
                const cpl = c.leads ? Math.round(c.spent / c.leads) : null;
                const ctr = c.impressions ? ((c.clicks / c.impressions) * 100).toFixed(2) : "0";
                const convRate = c.clicks ? ((c.leads / c.clicks) * 100).toFixed(1) : "0";
                const budgetPct = Math.round((c.spent / c.budget) * 100);

                return (
                  <div key={c.id} className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="font-medium text-[#2C2C2C]">{c.name}</p>
                        <p className="text-xs text-[#7C9A7E] mt-0.5 uppercase tracking-wide">
                          {c.platform === "google" ? "🔍 Google Ads" : "📘 Meta Ads"} ·{" "}
                          <span className="text-green-600">● {c.status}</span>
                        </p>
                      </div>
                      <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full">
                        Active
                      </span>
                    </div>

                    {/* Budget progress */}
                    <div className="mb-5">
                      <div className="flex justify-between text-xs text-[#8B8279] mb-1.5">
                        <span>Budget usage</span>
                        <span>CHF {c.spent} / {c.budget} ({budgetPct}%)</span>
                      </div>
                      <div className="w-full h-2 bg-[#F7F3EE] rounded-full">
                        <div
                          className="h-2 rounded-full bg-[#7C9A7E]"
                          style={{ width: `${budgetPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-5 gap-4 text-center">
                      {[
                        { label: "Impressions", value: c.impressions.toLocaleString() },
                        { label: "Clicks", value: c.clicks.toLocaleString() },
                        { label: "CTR", value: `${ctr}%` },
                        { label: "Leads", value: c.leads },
                        { label: "Conv. Rate", value: `${convRate}%` },
                      ].map(({ label, value }) => (
                        <div key={label}>
                          <p className="text-lg font-serif text-[#2C2C2C]">{value}</p>
                          <p className="text-xs text-[#8B8279] mt-0.5">{label}</p>
                        </div>
                      ))}
                    </div>

                    {cpl && (
                      <div className="mt-4 pt-4 border-t border-[#F7F3EE] flex justify-between text-sm">
                        <span className="text-[#5A5A5A]">Cost per lead</span>
                        <span className="font-medium text-[#4E6E50]">CHF {cpl}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Integration guide */}
            <div className="bg-[#F7F3EE] border border-[#E0D8CE] rounded-2xl p-6">
              <h3 className="font-serif text-lg text-[#2C2C2C] mb-3">Connecting Real Campaigns</h3>
              <div className="grid md:grid-cols-2 gap-6 text-sm text-[#5A5A5A]">
                <div>
                  <p className="font-medium text-[#2C2C2C] mb-2">🔍 Google Ads</p>
                  <ol className="list-decimal list-inside space-y-1 text-xs">
                    <li>Replace <code className="bg-white px-1 rounded">GA_MEASUREMENT_ID</code> in layout.tsx</li>
                    <li>Add conversion label to booking confirmation</li>
                    <li>Set up Google Ads API credentials in <code className="bg-white px-1 rounded">.env.local</code></li>
                    <li>Target: "therapist Geneva", "burnout counselling", "UN staff mental health"</li>
                  </ol>
                </div>
                <div>
                  <p className="font-medium text-[#2C2C2C] mb-2">📘 Meta Ads</p>
                  <ol className="list-decimal list-inside space-y-1 text-xs">
                    <li>Replace <code className="bg-white px-1 rounded">PIXEL_ID</code> in layout.tsx</li>
                    <li>Lead event fires on booking confirmation automatically</li>
                    <li>Target: Location Geneva + interests in UN/NGO/humanitarian work</li>
                    <li>Custom audiences: website visitors, lookalikes from converted leads</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── AUTOMATION ── */}
        {tab === "automation" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-serif text-[#2C2C2C]">Automation Workflows</h1>

            <div className="grid gap-4">
              {[
                {
                  trigger: "New inquiry submitted",
                  action: "AI qualification runs automatically",
                  status: "active",
                  description:
                    "Every contact form or booking triggers an AI assessment via Claude. Score, status, and notes are saved instantly.",
                },
                {
                  trigger: "Booking confirmed",
                  action: "Email confirmation sent to client",
                  status: "active",
                  description:
                    "Client receives a warm, personalised confirmation email with session details. Includes AI-generated welcome note.",
                },
                {
                  trigger: "Score ≥ 80 (high-fit lead)",
                  action: "Priority notification to An",
                  status: "active",
                  description:
                    "When AI scores a lead ≥ 80, An receives an immediate notification so she can respond within 24 hours.",
                },
                {
                  trigger: "48h no response after contact",
                  action: "Automated follow-up email",
                  status: "ready",
                  description:
                    "If a qualified lead hasn't booked within 48 hours, a gentle follow-up email is sent automatically.",
                },
                {
                  trigger: "Session completed",
                  action: "Follow-up check-in after 48h",
                  status: "ready",
                  description:
                    "A warm check-in email is sent 48 hours after a session, inviting the client to rebook.",
                },
                {
                  trigger: "Google/Meta Ad click (gclid/fbclid)",
                  action: "UTM attribution tracked + conversion fired",
                  status: "active",
                  description:
                    "Ad click IDs are captured in the booking form, so you always know which campaign generated each lead.",
                },
              ].map((rule, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className={`w-2 h-2 rounded-full flex-shrink-0 ${
                            rule.status === "active" ? "bg-green-400" : "bg-yellow-400"
                          }`}
                        />
                        <p className="font-medium text-[#2C2C2C] text-sm">
                          {rule.trigger}
                        </p>
                        <span className="text-[#8B8279] text-sm">→</span>
                        <p className="text-[#4E6E50] text-sm font-medium">{rule.action}</p>
                      </div>
                      <p className="text-xs text-[#5A5A5A] ml-5 leading-relaxed">
                        {rule.description}
                      </p>
                    </div>
                    <span
                      className={`ml-4 text-xs px-2.5 py-1 rounded-full flex-shrink-0 ${
                        rule.status === "active"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {rule.status === "active" ? "✓ Active" : "⚙ Ready to enable"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Email template preview */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-serif text-lg text-[#2C2C2C] mb-4">Sample Confirmation Email</h3>
              <div className="border border-[#E0D8CE] rounded-xl p-5 bg-[#F7F3EE] text-sm text-[#5A5A5A] space-y-3">
                <p className="font-medium text-[#2C2C2C]">Subject: Your session is confirmed — An Cuypers</p>
                <p>Hi [First Name],</p>
                <p>
                  Thank you for reaching out. I&rsquo;m looking forward to our{" "}
                  <strong>[session type]</strong> on <strong>[date] at [time]</strong>.
                </p>
                <p className="italic text-[#7C9A7E]">
                  [AI-generated personalised note based on what they shared]
                </p>
                <p>
                  If you need to reschedule or have any questions before we meet, please
                  don&rsquo;t hesitate to reply to this email.
                </p>
                <p>With care,<br />An Cuypers</p>
                <p className="text-xs text-[#8B8279]">
                  Counselling & Psychotherapy · Servette, Geneva · Remote worldwide
                </p>
              </div>
              <p className="mt-3 text-xs text-[#8B8279]">
                Connect Resend.com or SendGrid to activate real email delivery — replace the comment in /api/book/route.ts.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
