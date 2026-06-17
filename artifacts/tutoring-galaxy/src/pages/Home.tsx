import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import SEO from "@/components/SEO";
import {
  ArrowRight, Star, Trophy, Brain, Target, TrendingUp, Users,
  BookOpen, ChevronRight, GraduationCap, Sparkles,
  CheckCircle2, MessageCircle, Phone, MapPin
} from "lucide-react";
import { useGetFeaturedTutors, useGetLeaderboard, useGetPlatformStats } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useBooking } from "@/contexts/BookingContext";
import heroStudent from "@assets/hero-student.webp";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import TestimonialCard from "@/components/TestimonialCard";
import { Helmet } from "react-helmet-async";
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const starColors: Record<string, string> = {
  Diamond: "text-violet-500",
  Gold: "text-yellow-500",
  Silver: "text-gray-400",
  Bronze: "text-amber-700",
};

const starBg: Record<string, string> = {
  Diamond: "bg-violet-50 border-violet-200",
  Gold: "bg-yellow-50 border-yellow-200",
  Silver: "bg-gray-50 border-gray-200",
  Bronze: "bg-amber-50 border-amber-200",
};

const radarData = [
  { subject: "Academic", score: 94 },
  { subject: "Critical Thinking", score: 89 },
  { subject: "Consistency", score: 88 },
  { subject: "Creativity", score: 78 },
  { subject: "Communication", score: 71 },
];

const pieData = [
  { name: "Academic", value: 40, color: "#5B3FD4" },
  { name: "Critical Thinking", value: 20, color: "#F4C542" },
  { name: "Consistency", value: 20, color: "#10B981" },
  { name: "Communication", value: 10, color: "#F59E0B" },
  { name: "Leadership", value: 10, color: "#EF4444" },
];

const REGIONS = [
  {
    name: "Pakistan",
    flag: "🇵🇰",
    slug: "pakistan",
    bg: "from-emerald-50 to-emerald-100/60",
    border: "border-emerald-200",
    curricula: ["Matric", "FSc", "O-Level", "A-Level", "GED"],
    city: "Lahore, Karachi, Islamabad",
  },
  {
    name: "UAE",
    flag: "🇦🇪",
    slug: "uae",
    bg: "from-red-50 to-red-100/60",
    border: "border-red-200",
    curricula: ["British Curriculum", "American Curriculum", "IB Curriculum"],
    city: "Dubai, Abu Dhabi",
  },
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    slug: "uk",
    bg: "from-blue-50 to-blue-100/60",
    border: "border-blue-200",
    curricula: ["GCSE", "A-Level"],
    city: "London, Manchester",
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    slug: "australia",
    bg: "from-yellow-50 to-yellow-100/60",
    border: "border-yellow-200",
    curricula: ["HSC", "VCE"],
    city: "Sydney, Melbourne",
  },
];

const FEATURES = [
  {
    icon: Brain,
    title: "AI-Powered Adaptive Tests",
    desc: "Questions adapt to your ability level for accurate assessment.",
    color: "text-violet-600 bg-violet-50",
  },
  {
    icon: TrendingUp,
    title: "Comprehensive Skill Analysis",
    desc: "Academic, cognitive and aptitude insights.",
    color: "text-emerald-600 bg-emerald-50",
  },
  {
    icon: Target,
    title: "Personalized Learning Path",
    desc: "AI creates a custom plan for your growth.",
    color: "text-blue-600 bg-blue-50",
  },
  {
    icon: Trophy,
    title: "Regional Leaderboards",
    desc: "Compete with top students in your region.",
    color: "text-yellow-600 bg-yellow-50",
  },
  {
    icon: GraduationCap,
    title: "Career Guidance",
    desc: "Discover the best path for your future.",
    color: "text-orange-600 bg-orange-50",
  },
  {
    icon: Star,
    title: "Star Awards & Scholarships",
    desc: "Be recognized. Earn. Grow. Shine.",
    color: "text-pink-600 bg-pink-50",
  },
];

const HOW_IT_WORKS = [
  { step: 1, title: "Register", desc: "Create your profile in minutes", icon: Users },
  { step: 2, title: "Take Assessment", desc: "AI-adaptive test tailored to you", icon: BookOpen },
  { step: 3, title: "AI Analysis", desc: "In-depth analysis of strengths & gaps", icon: Brain },
  { step: 4, title: "Personalized Path", desc: "Get a custom learning plan", icon: Target },
  { step: 5, title: "Track Progress", desc: "Monthly progress assessments", icon: TrendingUp },
  { step: 6, title: "Earn & Shine", desc: "Rank, earn awards & scholarships", icon: Trophy },
];

const LOCAL_STORIES = [
  {
    name: "Ahmed Raza",
    role: "Parent",
    area: "DHA Phase 5, Islamabad",
    avatar: "A",
    color: "bg-emerald-500",
    subject: "O-Level Mathematics",
    before: "D",
    after: "A*",
    quote: "The home tutor came directly to our house in DHA and transformed Ahmed's grades in just 8 weeks. We didn't have to drive anywhere — professional, punctual, and truly expert.",
  },
  {
    name: "Fatima Malik",
    role: "Parent",
    area: "Bahria Town, Rawalpindi",
    avatar: "F",
    color: "bg-purple-500",
    subject: "MDCAT Preparation",
    before: "62%",
    after: "87%",
    quote: "Finding a reliable MDCAT tutor in Bahria Town felt impossible until Tutoring Galaxy matched us. Fatima scored 87% and is now in medical college. Forever grateful.",
  },
  {
    name: "Hassan Ali",
    role: "Parent",
    area: "F-8, Islamabad",
    avatar: "H",
    color: "bg-blue-600",
    subject: "A-Level Physics",
    before: "C",
    after: "A",
    quote: "Our tutor traveled to F-8 every week without fail. Hassan's Physics grade went from C to A and he is now applying to top engineering universities. Outstanding service.",
  },
];

const HOME_SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Tutoring Galaxy",
    "url": "https://tutoringgalaxy.com",
    "logo": "https://tutoringgalaxy.com/favicon.svg",
    "description": "Top-rated home tutors in Islamabad & Rawalpindi. Expert tutoring across DHA, Bahria Town, F-7, F-8, G-10 and all sectors. O Level, A Level, IGCSE, IB & MDCAT specialists.",
    "telephone": "+923340917037",
    "email": "hello@tutoringgalaxy.com",
    "areaServed": ["Islamabad", "Rawalpindi", "DHA Islamabad", "Bahria Town Islamabad", "F-7 Islamabad", "F-8 Islamabad", "G-10 Islamabad", "Pakistan", "United Arab Emirates", "United Kingdom", "Australia"],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "1250",
      "bestRating": "5",
      "worstRating": "1",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What subjects does Tutoring Galaxy offer?",
        "acceptedAnswer": { "@type": "Answer", "text": "We offer expert tutoring in Mathematics, Physics, Chemistry, Biology, English, Economics, Computer Science, and more — including MDCAT and ECAT preparation." },
      },
      {
        "@type": "Question",
        "name": "Which countries does Tutoring Galaxy serve?",
        "acceptedAnswer": { "@type": "Answer", "text": "We serve students in Pakistan (Lahore, Karachi, Islamabad), UAE (Dubai, Abu Dhabi), United Kingdom (London, Manchester), and Australia (Sydney, Melbourne)." },
      },
      {
        "@type": "Question",
        "name": "How does the free trial class work?",
        "acceptedAnswer": { "@type": "Answer", "text": "Book a free trial through our website or WhatsApp. We match you with an expert tutor based on your subject, curriculum, and location. The first session is completely free with no commitment required." },
      },
      {
        "@type": "Question",
        "name": "What is the AI Star Finder Assessment?",
        "acceptedAnswer": { "@type": "Answer", "text": "Our AI-powered adaptive assessment evaluates academic performance, critical thinking, consistency, creativity, and communication. It generates a personalised Growing Stars Score (GSS) and a detailed learning roadmap." },
      },
      {
        "@type": "Question",
        "name": "Do you offer both home tutoring and online tutoring?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We offer home tutoring (tutor visits your home) and online tutoring via live video call with digital whiteboard and screen sharing. Home tutoring is available in major cities across Pakistan and UAE." },
      },
      {
        "@type": "Question",
        "name": "Which curricula do your tutors cover?",
        "acceptedAnswer": { "@type": "Answer", "text": "Our tutors specialise in O Level, A Level, IGCSE, IB, Matric, FSc, GED, GCSE, HSC, VCE, and university-level subjects across Pakistan, UAE, UK, and Australia." },
      },
      {
        "@type": "Question",
        "name": "Do you provide home tutors in Islamabad?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We provide experienced home tutors across all major areas of Islamabad including DHA Phase 1–6, Bahria Town, F-7, F-8, F-10, E-7, E-11, G-10, G-11, Blue Area, and all CDA sectors. Book a free trial class today." },
      },
      {
        "@type": "Question",
        "name": "Do you provide home tutors in Rawalpindi?",
        "acceptedAnswer": { "@type": "Answer", "text": "Yes. We cover Rawalpindi including Rawalpindi Cantt, Saddar, Gulberg, Chaklala, Westridge, and nearby areas. Our tutors travel directly to your home for convenient, one-on-one tutoring sessions." },
      },
    ],
  },
];

export default function Home() {
  const { openBooking } = useBooking();
  const [, navigate] = useLocation();
  const { data: featuredTutors, isLoading: loadingTutors } = useGetFeaturedTutors();
  const { data: leaderboard, isLoading: loadingLeaderboard } = useGetLeaderboard({ country: "Pakistan", limit: 5 });
  const { data: stats } = useGetPlatformStats();

  const [searchSubject, setSearchSubject] = useState("");
  const [searchCurriculum, setSearchCurriculum] = useState("");
  const [searchGrade, setSearchGrade] = useState("");
  const [searchCountry, setSearchCountry] = useState("");

  const handleTutorSearch = () => {
    const params = new URLSearchParams();
    if (searchSubject) params.set("subject", searchSubject);
    if (searchCurriculum) params.set("curriculum", searchCurriculum);
    if (searchGrade) params.set("grade", searchGrade);
    if (searchCountry) params.set("country", searchCountry);
    const qs = params.toString();
    navigate(qs ? `/tutors?${qs}` : "/tutors");
  };

  return (
    <div className="w-full">
      <SEO
        title="Home Tutors in Islamabad & Rawalpindi — Expert Tutoring | Tutoring Galaxy"
        description="Top-rated home tutors in Islamabad, Rawalpindi, DHA, Bahria Town, F-7, F-8 & G-10. O Level, A Level, IGCSE, IB & MDCAT specialists. AI-powered learning plans. First trial class FREE."
        canonical="/"
        schema={HOME_SCHEMA}
      />
      <Helmet>
        <link rel="preload" as="image" href={heroStudent} />
      </Helmet>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground pt-16 pb-24 md:pt-24 md:pb-36">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%), radial-gradient(circle at 75px 75px, white 2%, transparent 0%)", backgroundSize: "100px 100px" }} />
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 items-center">
            {/* Left */}
            <motion.div initial="hidden" animate="visible" className="flex flex-col gap-6">
              <motion.div custom={0} variants={fadeUp}>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full w-fit text-sm font-medium">
                  <Sparkles className="w-4 h-4 text-accent" />
                  #1 Home Tutors in Islamabad &amp; Rawalpindi
                </div>
              </motion.div>

              <motion.h1 custom={1} variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-white">
                Expert Tutors. Proven Methods.{" "}
                <span className="text-accent">Real Results.</span>
              </motion.h1>

              <motion.p custom={2} variants={fadeUp} className="text-lg text-white/75 max-w-xl leading-relaxed">
                Trusted home tutors in Islamabad, Rawalpindi, DHA &amp; Bahria Town for O Level, A Level, IGCSE, IB &amp; MDCAT. First trial class is <strong className="text-white">FREE</strong> — no commitment.
              </motion.p>

              <motion.div custom={3} variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={() => openBooking({})} className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full h-13 px-8 text-base shadow-lg shadow-accent/25">
                  Book a Free Trial <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <a
                  href="https://wa.me/923340917037?text=Hi!%20I%27d%20like%20to%20book%20a%20free%20tutoring%20trial."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/30 text-white hover:bg-white/10 rounded-full h-13 px-8 text-base font-semibold bg-transparent transition-colors"
                >
                  <MessageCircle className="w-5 h-5" /> WhatsApp Us Now
                </a>
              </motion.div>

              <motion.div custom={4} variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
                {[
                  { value: stats ? `${(stats.studentsAssessed / 1000).toFixed(0)}k+` : "50k+", label: "Students Assessed" },
                  { value: stats ? `${stats.expertTutors}+` : "100+", label: "Expert Tutors" },
                  { value: stats ? `${stats.countries}` : "4", label: "Countries" },
                  { value: stats ? `${stats.successRate}%` : "95%", label: "Success Rate" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-3xl font-bold text-accent">{s.value}</p>
                    <p className="text-sm text-white/60 font-medium mt-1">{s.label}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div custom={5} variants={fadeUp} className="flex flex-wrap gap-2">
                {["O Level", "A Level", "IGCSE", "IB", "GED", "MDCAT", "ECAT", "Matric", "FSc", "University"].map((tag) => (
                  <span key={tag} className="text-xs font-medium bg-white/8 border border-white/15 px-3 py-1 rounded-full text-white/70">
                    {tag}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Image + floating cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative lg:ml-auto"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-white/10 max-w-[460px] mx-auto">
                <img src={heroStudent} alt="Student achieving success" className="w-full h-auto object-cover" loading="eager" fetchPriority="high" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
              </div>

              {/* Floating: GSS Score */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -left-6 top-12 bg-white text-primary p-3.5 rounded-2xl shadow-2xl border border-gray-100 hidden md:flex items-center gap-3 z-20"
              >
                <div className="bg-accent/20 p-2 rounded-xl"><Trophy className="w-5 h-5 text-accent" /></div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">GSS Score</p>
                  <p className="font-bold text-xl text-primary">92/100</p>
                </div>
              </motion.div>

              {/* Floating: Career Match */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
                className="absolute -right-4 top-1/3 bg-white text-primary p-3.5 rounded-2xl shadow-2xl border border-gray-100 hidden md:flex items-center gap-3 z-20"
              >
                <div className="bg-violet-100 p-2 rounded-xl"><Brain className="w-5 h-5 text-violet-600" /></div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">AI Career Match</p>
                  <p className="font-bold text-base text-primary">Data Scientist</p>
                  <p className="text-xs text-emerald-500 font-semibold">92% Match</p>
                </div>
              </motion.div>

              {/* Floating: Global Rank */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
                className="absolute -right-2 bottom-16 bg-white text-primary p-3.5 rounded-2xl shadow-2xl border border-gray-100 hidden md:flex items-center gap-3 z-20"
              >
                <div className="bg-yellow-100 p-2 rounded-xl"><Star className="w-5 h-5 text-yellow-500" /></div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Global Rank</p>
                  <p className="font-bold text-xl text-primary">#47</p>
                  <p className="text-xs text-violet-500 font-semibold">Top 1% Students</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TRUST BADGES ─── */}
      <section className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-center divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
            {[
              { value: "3,500+", label: "Verified Tutors" },
              { value: "10,000+", label: "Students Assisted" },
              { value: "🇵🇰 🇦🇪 🇬🇧 🇦🇺", label: "Pakistan · UAE · UK · Australia" },
            ].map((badge) => (
              <div key={badge.label} className="flex items-center gap-3 px-8 py-4 text-center sm:text-left">
                <span className="text-2xl font-bold text-primary">{badge.value}</span>
                <span className="text-sm text-muted-foreground font-medium">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TUTOR SEARCH ─── */}
      <section className="py-10 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 -mt-16 relative z-20">
            <h2 className="text-lg font-bold text-primary mb-4">Find the Perfect Tutor</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                value={searchSubject}
                onChange={(e) => setSearchSubject(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">Subject (e.g. Maths)</option>
                {["Mathematics", "Physics", "Chemistry", "Biology", "English", "Economics"].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select
                value={searchCurriculum}
                onChange={(e) => setSearchCurriculum(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">Curriculum</option>
                {["O Level", "A Level", "IGCSE", "IB", "Matric", "FSc", "GCSE", "HSC", "VCE"].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select
                value={searchGrade}
                onChange={(e) => setSearchGrade(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">Grade / Level</option>
                {["Primary", "Middle School", "O Level / GCSE", "A Level", "University"].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select
                value={searchCountry}
                onChange={(e) => setSearchCountry(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-600 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="">Country</option>
                {["Pakistan", "UAE", "UK", "Australia"].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <Button onClick={handleTutorSearch} className="bg-primary text-white hover:bg-primary/90 rounded-xl px-8 h-11 font-semibold">
                Find My Tutor <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <a
                href={`https://wa.me/923340917037?text=${encodeURIComponent("Hi! I need help finding a tutor. Can you assist me?")}`}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-[#25D366] font-semibold hover:underline flex items-center gap-1.5"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 flex-shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.558 4.116 1.529 5.845L.057 23.428a.5.5 0 0 0 .514.572l5.701-1.447A11.943 11.943 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.6a9.578 9.578 0 0 1-4.9-1.349l-.351-.208-3.634.922.961-3.519-.229-.362A9.554 9.554 0 0 1 2.4 12c0-5.292 4.308-9.6 9.6-9.6s9.6 4.308 9.6 9.6-4.308 9.6-9.6 9.6z"/>
                </svg>
                Can't find your subject? Ask us on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FIND TUTORS NEAR YOU ─── */}
      <section className="py-14 bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-widest mb-3">
              <MapPin className="w-4 h-4" /> Islamabad &amp; Rawalpindi
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-primary">Find Home Tutors Near You</h2>
            <p className="text-muted-foreground text-sm mt-2 max-w-md mx-auto">We cover all major areas — your tutor comes to your home, on your schedule.</p>
          </div>
          <div className="flex flex-wrap gap-2.5 justify-center mb-8 max-w-3xl mx-auto">
            {["DHA Phase 1–6", "Bahria Town", "F-7", "F-8", "F-10", "E-7", "E-11", "G-10", "G-11", "Blue Area", "CDA Sectors", "Rawalpindi Cantt", "Saddar", "Gulberg", "Chaklala", "Westridge"].map((area) => (
              <button
                key={area}
                onClick={() => openBooking({})}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-primary hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
              >
                📍 {area}
              </button>
            ))}
          </div>
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">Can't find your area? WhatsApp us and we'll match you within minutes.</p>
            <a
              href="https://wa.me/923340917037?text=Hi!%20I%20need%20a%20home%20tutor%20near%20me.%20Can%20you%20help%3F"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Us Now — We'll Find a Tutor Near You
            </a>
          </div>
        </div>
      </section>

      {/* ─── FEATURES GRID ─── */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.p variants={fadeUp} className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">What We Offer</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Comprehensive Solutions for Every Student
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${f.color}`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── REGIONS ─── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.p variants={fadeUp} className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Global Reach</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Assessments for Every Region &amp; Curriculum
            </motion.h2>
            <motion.p custom={2} variants={fadeUp} className="text-muted-foreground max-w-2xl mx-auto">
              AI automatically tailors assessments to match your curriculum and learning standards.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REGIONS.map((r, i) => (
              <motion.div
                key={r.name}
                custom={i}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp}
              >
                <Link href={`/regions/${r.slug}`}>
                  <div className={`bg-gradient-to-b ${r.bg} border ${r.border} rounded-2xl p-6 cursor-pointer hover:-translate-y-1 transition-transform`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{r.flag}</span>
                      <h3 className="font-bold text-primary text-lg">{r.name}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4">{r.city}</p>
                    <ul className="space-y-1.5">
                      {r.curricula.map((c) => (
                        <li key={c} className="flex items-center gap-2 text-sm text-gray-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                          {c}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-primary">
                      Explore {r.name} <ChevronRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.p variants={fadeUp} className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Simple Process</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary">How It Works</motion.h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.step}
                custom={i}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp}
                className="flex flex-col items-center text-center"
              >
                <div className="relative mb-4">
                  <div className="w-16 h-16 rounded-full border-2 border-primary/20 bg-white flex items-center justify-center shadow-sm">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center text-primary text-xs font-bold">
                    {step.step}
                  </div>
                </div>
                {i < HOW_IT_WORKS.length - 1 && (
                  <div className="hidden lg:block absolute translate-x-24 mt-7 w-12 border-t-2 border-dashed border-primary/20" />
                )}
                <p className="font-bold text-primary text-sm mb-1">{step.title}</p>
                <p className="text-xs text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── GSS SCORE + AI REPORT PREVIEW ─── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.p variants={fadeUp} className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">AI Assessment</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary">
              Intelligent Insights, Personalized for You
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* GSS Score */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-2">Growing Stars Score (GSS)</h3>
              <p className="text-sm text-muted-foreground mb-6">Your comprehensive performance index</p>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" strokeWidth={2}>
                      {pieData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center -mt-4">
                <p className="text-5xl font-bold text-primary">85</p>
                <p className="text-sm text-muted-foreground">out of 100</p>
              </div>
              <div className="mt-4 space-y-2">
                {pieData.map((d) => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
                      <span className="text-gray-600">{d.name}</span>
                    </div>
                    <span className="font-semibold text-gray-800">{d.value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* AI Report */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}
              className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm">
              <h3 className="text-lg font-bold text-primary mb-2">AI Assessment Report</h3>
              <div className="flex items-center gap-3 mb-4">
                <div>
                  <p className="text-sm text-muted-foreground">Overall Score</p>
                  <p className="text-4xl font-bold text-emerald-500">92%</p>
                </div>
                <div className="ml-auto">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4].map((s) => <Star key={s} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                    <Star className="w-5 h-5 fill-yellow-400/40 text-yellow-400" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Diamond Star</p>
                </div>
              </div>
              <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#6b7280" }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar name="Score" dataKey="score" stroke="#5B3FD4" fill="#5B3FD4" fillOpacity={0.25} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Star Finder Funnel */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}
              className="bg-primary text-white rounded-2xl p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">Star Awards &amp; Scholarships</h3>
                <p className="text-white/70 text-sm mb-6">Top performers earn recognition and real rewards.</p>
                <div className="space-y-3">
                  {[
                    { tier: "Diamond Star", range: "90-100", color: "bg-violet-400" },
                    { tier: "Gold Star", range: "80-89", color: "bg-yellow-400" },
                    { tier: "Silver Star", range: "70-79", color: "bg-gray-300" },
                    { tier: "Bronze Star", range: "60-69", color: "bg-amber-600" },
                  ].map((t) => (
                    <div key={t.tier} className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-2.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${t.color}`} />
                        <span className="text-sm font-semibold">{t.tier}</span>
                      </div>
                      <span className="text-xs text-white/60">GSS {t.range}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 space-y-3">
                {["Top Performers get Exciting Scholarships", "Certificates & Medals for Star Students", "Special Rewards from Tutoring Galaxy"].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-white/80">{item}</p>
                  </div>
                ))}
                <Button asChild className="w-full mt-4 bg-accent text-primary hover:bg-accent/90 font-bold rounded-xl">
                  <Link href="/assessment">Start Your Assessment Now <ArrowRight className="ml-2 w-4 h-4" /></Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── LEADERBOARD PREVIEW ─── */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-10"
          >
            <motion.p variants={fadeUp} className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Rankings</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Regional Leaderboard — Pakistan
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden max-w-3xl mx-auto"
          >
            <div className="flex gap-1 p-3 border-b border-gray-100 bg-gray-50/60">
              {["Islamabad", "Lahore", "Karachi", "Rawalpindi"].map((city, i) => (
                <button key={city} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${i === 0 ? "bg-primary text-white" : "text-gray-500 hover:text-primary"}`}>
                  {city}
                </button>
              ))}
            </div>
            <div className="divide-y divide-gray-50">
              {loadingLeaderboard
                ? Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-4 px-6 py-4">
                      <Skeleton className="w-8 h-8 rounded-full" />
                      <Skeleton className="h-4 w-40" />
                      <Skeleton className="h-4 w-16 ml-auto" />
                    </div>
                  ))
                : leaderboard?.map((entry) => (
                    <div key={entry.rank} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/60 transition-colors">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${entry.rank <= 3 ? "bg-accent text-primary" : "bg-gray-100 text-gray-500"}`}>
                        {entry.rank}
                      </div>
                      <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                        {entry.studentName.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-primary text-sm">{entry.studentName}</p>
                        <p className="text-xs text-muted-foreground">{entry.grade}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary text-lg">{entry.gssScore}</p>
                        <p className={`text-xs font-semibold ${starColors[entry.starRating] ?? "text-gray-500"}`}>{entry.starRating} Star</p>
                      </div>
                      <div className="text-xs text-muted-foreground w-20 text-right">{entry.region}</div>
                    </div>
                  ))}
            </div>
            <div className="p-4 border-t border-gray-100 text-center">
              <Button asChild variant="ghost" className="text-primary font-semibold text-sm">
                <Link href="/leaderboard">View Full Leaderboard <ArrowRight className="ml-1 w-4 h-4" /></Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FEATURED TUTORS ─── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <motion.p variants={fadeUp} className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">Our Experts</motion.p>
              <motion.h2 custom={1} variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary">Meet Our Top Tutors</motion.h2>
            </div>
            <Button asChild variant="outline" className="border-primary text-primary hidden md:flex">
              <Link href="/tutors">View All Tutors <ChevronRight className="ml-1 w-4 h-4" /></Link>
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loadingTutors
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="rounded-2xl border border-gray-100 p-6">
                    <Skeleton className="w-16 h-16 rounded-2xl mb-4" />
                    <Skeleton className="h-5 w-36 mb-2" />
                    <Skeleton className="h-4 w-48 mb-4" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ))
              : featuredTutors?.slice(0, 3).map((tutor, i) => (
                  <motion.div
                    key={tutor.id}
                    custom={i}
                    initial="hidden" whileInView="visible" viewport={{ once: true }}
                    variants={fadeUp}
                    className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                        {tutor.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-primary">{tutor.name}</h3>
                        <p className="text-xs text-muted-foreground">{tutor.qualification}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-semibold text-gray-700">{tutor.rating}</span>
                          <span className="text-xs text-muted-foreground">({tutor.reviewCount} reviews)</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{tutor.bio}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {tutor.subjects.slice(0, 3).map((s) => (
                        <span key={s} className="text-xs bg-primary/8 text-primary px-2.5 py-1 rounded-full font-medium">{s}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{tutor.experience}+ years • {tutor.country}</span>
                      <Button size="sm" onClick={() => openBooking({ tutorName: tutor.name })} className="bg-accent text-primary hover:bg-accent/90 rounded-xl text-xs font-bold">
                        Book Trial
                      </Button>
                    </div>
                  </motion.div>
                ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS CAROUSEL ─── */}
      <TestimonialsCarousel />

      {/* ─── TRUSTED IN ISLAMABAD & RAWALPINDI ─── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-widest mb-3">
              <MapPin className="w-4 h-4" /> Local Success Stories
            </div>
            <h2 className="text-3xl font-bold text-primary">Trusted in Islamabad &amp; Rawalpindi</h2>
            <p className="text-muted-foreground text-sm mt-2">Real students. Real areas. Real results.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {LOCAL_STORIES.map((s, i) => (
              <motion.div
                key={s.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 flex flex-col"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-11 h-11 ${s.color} rounded-xl flex items-center justify-center text-white font-bold text-base flex-shrink-0`}>
                    {s.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-primary text-sm">{s.name}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3 inline" /> {s.area}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-4 italic">"{s.quote}"</p>
                <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-2.5 text-sm">
                  <span className="font-bold text-red-400">{s.before}</span>
                  <span className="text-gray-400">→</span>
                  <span className="font-bold text-emerald-500">{s.after}</span>
                  <span className="text-gray-300 mx-1">·</span>
                  <span className="text-gray-500 text-xs">{s.subject}</span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Button
              size="lg"
              onClick={() => openBooking({})}
              className="bg-primary text-white hover:bg-primary/90 rounded-full px-8 font-bold"
            >
              Book a Free Trial Class <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIAL CARDS ─── */}
      <TestimonialCard />

      {/* ─── CTA BANNER ─── */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 20px 20px, white 2%, transparent 0%)", backgroundSize: "40px 40px" }} />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <motion.div variants={fadeUp}>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Every Star Has the Potential to Shine!</h2>
              <p className="text-white/70 text-lg max-w-xl">
                Join the Growing Stars Program today and take the first step towards a brighter, successful future.
              </p>
              <div className="flex flex-wrap gap-6 mt-6">
                {[
                  { value: "50,000+", label: "Students Assessed" },
                  { value: "10+", label: "Regions" },
                  { value: "98%", label: "Parent Satisfaction" },
                  { value: "100+", label: "Expert Tutors" },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="text-2xl font-bold text-accent">{s.value}</p>
                    <p className="text-xs text-white/60">{s.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div custom={1} variants={fadeUp} className="flex flex-col gap-4 shrink-0">
              <Button asChild size="lg" className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full h-14 px-10 text-base shadow-lg shadow-accent/30">
                <Link href="/assessment">Start Your Assessment Now <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
              <a href="https://wa.me/923340917037" target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white rounded-full h-12 px-8 text-sm font-semibold hover:bg-white/20 transition-colors">
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
              <p className="text-center text-xs text-white/50">Trusted by Students. Loved by Parents. Powered by AI.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
