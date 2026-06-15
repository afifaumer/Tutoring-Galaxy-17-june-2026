import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle, MapPin } from "lucide-react";
import { Link, useParams } from "wouter";
import SEO from "@/components/SEO";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const REGION_DATA: Record<string, {
  name: string;
  flag: string;
  hero: string;
  tagline: string;
  curricula: string[];
  cities: string[];
  features: string[];
  subjects: string[];
  color: string;
}> = {
  pakistan: {
    name: "Pakistan",
    flag: "🇵🇰",
    hero: "Expert tutors across all major cities in Pakistan",
    tagline: "Home & Online Tutoring — Pakistan's #1 AI-Powered Learning Platform",
    curricula: ["Matric", "FSc Pre-Engineering", "FSc Pre-Medical", "O-Level", "A-Level", "GED", "MDCAT Preparation", "ECAT Preparation"],
    cities: ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Peshawar", "Faisalabad", "Quetta", "Multan"],
    features: [
      "Home tutoring in all major cities",
      "Online sessions via HD video call",
      "MDCAT & ECAT specialist tutors",
      "Matric & FSc board expertise",
      "24/7 WhatsApp support",
    ],
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "English", "Urdu", "Economics", "Accounting", "Computer Science"],
    color: "emerald",
  },
  uae: {
    name: "UAE",
    flag: "🇦🇪",
    hero: "Expert tutors across Dubai, Abu Dhabi & beyond",
    tagline: "Premium Home & Online Tutoring Across the UAE",
    curricula: ["British Curriculum", "American Curriculum", "IB (International Baccalaureate)", "Indian Curriculum (CBSE)", "UAE Ministry Curriculum"],
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"],
    features: [
      "British & American curriculum specialists",
      "IB (HL/SL) expert tutors",
      "Online sessions for all Emirates",
      "IGCSE & A-Level preparation",
      "Flexible scheduling for working parents",
    ],
    subjects: ["Mathematics", "Sciences", "English Literature", "History", "Economics", "Business Studies", "ICT"],
    color: "red",
  },
  uk: {
    name: "United Kingdom",
    flag: "🇬🇧",
    hero: "GCSE & A-Level tutoring specialists across the UK",
    tagline: "Online Tutoring for UK Students — GCSE, A-Level & Beyond",
    curricula: ["GCSE", "A-Level", "Scottish Highers", "IGCSE"],
    cities: ["London", "Manchester", "Birmingham", "Leeds", "Edinburgh", "Glasgow"],
    features: [
      "GCSE & A-Level specialists",
      "Online sessions UK-wide",
      "Russell Group university guidance",
      "UCAS personal statement support",
      "11+ and 13+ entrance exam prep",
    ],
    subjects: ["Mathematics", "Further Maths", "Physics", "Chemistry", "Biology", "English Literature", "Economics", "History"],
    color: "blue",
  },
  australia: {
    name: "Australia",
    flag: "🇦🇺",
    hero: "HSC & VCE tutoring specialists across Australia",
    tagline: "Expert Online Tutoring for Australian Students",
    curricula: ["HSC (NSW)", "VCE (Victoria)", "WACE (Western Australia)", "QCE (Queensland)", "SACE (South Australia)"],
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
    features: [
      "HSC & VCE Band 6 specialists",
      "ATAR improvement programs",
      "Online tutoring Australia-wide",
      "University application guidance",
      "NAPLAN preparation",
    ],
    subjects: ["Mathematics Advanced", "Mathematics Extension", "Physics", "Chemistry", "Biology", "English Advanced", "Economics", "Legal Studies"],
    color: "yellow",
  },
};

export default function RegionPage() {
  const { region } = useParams<{ region: string }>();
  const data = REGION_DATA[region?.toLowerCase() ?? ""];

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-primary mb-4">Region Not Found</h1>
          <Button asChild><Link href="/">Go Home</Link></Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SEO
        title={`${data.name} Tutoring — Expert Home & Online Tutors`}
        description={`Expert home and online tutors in ${data.name}. Covering ${data.curricula.slice(0, 3).join(", ")} and more. Serving ${data.cities.slice(0, 3).join(", ")}.`}
        canonical={`/regions/${region}`}
      />
      {/* Hero */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%)", backgroundSize: "80px 80px" }} />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial="hidden" animate="visible" className="max-w-3xl">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <span className="text-5xl">{data.flag}</span>
              <span className="bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-medium">{data.name}</span>
            </motion.div>
            <motion.h1 custom={1} variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-4">{data.tagline}</motion.h1>
            <motion.p custom={2} variants={fadeUp} className="text-xl text-white/75 mb-10">{data.hero}</motion.p>
            <motion.div custom={3} variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full h-13 px-10">
                <Link href="/assessment">Start AI Assessment <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
              <a href="https://wa.me/923340917037" target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 border border-white/30 text-white rounded-full h-13 px-10 text-base font-semibold hover:bg-white/10 transition-colors">
                <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main */}
            <div className="lg:col-span-2 space-y-12">
              {/* Curricula */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <h2 className="text-2xl font-bold text-primary mb-6">Curricula We Cover</h2>
                <div className="grid grid-cols-2 gap-3">
                  {data.curricula.map((c) => (
                    <div key={c} className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="text-sm font-medium text-gray-700">{c}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Subjects */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
                <h2 className="text-2xl font-bold text-primary mb-6">Popular Subjects</h2>
                <div className="flex flex-wrap gap-2">
                  {data.subjects.map((s) => (
                    <span key={s} className="bg-primary/8 text-primary px-4 py-2 rounded-xl text-sm font-medium">{s}</span>
                  ))}
                </div>
              </motion.div>

              {/* Features */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={2}>
                <h2 className="text-2xl font-bold text-primary mb-6">Why Choose Tutoring Galaxy in {data.name}</h2>
                <div className="space-y-3">
                  {data.features.map((f) => (
                    <div key={f} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                      <span className="text-gray-700">{f}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-primary rounded-2xl p-7 text-white sticky top-24">
                <h3 className="text-lg font-bold mb-2">Get Started in {data.name}</h3>
                <p className="text-white/70 text-sm mb-6">Take the AI assessment or book a free trial today.</p>

                <div className="space-y-3 mb-6">
                  {data.cities.slice(0, 5).map((city) => (
                    <div key={city} className="flex items-center gap-2 text-sm text-white/80">
                      <MapPin className="w-4 h-4 text-accent" />
                      {city}
                    </div>
                  ))}
                </div>

                <Button asChild className="w-full bg-accent text-primary hover:bg-accent/90 font-bold rounded-xl mb-3">
                  <Link href="/assessment">Start AI Assessment</Link>
                </Button>
                <a href="https://wa.me/923340917037" target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full border border-white/20 text-white rounded-xl py-2.5 text-sm font-semibold hover:bg-white/10 transition-colors">
                  <MessageCircle className="w-4 h-4" /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Ready to Find a Tutor in {data.name}?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">Browse our verified tutors or take the AI assessment for personalized recommendations.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 rounded-full px-10">
              <Link href="/tutors">Browse Tutors <ArrowRight className="ml-2 w-5 h-5" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary text-primary rounded-full px-10">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
