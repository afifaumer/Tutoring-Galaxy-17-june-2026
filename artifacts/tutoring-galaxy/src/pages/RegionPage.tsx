import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle, MapPin, Facebook, Instagram } from "lucide-react";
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
  islamabadAreas?: string[];
  islamabadSchools?: string[];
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
    islamabadAreas: [
      "F-6", "F-7", "F-8", "F-10", "F-11",
      "G-9", "G-10", "G-11",
      "E-7", "I-8", "I-9",
      "DHA Phase 1 & 2", "Bahria Town", "Margalla Town",
    ],
    islamabadSchools: [
      "Roots Millennium Schools",
      "Beaconhouse School System",
      "The City School",
      "Froebel's International School",
      "Headstart School",
      "Army Public School (APS)",
      "FG Public Schools",
      "Fazaia Inter College",
      "PAF Chapter Schools",
      "Islamabad Model Colleges",
    ],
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

const ISLAMABAD_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which areas of Islamabad do you offer home tutoring in?",
      "acceptedAnswer": { "@type": "Answer", "text": "We provide home tutoring across all major Islamabad sectors including F-6, F-7, F-8, F-10, F-11, G-9, G-10, G-11, E-7, I-8, I-9, DHA Phase 1 & 2, Bahria Town, and Margalla Town. Online tutoring is available to all Islamabad students regardless of location." },
    },
    {
      "@type": "Question",
      "name": "Do you offer MDCAT preparation tutoring for Islamabad students?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. We have dedicated MDCAT specialist tutors based in Islamabad who cover the full PMC syllabus — Biology, Chemistry, Physics, and English. Our tutors are familiar with Islamabad test centre schedules and PMC registration requirements." },
    },
    {
      "@type": "Question",
      "name": "What are typical home tutor rates in Islamabad?",
      "acceptedAnswer": { "@type": "Answer", "text": "Home tutor rates in Islamabad typically range from PKR 3,000 to PKR 8,000 per session depending on the subject, curriculum level (Matric, O Level, A Level), and tutor experience. Your first trial session is completely free with no commitment required." },
    },
    {
      "@type": "Question",
      "name": "Can I get an O Level or A Level tutor in Islamabad?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. We have Cambridge-certified O Level and A Level tutors available for home sessions across all major Islamabad sectors. Our tutors cover the full Cambridge International syllabus for subjects including Mathematics, Physics, Chemistry, Biology, English, and Economics." },
    },
    {
      "@type": "Question",
      "name": "Which Islamabad schools do your tutors specialise in supporting?",
      "acceptedAnswer": { "@type": "Answer", "text": "Our Islamabad tutors regularly support students from Roots Millennium Schools, Beaconhouse, The City School, Froebel's International, Headstart School, Army Public School (APS), FG Public Schools, Fazaia Inter College, and Islamabad Model Colleges." },
    },
  ],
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
        title={region === "pakistan" ? "Home Tutor in Islamabad, Lahore & Karachi — O Level, MDCAT & Matric" : `${data.name} Tutoring — Expert Home & Online Tutors`}
        description={region === "pakistan" ? "Expert home tutors across Islamabad (F-6, F-7, F-8, DHA, Bahria Town), Lahore and Karachi. O Level, A Level, Matric, FSc, MDCAT & ECAT specialists. First trial session free." : `Expert home and online tutors in ${data.name}. Covering ${data.curricula.slice(0, 3).join(", ")} and more. Serving ${data.cities.slice(0, 3).join(", ")}.`}
        canonical={`/regions/${region}`}
        schema={region === "pakistan" ? [ISLAMABAD_FAQ_SCHEMA] : undefined}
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
                  {data.subjects.map((s) => {
                    const slugMap: Record<string, string> = {
                      Mathematics: "mathematics", Physics: "physics", Chemistry: "chemistry",
                      Biology: "biology", English: "english", Economics: "economics",
                    };
                    const slug = slugMap[s];
                    return slug ? (
                      <Link key={s} href={`/subjects/${slug}`} className="bg-primary/8 text-primary px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary/15 transition-colors">{s}</Link>
                    ) : (
                      <span key={s} className="bg-primary/8 text-primary px-4 py-2 rounded-xl text-sm font-medium">{s}</span>
                    );
                  })}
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

              {/* Islamabad-specific sections */}
              {region === "pakistan" && data.islamabadAreas && (
                <>
                  {/* Areas served in Islamabad */}
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={3}>
                    <h2 className="text-2xl font-bold text-primary mb-2">Home Tutoring in Islamabad — Areas We Serve</h2>
                    <p className="text-gray-500 text-sm mb-5">We send qualified home tutors directly to your door across all major Islamabad sectors. <Link href="/tutors" className="text-primary underline underline-offset-2 hover:text-primary/80">Browse tutors available in Islamabad →</Link></p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {data.islamabadAreas.map((area) => (
                        <div key={area} className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3">
                          <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                          <span className="text-sm font-medium text-gray-700">{area}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Islamabad schools */}
                  {data.islamabadSchools && (
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={4}>
                      <h2 className="text-2xl font-bold text-primary mb-2">Islamabad Schools We Support</h2>
                      <p className="text-gray-500 text-sm mb-5">Our tutors are familiar with the syllabi and assessment styles of Islamabad's leading schools and colleges.</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {data.islamabadSchools.map((school) => (
                          <div key={school} className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                            <span className="text-sm font-medium text-gray-700">{school}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Islamabad FAQ */}
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={5}>
                    <h2 className="text-2xl font-bold text-primary mb-6">Islamabad Tutoring — Frequently Asked Questions</h2>
                    <div className="space-y-4">
                      {[
                        {
                          q: "Which areas of Islamabad do you offer home tutoring in?",
                          a: "We cover all major Islamabad sectors including F-6, F-7, F-8, F-10, F-11, G-9, G-10, G-11, E-7, I-8, I-9, DHA Phase 1 & 2, Bahria Town, and Margalla Town. Online tutoring is available to all Islamabad students regardless of sector.",
                        },
                        {
                          q: "Do you offer MDCAT preparation tutoring for Islamabad students?",
                          a: "Yes. We have MDCAT specialist tutors based in Islamabad who cover the full PMC syllabus — Biology, Chemistry, Physics, and English. Our tutors are familiar with Islamabad test centre schedules and PMC registration timelines.",
                        },
                        {
                          q: "What are typical home tutor rates in Islamabad?",
                          a: "Home tutor rates in Islamabad range from PKR 3,000 to PKR 8,000 per session depending on the subject, level (Matric, O Level, A Level), and tutor experience. Your first trial session is completely free — no commitment required.",
                        },
                        {
                          q: "Can I get an O Level or A Level tutor in Islamabad?",
                          a: (
                            <>
                              Yes. We have Cambridge-certified{" "}
                              <Link href="/subjects/mathematics" className="text-primary underline underline-offset-2 hover:text-primary/80">Mathematics</Link>,{" "}
                              <Link href="/subjects/physics" className="text-primary underline underline-offset-2 hover:text-primary/80">Physics</Link>,{" "}
                              <Link href="/subjects/chemistry" className="text-primary underline underline-offset-2 hover:text-primary/80">Chemistry</Link>,{" "}
                              <Link href="/subjects/biology" className="text-primary underline underline-offset-2 hover:text-primary/80">Biology</Link>, and{" "}
                              <Link href="/subjects/economics" className="text-primary underline underline-offset-2 hover:text-primary/80">Economics</Link>{" "}
                              tutors available for home sessions across all Islamabad sectors.
                            </>
                          ),
                        },
                        {
                          q: "Which Islamabad schools do your tutors specialise in?",
                          a: "Our Islamabad tutors regularly support students from Roots Millennium Schools, Beaconhouse, The City School, Froebel's International, Headstart School, Army Public School (APS), FG Public Schools, Fazaia Inter College, and Islamabad Model Colleges.",
                        },
                      ].map(({ q, a }) => (
                        <div key={q} className="bg-gray-50 rounded-xl px-5 py-4">
                          <p className="font-semibold text-gray-900 mb-1.5">{q}</p>
                          <p className="text-sm text-gray-600 leading-relaxed">{a}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-primary rounded-2xl p-7 text-white sticky top-24">
                <h3 className="text-lg font-bold mb-2">Get Started in {data.name}</h3>
                <p className="text-white/70 text-sm mb-6">Take the AI assessment or book a free trial today.</p>

                <div className="space-y-3 mb-6">
                  {data.cities.slice(0, 5).map((city) => (
                    <Link key={city} href={`/tutors?country=${encodeURIComponent(data.name)}`} className="flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors">
                      <MapPin className="w-4 h-4 text-accent" />
                      {city}
                    </Link>
                  ))}
                </div>

                <Button asChild className="w-full bg-accent text-primary hover:bg-accent/90 font-bold rounded-xl mb-3">
                  <Link href="/assessment">Start AI Assessment</Link>
                </Button>
                <a href="https://wa.me/923340917037" target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full border border-white/20 text-white rounded-xl py-2.5 text-sm font-semibold hover:bg-white/10 transition-colors">
                  <MessageCircle className="w-4 h-4" /> WhatsApp Us
                </a>
                <div className="flex items-center justify-center gap-3 mt-4 pt-4 border-t border-white/10">
                  <a href="https://facebook.com/tutoringalaxy" target="_blank" rel="noreferrer"
                    className="flex items-center gap-1.5 text-white/60 hover:text-white text-xs transition-colors">
                    <Facebook className="w-4 h-4" /> Facebook
                  </a>
                  <span className="text-white/20">·</span>
                  <a href="https://instagram.com/tutoringgalaxy" target="_blank" rel="noreferrer"
                    className="flex items-center gap-1.5 text-white/60 hover:text-white text-xs transition-colors">
                    <Instagram className="w-4 h-4" /> Instagram
                  </a>
                </div>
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
            <a
              href={`https://wa.me/923340917037?text=${encodeURIComponent(`Hi, I'm looking for a home tutor in ${data.name}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold rounded-full px-10 h-11 text-base hover:bg-[#1ebe5d] transition-colors"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp Us Now
            </a>
            <Button asChild size="lg" variant="outline" className="border-primary text-primary rounded-full px-10">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
          {region === "pakistan" && (
            <p className="text-xs text-muted-foreground mt-4">We reply within 1 hour · First session is free · No commitment required</p>
          )}
        </div>
      </section>
    </div>
  );
}
