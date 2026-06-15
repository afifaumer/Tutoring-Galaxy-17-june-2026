import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Star, TrendingUp, BookOpen, Trophy, ArrowRight, Brain, ChevronDown, ChevronUp } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Link } from "wouter";
import { useBooking } from "@/contexts/BookingContext";

type AssessmentResult = {
  id: number;
  studentName: string;
  email: string;
  gssScore: number;
  academicScore: number;
  criticalThinkingScore: number;
  consistencyScore: number;
  creativityScore: number;
  communicationScore: number;
  careerRecommendations: string[];
  starRating: string;
  regionalRank: string | null;
  createdAt: string;
};

const starColors: Record<string, string> = {
  Diamond: "text-violet-600 bg-violet-50 border-violet-200",
  Gold: "text-yellow-600 bg-yellow-50 border-yellow-200",
  Silver: "text-gray-600 bg-gray-50 border-gray-200",
  Bronze: "text-amber-700 bg-amber-50 border-amber-200",
  Rising: "text-blue-600 bg-blue-50 border-blue-200",
};

export default function ParentDashboard() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [results, setResults] = useState<AssessmentResult[] | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);
  const { openBooking } = useBooking();

  const lookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) { setError("Please enter a valid email address."); return; }
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`/api/assessments?email=${encodeURIComponent(email.trim())}`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setResults(data);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Parent Portal</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Parent Dashboard</h1>
            <p className="text-white/70 text-lg max-w-xl">
              Track your child's assessment history, skill progress, and career recommendations.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        {/* Email Lookup */}
        {!results && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <Search className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-primary">Find Assessment Results</h2>
            </div>
            <p className="text-muted-foreground text-sm mb-6">Enter the email address used during the assessment to view results.</p>
            <form onSubmit={lookup} className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@email.com"
                className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <Button type="submit" disabled={loading} className="bg-primary text-white hover:bg-primary/90 rounded-xl px-6 font-bold">
                {loading ? "Searching..." : "Search"}
              </Button>
            </form>
            {error && <p className="text-red-500 text-sm mt-3">{error}</p>}

            <div className="mt-8 bg-primary/5 rounded-2xl p-5">
              <p className="text-sm font-semibold text-primary mb-3">What you can view:</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "📊", label: "GSS Score history" },
                  { icon: "🧠", label: "Skill breakdown radar" },
                  { icon: "📈", label: "Progress over time" },
                  { icon: "🎯", label: "Career recommendations" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 text-sm text-gray-700">
                    <span>{item.icon}</span> {item.label}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence>
          {results !== null && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              {results.length === 0 ? (
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center">
                  <p className="text-5xl mb-4">🔍</p>
                  <h3 className="text-xl font-bold text-primary mb-2">No Results Found</h3>
                  <p className="text-muted-foreground mb-6">No assessments found for <strong>{email}</strong>.</p>
                  <div className="flex gap-3 justify-center">
                    <Button onClick={() => setResults(null)} variant="outline" className="rounded-xl border-primary text-primary">
                      Try Another Email
                    </Button>
                    <Button asChild className="bg-primary text-white rounded-xl">
                      <Link href="/assessment">Take Assessment</Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Student summary */}
                  <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 mb-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h2 className="text-xl font-bold text-primary">{results[0].studentName}</h2>
                        <p className="text-sm text-muted-foreground">{email}</p>
                      </div>
                      <Button onClick={() => setResults(null)} variant="ghost" size="sm" className="text-xs text-muted-foreground">
                        Change Email
                      </Button>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-gray-50 rounded-2xl p-4 text-center">
                        <p className="text-3xl font-bold text-primary">{results.length}</p>
                        <p className="text-xs text-muted-foreground">Assessments</p>
                      </div>
                      <div className="bg-gray-50 rounded-2xl p-4 text-center">
                        <p className="text-3xl font-bold text-primary">{results[results.length - 1].gssScore}</p>
                        <p className="text-xs text-muted-foreground">Latest GSS</p>
                      </div>
                      <div className="bg-gray-50 rounded-2xl p-4 text-center">
                        <p className="text-xl font-bold text-primary">{results[results.length - 1].starRating}</p>
                        <p className="text-xs text-muted-foreground">Star Rating</p>
                      </div>
                    </div>
                  </div>

                  {/* Progress chart (if multiple) */}
                  {results.length > 1 && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
                      <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5" /> GSS Score Progress
                      </h3>
                      <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={results.map((r, i) => ({ attempt: `Attempt ${i + 1}`, score: r.gssScore }))}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                            <XAxis dataKey="attempt" tick={{ fontSize: 11 }} />
                            <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                            <Tooltip />
                            <Line type="monotone" dataKey="score" stroke="#071A52" strokeWidth={3} dot={{ fill: "#071A52", r: 5 }} />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}

                  {/* Assessment cards */}
                  <div className="space-y-4">
                    {[...results].reverse().map((r, idx) => {
                      const isLatest = idx === 0;
                      const isExpanded = expanded === r.id;
                      const radarData = [
                        { subject: "Academic", score: Math.round(r.academicScore) },
                        { subject: "Critical Thinking", score: Math.round(r.criticalThinkingScore) },
                        { subject: "Consistency", score: Math.round(r.consistencyScore) },
                        { subject: "Creativity", score: Math.round(r.creativityScore) },
                        { subject: "Communication", score: Math.round(r.communicationScore) },
                      ];

                      return (
                        <motion.div key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                          className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                          <div className="p-5">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                {isLatest && <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full">Latest</span>}
                                <span className="text-sm text-muted-foreground">
                                  {new Date(r.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                                </span>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className={`inline-flex items-center gap-1.5 border px-3 py-1 rounded-full text-xs font-semibold ${starColors[r.starRating] ?? "text-gray-600 bg-gray-50"}`}>
                                  <Star className="w-3 h-3" /> {r.starRating}
                                </div>
                                <button onClick={() => setExpanded(isExpanded ? null : r.id)}
                                  className="text-muted-foreground hover:text-primary transition-colors">
                                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                </button>
                              </div>
                            </div>

                            <div className="flex items-center gap-6 mt-4">
                              <div>
                                <p className="text-4xl font-bold text-primary">{r.gssScore}</p>
                                <p className="text-xs text-muted-foreground">GSS Score</p>
                              </div>
                              <div className="flex-1 grid grid-cols-5 gap-2">
                                {[
                                  { label: "Academic", score: r.academicScore, color: "bg-blue-400" },
                                  { label: "Critical", score: r.criticalThinkingScore, color: "bg-violet-400" },
                                  { label: "Consistency", score: r.consistencyScore, color: "bg-emerald-400" },
                                  { label: "Creativity", score: r.creativityScore, color: "bg-orange-400" },
                                  { label: "Comm.", score: r.communicationScore, color: "bg-pink-400" },
                                ].map((cat) => (
                                  <div key={cat.label} className="text-center">
                                    <div className="w-full bg-gray-100 rounded-full h-16 flex flex-col-reverse overflow-hidden">
                                      <div className={`${cat.color} rounded-full transition-all`} style={{ height: `${cat.score}%` }} />
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1 leading-tight">{cat.label}</p>
                                    <p className="text-xs font-bold text-primary">{Math.round(cat.score)}%</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Expanded detail */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                                <div className="border-t border-gray-100 px-5 pb-5 pt-4">
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                      <h4 className="text-sm font-bold text-primary mb-3">Performance Radar</h4>
                                      <div className="h-48">
                                        <ResponsiveContainer width="100%" height="100%">
                                          <RadarChart data={radarData}>
                                            <PolarGrid stroke="#e5e7eb" />
                                            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: "#6b7280" }} />
                                            <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                                            <Radar name="Score" dataKey="score" stroke="#071A52" fill="#071A52" fillOpacity={0.2} strokeWidth={2} />
                                          </RadarChart>
                                        </ResponsiveContainer>
                                      </div>
                                    </div>
                                    <div>
                                      <h4 className="text-sm font-bold text-primary mb-3">Career Recommendations</h4>
                                      <div className="flex flex-wrap gap-2 mb-4">
                                        {r.careerRecommendations.map((c) => (
                                          <span key={c} className="text-xs bg-primary/8 text-primary px-3 py-1.5 rounded-full font-medium">{c}</span>
                                        ))}
                                      </div>
                                      <Button onClick={() => openBooking({})}
                                        className="w-full bg-accent text-primary hover:bg-accent/90 rounded-xl font-bold text-sm">
                                        Book a Free Trial <ArrowRight className="ml-1 w-4 h-4" />
                                      </Button>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* CTA */}
                  <div className="mt-8 bg-primary rounded-2xl p-6 text-white text-center">
                    <h3 className="font-bold text-lg mb-2">Ready to Improve?</h3>
                    <p className="text-white/70 text-sm mb-4">Book a free trial session or take another assessment to track progress.</p>
                    <div className="flex gap-3 justify-center">
                      <Button onClick={() => openBooking({})} className="bg-accent text-primary hover:bg-accent/90 rounded-xl font-bold">
                        Book Free Trial
                      </Button>
                      <Button asChild variant="outline" className="border-white/30 text-white bg-transparent hover:bg-white/10 rounded-xl">
                        <Link href="/assessment">New Assessment</Link>
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
