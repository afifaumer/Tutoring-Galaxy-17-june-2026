import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, Users, Brain, TrendingUp, Shield, LogOut, Eye, EyeOff, Star } from "lucide-react";

type Lead = {
  id: number; name: string; email: string; phone: string | null;
  country: string | null; source: string; assessmentScore: number | null;
  message: string | null; createdAt: string;
};

type Assessment = {
  id: number; studentName: string; email: string; gssScore: number;
  starRating: string; academicScore: number; criticalThinkingScore: number;
  consistencyScore: number; creativityScore: number; communicationScore: number;
  careerRecommendations: string[]; createdAt: string;
};

const ADMIN_PIN = "TG2026";

export default function AdminPanel() {
  const [pin, setPin] = useState("");
  const [pinVisible, setPinVisible] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"overview" | "leads" | "assessments">("overview");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const login = async () => {
    if (pin !== ADMIN_PIN) { setError("Incorrect PIN. Try again."); return; }
    setLoading(true);
    try {
      const [leadsRes, assessRes] = await Promise.all([
        fetch(`/api/admin/leads?pin=${pin}`),
        fetch(`/api/admin/assessments?pin=${pin}`),
      ]);
      if (!leadsRes.ok || !assessRes.ok) throw new Error("API error");
      setLeads(await leadsRes.json());
      setAssessments(await assessRes.json());
      setAuthed(true);
      setError("");
    } catch {
      setError("Could not load data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const filteredLeads = leads.filter((l) =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.email.toLowerCase().includes(search.toLowerCase()) ||
    (l.country ?? "").toLowerCase().includes(search.toLowerCase())
  );

  const filteredAssessments = assessments.filter((a) =>
    a.studentName.toLowerCase().includes(search.toLowerCase()) ||
    a.email.toLowerCase().includes(search.toLowerCase())
  );

  const avgGSS = assessments.length
    ? Math.round(assessments.reduce((s, a) => s + a.gssScore, 0) / assessments.length)
    : 0;

  const countryBreakdown = leads.reduce<Record<string, number>>((acc, l) => {
    const c = l.country ?? "Unknown";
    acc[c] = (acc[c] ?? 0) + 1;
    return acc;
  }, {});

  const sourceBreakdown = leads.reduce<Record<string, number>>((acc, l) => {
    acc[l.source] = (acc[l.source] ?? 0) + 1;
    return acc;
  }, {});

  // ── Login screen ──────────────────────────────────────────────────────────
  if (!authed) {
    return (
      <div className="min-h-screen bg-primary flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-sm">
          <div className="flex flex-col items-center mb-6">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-3">
              <Shield className="w-7 h-7 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-primary">Admin Access</h1>
            <p className="text-sm text-muted-foreground">Tutoring Galaxy Dashboard</p>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Admin PIN</label>
            <div className="relative">
              <input
                type={pinVisible ? "text" : "password"}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && login()}
                placeholder="Enter PIN"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm pr-10 focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button onClick={() => setPinVisible(!pinVisible)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {pinVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
          <Button onClick={login} disabled={!pin || loading}
            className="w-full bg-primary text-white hover:bg-primary/90 rounded-xl font-bold">
            {loading ? "Loading..." : "Enter Dashboard"}
          </Button>
        </motion.div>
      </div>
    );
  }

  // ── Dashboard ─────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-white px-6 py-4 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-accent" />
            <span className="font-bold text-lg">Admin Dashboard</span>
            <span className="text-white/50 text-sm hidden md:block">Tutoring Galaxy</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="bg-white/10 border border-white/20 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none w-48"
              />
            </div>
            <button onClick={() => setAuthed(false)}
              className="text-white/60 hover:text-white flex items-center gap-1.5 text-sm transition-colors">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 border-b border-gray-200">
          {(["overview", "leads", "assessments"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2.5 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${tab === t ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-primary"}`}>
              {t}
              {t === "leads" && <span className="ml-2 bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full">{leads.length}</span>}
              {t === "assessments" && <span className="ml-2 bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full">{assessments.length}</span>}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* ── Overview ── */}
          {tab === "overview" && (
            <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { icon: Users, label: "Total Leads", value: leads.length, color: "text-blue-600 bg-blue-50" },
                  { icon: Brain, label: "Assessments", value: assessments.length, color: "text-violet-600 bg-violet-50" },
                  { icon: TrendingUp, label: "Avg GSS Score", value: avgGSS, color: "text-emerald-600 bg-emerald-50" },
                  { icon: Star, label: "Diamond Stars", value: assessments.filter(a => a.starRating === "Diamond").length, color: "text-yellow-600 bg-yellow-50" },
                ].map((card) => (
                  <div key={card.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <div className={`w-10 h-10 ${card.color} rounded-xl flex items-center justify-center mb-3`}>
                      <card.icon className="w-5 h-5" />
                    </div>
                    <p className="text-3xl font-bold text-primary mb-1">{card.value}</p>
                    <p className="text-xs text-muted-foreground">{card.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Leads by Country */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="font-bold text-primary mb-4">Leads by Country</h3>
                  <div className="space-y-3">
                    {Object.entries(countryBreakdown).sort(([, a], [, b]) => b - a).map(([country, count]) => (
                      <div key={country}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-gray-700">{country}</span>
                          <span className="text-muted-foreground">{count}</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="bg-primary rounded-full h-2 transition-all"
                            style={{ width: `${(count / leads.length) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                    {leads.length === 0 && <p className="text-sm text-muted-foreground">No leads yet</p>}
                  </div>
                </div>

                {/* Leads by Source */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="font-bold text-primary mb-4">Leads by Source</h3>
                  <div className="space-y-3">
                    {Object.entries(sourceBreakdown).sort(([, a], [, b]) => b - a).map(([source, count]) => (
                      <div key={source}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-gray-700 capitalize">{source.replace(/-/g, " ")}</span>
                          <span className="text-muted-foreground">{count}</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="bg-accent rounded-full h-2 transition-all"
                            style={{ width: `${(count / leads.length) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                    {leads.length === 0 && <p className="text-sm text-muted-foreground">No leads yet</p>}
                  </div>
                </div>

                {/* Star Rating distribution */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="font-bold text-primary mb-4">Star Rating Distribution</h3>
                  <div className="space-y-3">
                    {["Diamond", "Gold", "Silver", "Bronze", "Rising"].map((rating) => {
                      const count = assessments.filter(a => a.starRating === rating).length;
                      return (
                        <div key={rating}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="font-medium text-gray-700">{rating} Star</span>
                            <span className="text-muted-foreground">{count}</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div className="bg-violet-400 rounded-full h-2 transition-all"
                              style={{ width: assessments.length ? `${(count / assessments.length) * 100}%` : "0%" }} />
                          </div>
                        </div>
                      );
                    })}
                    {assessments.length === 0 && <p className="text-sm text-muted-foreground">No assessments yet</p>}
                  </div>
                </div>

                {/* Recent leads */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="font-bold text-primary mb-4">Recent Leads</h3>
                  <div className="space-y-3">
                    {leads.slice(0, 5).map((lead) => (
                      <div key={lead.id} className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-semibold text-gray-800">{lead.name}</p>
                          <p className="text-xs text-muted-foreground">{lead.country ?? "—"} · {lead.source.replace(/-/g, " ")}</p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(lead.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                        </span>
                      </div>
                    ))}
                    {leads.length === 0 && <p className="text-sm text-muted-foreground">No leads yet</p>}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── Leads Table ── */}
          {tab === "leads" && (
            <motion.div key="leads" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-bold text-primary">All Leads ({filteredLeads.length})</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        {["Name", "Email", "Phone", "Country", "Source", "Score", "Date"].map((h) => (
                          <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 font-medium text-gray-800">{lead.name}</td>
                          <td className="px-4 py-3 text-muted-foreground">{lead.email}</td>
                          <td className="px-4 py-3 text-muted-foreground">{lead.phone ?? "—"}</td>
                          <td className="px-4 py-3 text-muted-foreground">{lead.country ?? "—"}</td>
                          <td className="px-4 py-3">
                            <span className="bg-primary/8 text-primary text-xs px-2.5 py-1 rounded-full font-medium capitalize">
                              {lead.source.replace(/-/g, " ")}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-bold text-primary">{lead.assessmentScore ?? "—"}</td>
                          <td className="px-4 py-3 text-muted-foreground text-xs">
                            {new Date(lead.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "2-digit" })}
                          </td>
                        </tr>
                      ))}
                      {filteredLeads.length === 0 && (
                        <tr><td colSpan={7} className="text-center py-10 text-muted-foreground">No leads found</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── Assessments Table ── */}
          {tab === "assessments" && (
            <motion.div key="assessments" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                  <h3 className="font-bold text-primary">All Assessments ({filteredAssessments.length})</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-100">
                      <tr>
                        {["Student", "Email", "GSS", "Rating", "Academic", "Critical", "Consistency", "Creativity", "Comm.", "Date"].map((h) => (
                          <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {filteredAssessments.map((a) => (
                        <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-3 py-3 font-medium text-gray-800">{a.studentName}</td>
                          <td className="px-3 py-3 text-muted-foreground text-xs">{a.email}</td>
                          <td className="px-3 py-3 font-bold text-primary">{a.gssScore}</td>
                          <td className="px-3 py-3">
                            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                              a.starRating === "Diamond" ? "bg-violet-50 text-violet-700" :
                              a.starRating === "Gold" ? "bg-yellow-50 text-yellow-700" :
                              a.starRating === "Silver" ? "bg-gray-100 text-gray-700" :
                              a.starRating === "Bronze" ? "bg-amber-50 text-amber-700" :
                              "bg-blue-50 text-blue-700"
                            }`}>{a.starRating}</span>
                          </td>
                          <td className="px-3 py-3 text-muted-foreground">{Math.round(a.academicScore)}%</td>
                          <td className="px-3 py-3 text-muted-foreground">{Math.round(a.criticalThinkingScore)}%</td>
                          <td className="px-3 py-3 text-muted-foreground">{Math.round(a.consistencyScore)}%</td>
                          <td className="px-3 py-3 text-muted-foreground">{Math.round(a.creativityScore)}%</td>
                          <td className="px-3 py-3 text-muted-foreground">{Math.round(a.communicationScore)}%</td>
                          <td className="px-3 py-3 text-muted-foreground text-xs">
                            {new Date(a.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "2-digit" })}
                          </td>
                        </tr>
                      ))}
                      {filteredAssessments.length === 0 && (
                        <tr><td colSpan={10} className="text-center py-10 text-muted-foreground">No assessments found</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
