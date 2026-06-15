import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import SEO from "@/components/SEO";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowRight, ArrowLeft, Brain, CheckCircle2, Star, Trophy,
  Target, TrendingUp, Sparkles, Download, Users,
} from "lucide-react";
import { useSubmitAssessment } from "@workspace/api-client-react";
import { useBooking } from "@/contexts/BookingContext";
import { Link } from "wouter";

// ─── Questions ───────────────────────────────────────────────────────────────
const QUESTIONS = [
  {
    id: "a1", category: "Academic", icon: "📚",
    text: "How do you usually perform in exams compared to your class?",
    options: [
      { label: "Top of the class consistently", score: 3 },
      { label: "Above average most of the time", score: 2 },
      { label: "Around the class average", score: 1 },
      { label: "Below the class average", score: 0 },
    ],
  },
  {
    id: "a2", category: "Academic", icon: "🎓",
    text: "How quickly do you grasp new academic concepts?",
    options: [
      { label: "Very quickly — I often help classmates", score: 3 },
      { label: "Faster than most of my peers", score: 2 },
      { label: "At the average pace", score: 1 },
      { label: "I need extra time and support", score: 0 },
    ],
  },
  {
    id: "ct1", category: "Critical Thinking", icon: "🧠",
    text: "When faced with a complex problem, what do you typically do?",
    options: [
      { label: "Break it down systematically and explore multiple solutions", score: 3 },
      { label: "Think it through carefully and find a good solution", score: 2 },
      { label: "Solve it but sometimes need hints from others", score: 1 },
      { label: "Usually need help to figure out solutions", score: 0 },
    ],
  },
  {
    id: "ct2", category: "Critical Thinking", icon: "🔍",
    text: "When you read or study, you tend to:",
    options: [
      { label: "Deeply analyze, question, and evaluate what I read", score: 3 },
      { label: "Often think beyond the surface meaning", score: 2 },
      { label: "Focus on understanding the main points", score: 1 },
      { label: "Mainly memorize the content as-is", score: 0 },
    ],
  },
  {
    id: "co1", category: "Consistency", icon: "📅",
    text: "How would you describe your daily study routine?",
    options: [
      { label: "I study every day with a fixed, structured schedule", score: 3 },
      { label: "I study most days with some structure", score: 2 },
      { label: "I study when I feel motivated or before tests", score: 1 },
      { label: "I often leave studying until the last minute", score: 0 },
    ],
  },
  {
    id: "co2", category: "Consistency", icon: "⏰",
    text: "After missing a day of studying, you typically:",
    options: [
      { label: "Get straight back on track the next day", score: 3 },
      { label: "Recover within a couple of days", score: 2 },
      { label: "Struggle to get back into the routine", score: 1 },
      { label: "Find it very hard to restart momentum", score: 0 },
    ],
  },
  {
    id: "cr1", category: "Creativity", icon: "🎨",
    text: "When given a creative project or open-ended task, you:",
    options: [
      { label: "Come up with unique ideas and genuinely enjoy it", score: 3 },
      { label: "Often find creative and interesting approaches", score: 2 },
      { label: "Follow conventional, tried-and-tested approaches", score: 1 },
      { label: "Find creative or open tasks difficult", score: 0 },
    ],
  },
  {
    id: "cr2", category: "Creativity", icon: "💡",
    text: "Outside of school, your main interests include:",
    options: [
      { label: "Creative pursuits (coding, writing, music, art, design)", score: 3 },
      { label: "A mix of creative and recreational activities", score: 2 },
      { label: "Mostly recreational or social activities", score: 1 },
      { label: "I don't have many strong interests yet", score: 0 },
    ],
  },
  {
    id: "cm1", category: "Communication", icon: "🤝",
    text: "In group projects or team settings, you usually:",
    options: [
      { label: "Take the lead, organize, and motivate the team", score: 3 },
      { label: "Actively contribute ideas and help keep things on track", score: 2 },
      { label: "Do your assigned tasks well and reliably", score: 1 },
      { label: "Prefer to work independently whenever possible", score: 0 },
    ],
  },
  {
    id: "cm2", category: "Communication", icon: "🎤",
    text: "When presenting or explaining your ideas to others, you feel:",
    options: [
      { label: "Confident, clear, and enjoy the opportunity", score: 3 },
      { label: "Comfortable enough and can express myself well", score: 2 },
      { label: "A bit nervous but manage to get through it", score: 1 },
      { label: "Very uncomfortable or anxious", score: 0 },
    ],
  },
];

// ─── Scoring ──────────────────────────────────────────────────────────────────
function calculateScores(answers: number[]) {
  const toScore = (a: number, b: number) => ((a + b) / 6) * 100;
  const academic = toScore(answers[0], answers[1]);
  const criticalThinking = toScore(answers[2], answers[3]);
  const consistency = toScore(answers[4], answers[5]);
  const creativity = toScore(answers[6], answers[7]);
  const communication = toScore(answers[8], answers[9]);
  const gssScore = Math.round(
    academic * 0.25 + criticalThinking * 0.20 + consistency * 0.20 + creativity * 0.15 + communication * 0.20
  );
  return { academic, criticalThinking, consistency, creativity, communication, gssScore };
}

function getStarRating(gss: number): string {
  if (gss >= 85) return "Diamond";
  if (gss >= 70) return "Gold";
  if (gss >= 55) return "Silver";
  if (gss >= 40) return "Bronze";
  return "Rising";
}

const CAREER_MAP: Record<string, string[]> = {
  "academic-criticalThinking": ["Medicine", "Engineering", "Data Science", "Law", "Research"],
  "academic-creativity": ["Architecture", "Game Design", "UX Design", "Medical Research"],
  "academic-consistency": ["Accounting", "Finance", "Civil Service", "Academia"],
  "academic-communication": ["Business Management", "Teaching", "Consulting"],
  "criticalThinking-creativity": ["Software Development", "Entrepreneurship", "AI & Innovation"],
  "criticalThinking-communication": ["Law", "Politics", "Strategy Consulting"],
  "criticalThinking-consistency": ["Data Science", "Engineering", "Research"],
  "creativity-communication": ["Marketing", "Film Making", "Content Creation", "PR"],
  "creativity-consistency": ["Product Design", "Animation", "Architecture"],
  "communication-consistency": ["HR Management", "Project Management", "Sales"],
};

function getCareerRecommendations(scores: Record<string, number>): string[] {
  const categoryScores = {
    academic: scores.academic,
    criticalThinking: scores.criticalThinking,
    consistency: scores.consistency,
    creativity: scores.creativity,
    communication: scores.communication,
  };
  const sorted = Object.entries(categoryScores).sort(([, a], [, b]) => b - a).map(([k]) => k);
  const key = `${sorted[0]}-${sorted[1]}`;
  const reverseKey = `${sorted[1]}-${sorted[0]}`;
  return CAREER_MAP[key] || CAREER_MAP[reverseKey] || ["Business", "Technology", "Education", "Creative Arts"];
}

const starColors: Record<string, string> = {
  Diamond: "text-violet-600 bg-violet-50 border-violet-200",
  Gold: "text-yellow-600 bg-yellow-50 border-yellow-200",
  Silver: "text-gray-600 bg-gray-50 border-gray-200",
  Bronze: "text-amber-700 bg-amber-50 border-amber-200",
  Rising: "text-blue-600 bg-blue-50 border-blue-200",
};

const GRADES = ["Grade 5–7", "Grade 8–10", "O-Level / GCSE", "A-Level / FSc", "University", "Post-Graduate"];
const COUNTRIES = ["Pakistan", "UAE", "United Kingdom", "Australia", "Other"];

const pageTransition = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
  transition: { duration: 0.3 },
};

// ─── Main Component ────────────────────────────────────────────────────────────
export default function Assessment() {
  const [step, setStep] = useState(0);
  const [info, setInfo] = useState({ name: "", email: "", grade: "", country: "" });
  const [answers, setAnswers] = useState<number[]>(Array(10).fill(-1));
  const [result, setResult] = useState<ReturnType<typeof calculateScores> & { starRating: string; careers: string[] } | null>(null);
  const mutation = useSubmitAssessment();
  const { openBooking } = useBooking();

  const currentQIndex = step - 2;
  const totalSteps = 13;
  const progressPct = step === 0 ? 0 : Math.round((step / 12) * 100);

  useEffect(() => {
    if (step === 12) {
      const scores = calculateScores(answers);
      const starRating = getStarRating(scores.gssScore);
      const careers = getCareerRecommendations(scores);
      const fullResult = { ...scores, starRating, careers };
      setResult(fullResult);

      mutation.mutate({
        data: {
          studentName: info.name,
          email: info.email,
          gssScore: scores.gssScore,
          academicScore: scores.academic,
          criticalThinkingScore: scores.criticalThinking,
          consistencyScore: scores.consistency,
          creativityScore: scores.creativity,
          communicationScore: scores.communication,
          careerRecommendations: careers,
          starRating,
          regionalRank: null,
        },
      }, {
        onSuccess: () => setTimeout(() => setStep(13), 800),
        onError: () => setTimeout(() => setStep(13), 2000),
      });
    }
  }, [step]);

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO
        title="Free AI Star Finder Assessment — Discover Your Potential"
        description="Take our free AI-powered Star Finder Assessment. Discover your Growing Stars Score (GSS), identify academic strengths and gaps, and receive a personalised learning roadmap."
        canonical="/assessment"
      />
      <AnimatePresence mode="wait">
        {/* ── INTRO ── */}
        {step === 0 && (
          <motion.div key="intro" {...pageTransition}>
            <IntroScreen onStart={() => setStep(1)} />
          </motion.div>
        )}

        {/* ── INFO ── */}
        {step === 1 && (
          <motion.div key="info" {...pageTransition}>
            <InfoScreen
              info={info}
              onChange={setInfo}
              onNext={() => setStep(2)}
              onBack={() => setStep(0)}
            />
          </motion.div>
        )}

        {/* ── QUESTIONS ── */}
        {step >= 2 && step <= 11 && (
          <motion.div key={`q${step}`} {...pageTransition}>
            <QuestionScreen
              question={QUESTIONS[currentQIndex]}
              qIndex={currentQIndex}
              total={10}
              progress={progressPct}
              selected={answers[currentQIndex]}
              onSelect={(score) => {
                const next = [...answers];
                next[currentQIndex] = score;
                setAnswers(next);
              }}
              onNext={() => setStep(step + 1)}
              onBack={() => setStep(step - 1)}
              isLast={step === 11}
            />
          </motion.div>
        )}

        {/* ── PROCESSING ── */}
        {step === 12 && (
          <motion.div key="processing" {...pageTransition}>
            <ProcessingScreen name={info.name} />
          </motion.div>
        )}

        {/* ── RESULTS ── */}
        {step === 13 && result && (
          <motion.div key="results" {...pageTransition}>
            <ResultsScreen
              result={result}
              info={info}
              onBook={() => openBooking({ subject: "Best Match" })}
              onRetake={() => {
                setStep(0);
                setAnswers(Array(10).fill(-1));
                setResult(null);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Sub-screens ──────────────────────────────────────────────────────────────

function IntroScreen({ onStart }: { onStart: () => void }) {
  return (
    <section className="min-h-screen bg-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%)", backgroundSize: "80px 80px" }} />
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px]" />

      <div className="container mx-auto px-4 py-20 relative z-10 max-w-3xl text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Brain className="w-4 h-4 text-accent" /> AI-Powered Star Finder Assessment
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Discover Your <span className="text-accent">True Potential</span>
          </h1>
          <p className="text-xl text-white/75 mb-10 leading-relaxed">
            Answer 10 questions. Get your Growing Stars Score (GSS), personalized skill breakdown, career recommendations, and regional ranking.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 text-sm">
            {[
              { icon: "⏱️", label: "5 Minutes", sub: "Quick assessment" },
              { icon: "🧠", label: "10 Questions", sub: "AI-adaptive" },
              { icon: "📊", label: "Full Report", sub: "Instant results" },
              { icon: "🏆", label: "Star Rating", sub: "Regional rank" },
            ].map((item) => (
              <div key={item.label} className="bg-white/8 border border-white/10 rounded-2xl p-4">
                <span className="text-2xl block mb-2">{item.icon}</span>
                <p className="font-bold">{item.label}</p>
                <p className="text-white/60 text-xs">{item.sub}</p>
              </div>
            ))}
          </div>

          <Button
            onClick={onStart}
            size="lg"
            className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full h-14 px-12 text-lg shadow-lg shadow-accent/30"
          >
            Start My Assessment <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <p className="text-white/40 text-sm mt-4">Free • No login required • Results saved instantly</p>
        </motion.div>
      </div>
    </section>
  );
}

function InfoScreen({ info, onChange, onNext, onBack }: {
  info: { name: string; email: string; grade: string; country: string };
  onChange: (v: typeof info) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const valid = info.name.trim() && info.email.includes("@") && info.grade && info.country;
  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-primary px-4 py-4">
        <div className="container mx-auto max-w-2xl">
          <div className="flex items-center justify-between mb-1">
            <span className="text-white/60 text-xs">Step 1 of 12</span>
            <span className="text-white/60 text-xs">About You</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-1.5">
            <div className="bg-accent rounded-full h-1.5 transition-all" style={{ width: "8%" }} />
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold text-primary mb-2">Tell us about yourself</h2>
            <p className="text-muted-foreground text-sm mb-8">This helps us personalize your assessment and results.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                <input
                  value={info.name}
                  onChange={(e) => onChange({ ...info, name: e.target.value })}
                  placeholder="e.g. Ahmed Raza"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address *</label>
                <input
                  type="email"
                  value={info.email}
                  onChange={(e) => onChange({ ...info, email: e.target.value })}
                  placeholder="ahmed@email.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <p className="text-xs text-muted-foreground mt-1">Your report will be saved to this email</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Grade / Level *</label>
                <select
                  value={info.grade}
                  onChange={(e) => onChange({ ...info, grade: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="">Select your level</option>
                  {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Country *</label>
                <select
                  value={info.country}
                  onChange={(e) => onChange({ ...info, country: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                >
                  <option value="">Select your country</option>
                  {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <Button variant="ghost" onClick={onBack} className="flex-1 rounded-xl">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
              </Button>
              <Button
                onClick={onNext}
                disabled={!valid}
                className="flex-2 bg-primary text-white hover:bg-primary/90 rounded-xl font-bold px-8"
              >
                Start Assessment <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuestionScreen({ question, qIndex, total, progress, selected, onSelect, onNext, onBack, isLast }: {
  question: typeof QUESTIONS[0];
  qIndex: number;
  total: number;
  progress: number;
  selected: number;
  onSelect: (score: number) => void;
  onNext: () => void;
  onBack: () => void;
  isLast: boolean;
}) {
  const categoryColors: Record<string, string> = {
    "Academic": "bg-blue-50 text-blue-700 border-blue-200",
    "Critical Thinking": "bg-violet-50 text-violet-700 border-violet-200",
    "Consistency": "bg-emerald-50 text-emerald-700 border-emerald-200",
    "Creativity": "bg-orange-50 text-orange-700 border-orange-200",
    "Communication": "bg-pink-50 text-pink-700 border-pink-200",
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Progress bar */}
      <div className="bg-primary px-4 py-4">
        <div className="container mx-auto max-w-2xl">
          <div className="flex items-center justify-between mb-1">
            <span className="text-white/60 text-xs">Question {qIndex + 1} of {total}</span>
            <span className="text-white/60 text-xs">{progress}% complete</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-1.5">
            <div className="bg-accent rounded-full h-1.5 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-xl">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Category badge */}
            <div className="px-8 pt-8 pb-0">
              <span className={`inline-flex items-center gap-2 text-xs font-semibold border px-3 py-1.5 rounded-full ${categoryColors[question.category] ?? "bg-gray-50 text-gray-600"}`}>
                <span>{question.icon}</span> {question.category}
              </span>
            </div>

            <div className="px-8 py-6">
              <h2 className="text-xl md:text-2xl font-bold text-primary mb-8 leading-snug">
                {question.text}
              </h2>

              <div className="space-y-3">
                {question.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => onSelect(opt.score)}
                    className={`w-full text-left px-5 py-4 rounded-2xl border-2 transition-all text-sm font-medium ${
                      selected === opt.score
                        ? "border-primary bg-primary text-white shadow-lg shadow-primary/20"
                        : "border-gray-100 hover:border-primary/30 hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${selected === opt.score ? "border-white bg-white" : "border-gray-300"}`}>
                        {selected === opt.score && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                      </div>
                      {opt.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="px-8 pb-8 flex gap-3">
              <Button variant="ghost" onClick={onBack} className="rounded-xl border border-gray-200">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              <Button
                onClick={onNext}
                disabled={selected === -1}
                className="flex-1 bg-primary text-white hover:bg-primary/90 rounded-xl font-bold"
              >
                {isLast ? "Calculate My Score" : "Next"}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Mini dots progress */}
          <div className="flex justify-center gap-1.5 mt-5">
            {Array.from({ length: total }).map((_, i) => (
              <div key={i} className={`rounded-full transition-all ${i === qIndex ? "w-6 h-2 bg-primary" : i < qIndex ? "w-2 h-2 bg-primary/40" : "w-2 h-2 bg-gray-200"}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProcessingScreen({ name }: { name: string }) {
  const [dotCount, setDotCount] = useState(1);
  const steps = [
    "Analyzing academic performance...",
    "Evaluating critical thinking...",
    "Measuring consistency patterns...",
    "Assessing creativity levels...",
    "Calculating communication skills...",
    "Generating your GSS score...",
    "Matching career pathways...",
    "Preparing your report...",
  ];
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIdx((i) => Math.min(i + 1, steps.length - 1));
      setDotCount((d) => (d % 3) + 1);
    }, 350);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen bg-primary text-white flex items-center justify-center">
      <div className="text-center max-w-md px-4">
        <div className="relative w-28 h-28 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-white/10" />
          <div className="absolute inset-0 rounded-full border-4 border-accent border-t-transparent animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Brain className="w-10 h-10 text-accent" />
          </div>
        </div>
        <h2 className="text-3xl font-bold mb-3">Analyzing, {name.split(" ")[0]}!</h2>
        <p className="text-white/60 text-sm mb-8">Our AI is processing your responses</p>
        <div className="bg-white/8 rounded-2xl px-6 py-4 min-h-[56px] flex items-center justify-center">
          <p className="text-accent font-medium text-sm">{steps[stepIdx]}{"·".repeat(dotCount)}</p>
        </div>
      </div>
    </section>
  );
}

function ResultsScreen({ result, info, onBook, onRetake }: {
  result: { gssScore: number; academic: number; criticalThinking: number; consistency: number; creativity: number; communication: number; starRating: string; careers: string[] };
  info: { name: string; email: string; grade: string; country: string };
  onBook: () => void;
  onRetake: () => void;
}) {
  const radarData = [
    { subject: "Academic", score: Math.round(result.academic) },
    { subject: "Critical\nThinking", score: Math.round(result.criticalThinking) },
    { subject: "Consistency", score: Math.round(result.consistency) },
    { subject: "Creativity", score: Math.round(result.creativity) },
    { subject: "Communi-\ncation", score: Math.round(result.communication) },
  ];

  const star = result.starRating;
  const starClass = starColors[star] ?? "text-gray-600 bg-gray-50 border-gray-200";

  const topStrength = (() => {
    const cats = { Academic: result.academic, "Critical Thinking": result.criticalThinking, Consistency: result.consistency, Creativity: result.creativity, Communication: result.communication };
    return Object.entries(cats).sort(([, a], [, b]) => b - a)[0][0];
  })();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-primary text-white py-10 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%)", backgroundSize: "80px 80px" }} />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <CheckCircle2 className="w-4 h-4 text-accent" /> Assessment Complete!
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Star Finder Report, {info.name.split(" ")[0]}!</h1>
          <p className="text-white/60">{info.grade} · {info.country}</p>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl -mt-6 relative z-10">
        {/* GSS Score card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mb-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="text-center">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-2">Growing Stars Score</p>
              <div className="relative w-36 h-36 mx-auto">
                <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                  <circle cx="60" cy="60" r="50" fill="none" stroke={result.gssScore >= 85 ? "#7c3aed" : result.gssScore >= 70 ? "#eab308" : result.gssScore >= 55 ? "#6b7280" : "#d97706"} strokeWidth="10"
                    strokeDasharray={`${(result.gssScore / 100) * 314} 314`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-primary">{result.gssScore}</span>
                  <span className="text-xs text-muted-foreground">/ 100</span>
                </div>
              </div>
              <div className={`inline-flex items-center gap-2 border px-4 py-2 rounded-full text-sm font-bold mt-3 ${starClass}`}>
                <Star className="w-4 h-4" /> {star} Star
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-primary mb-2">
                {result.gssScore >= 85 ? "Outstanding Performance! 🏆" :
                 result.gssScore >= 70 ? "Excellent Work! ⭐" :
                 result.gssScore >= 55 ? "Good Progress! 📈" : "Keep Growing! 💪"}
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Your strongest skill is <strong className="text-primary">{topStrength}</strong>.
                {result.gssScore >= 70
                  ? " You show strong academic potential with clear leadership qualities."
                  : " With the right support, you have great potential to improve significantly."}
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-xs text-muted-foreground mb-1">Top Strength</p>
                  <p className="font-bold text-primary">{topStrength}</p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-xs text-muted-foreground mb-1">Star Rating</p>
                  <p className={`font-bold ${star === "Diamond" ? "text-violet-600" : star === "Gold" ? "text-yellow-600" : "text-gray-700"}`}>{star} ⭐</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Skill breakdown + Radar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-primary mb-5">Skill Breakdown</h3>
            <div className="space-y-4">
              {[
                { label: "Academic", score: result.academic, color: "bg-blue-500" },
                { label: "Critical Thinking", score: result.criticalThinking, color: "bg-violet-500" },
                { label: "Consistency", score: result.consistency, color: "bg-emerald-500" },
                { label: "Creativity", score: result.creativity, color: "bg-orange-500" },
                { label: "Communication", score: result.communication, color: "bg-pink-500" },
              ].map((cat) => (
                <div key={cat.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-gray-700">{cat.label}</span>
                    <span className="text-sm font-bold text-primary">{Math.round(cat.score)}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.score}%` }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className={`${cat.color} rounded-full h-2.5`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-lg font-bold text-primary mb-2">Performance Radar</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#6b7280" }} />
                  <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Score" dataKey="score" stroke="#071A52" fill="#071A52" fillOpacity={0.2} strokeWidth={2} dot={{ fill: "#071A52", r: 3 }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Career recommendations */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <h3 className="text-lg font-bold text-primary mb-2">AI Career Recommendations</h3>
          <p className="text-sm text-muted-foreground mb-5">Based on your skill profile, our AI recommends these career paths for you.</p>
          <div className="flex flex-wrap gap-3">
            {result.careers.map((career, i) => (
              <motion.div
                key={career}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-2 bg-primary/8 border border-primary/15 text-primary px-5 py-2.5 rounded-full text-sm font-semibold"
              >
                <Target className="w-4 h-4" /> {career}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="bg-primary rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">Unlock Your Full Potential</h3>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Book a free trial with one of our expert tutors matched to your strengths, or join the Growing Stars Program for ongoing support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={onBook}
              size="lg" className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full h-13 px-10">
              Book Free Trial with a Tutor <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/30 text-white bg-transparent hover:bg-white/10 rounded-full h-13 px-10">
              <Link href="/leaderboard">View Leaderboard</Link>
            </Button>
          </div>
          <button onClick={onRetake} className="mt-5 text-white/40 hover:text-white/70 text-sm transition-colors underline underline-offset-2">
            Retake Assessment
          </button>
        </motion.div>
      </div>
    </div>
  );
}
