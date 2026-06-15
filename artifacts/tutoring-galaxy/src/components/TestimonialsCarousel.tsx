import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, ArrowRight, Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Aisha Raza",
    role: "Parent",
    location: "Islamabad, Pakistan",
    flag: "🇵🇰",
    subject: "O-Level Mathematics",
    before: "D",
    after: "A*",
    duration: "8 Weeks",
    quote: "My daughter went from failing to top of her class. The AI assessment identified exactly where she was struggling and the tutor designed a laser-focused plan.",
    avatar: "A",
    color: "bg-emerald-500",
  },
  {
    name: "Lena Schneider",
    role: "Parent",
    location: "Dubai, UAE",
    flag: "🇦🇪",
    subject: "IB Mathematics HL",
    before: "4",
    after: "7",
    duration: "6 Weeks",
    quote: "IB Maths HL score improved from 4 to 7 before final exams. The tutor understood the IB curriculum inside out. Absolutely worth every session.",
    avatar: "L",
    color: "bg-red-500",
  },
  {
    name: "Claire Thompson",
    role: "Student",
    location: "Sydney, Australia",
    flag: "🇦🇺",
    subject: "HSC Physics",
    before: "C",
    after: "A",
    duration: "10 Weeks",
    quote: "My ATAR improved by 8 points with their amazing tutors. The personalized sessions and weekly progress checks made all the difference.",
    avatar: "C",
    color: "bg-yellow-500",
  },
  {
    name: "Omar Farooq",
    role: "Parent",
    location: "Lahore, Pakistan",
    flag: "🇵🇰",
    subject: "MDCAT Preparation",
    before: "65%",
    after: "88%",
    duration: "12 Weeks",
    quote: "My son scored 88% in MDCAT after 3 months of intensive preparation. The structured curriculum and expert faculty were exceptional.",
    avatar: "O",
    color: "bg-blue-500",
  },
  {
    name: "Sarah Mitchell",
    role: "Parent",
    location: "London, UK",
    flag: "🇬🇧",
    subject: "GCSE English & Sciences",
    before: "C/C",
    after: "A/A*",
    duration: "14 Weeks",
    quote: "Both my children improved dramatically. The tutors are incredibly knowledgeable and patient. Best educational investment we've made.",
    avatar: "S",
    color: "bg-blue-600",
  },
  {
    name: "Zainab Al-Farsi",
    role: "Student",
    location: "Abu Dhabi, UAE",
    flag: "🇦🇪",
    subject: "A-Level Chemistry",
    before: "C",
    after: "A*",
    duration: "9 Weeks",
    quote: "From a C to A* in just 9 weeks. The AI star finder assessment showed me exactly which topics needed work — it was like having a roadmap to success.",
    avatar: "Z",
    color: "bg-purple-500",
  },
  {
    name: "James O'Brien",
    role: "Parent",
    location: "Melbourne, Australia",
    flag: "🇦🇺",
    subject: "VCE Mathematics",
    before: "55%",
    after: "91%",
    duration: "16 Weeks",
    quote: "My son's VCE Maths score went from 55% to 91%. The tutor's ability to explain complex concepts simply is truly remarkable.",
    avatar: "J",
    color: "bg-orange-500",
  },
  {
    name: "Fatima Khan",
    role: "Parent",
    location: "Karachi, Pakistan",
    flag: "🇵🇰",
    subject: "O-Level Biology & Chemistry",
    before: "B/C",
    after: "A*/A",
    duration: "11 Weeks",
    quote: "Tutoring Galaxy transformed my daughter's confidence and grades. The online sessions were so convenient and the quality was outstanding.",
    avatar: "F",
    color: "bg-pink-500",
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((index: number, dir: number) => {
    setDirection(dir);
    setCurrent(index);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % TESTIMONIALS.length, 1);
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length, -1);
  }, [current, goTo]);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [paused, next]);

  const t = TESTIMONIALS[current];

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
  };

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%)", backgroundSize: "60px 60px" }} />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Real Results</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">What Parents & Students Say</h2>
          <p className="text-white/60 mt-3 text-sm">
            <span className="inline-flex items-center gap-1.5">
              {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-accent text-accent" />)}
            </span>
            {" "}4.9 / 5.0 · Based on 1,250+ reviews across Pakistan, UAE, UK & Australia
          </p>
        </div>

        <div
          className="max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative min-h-[320px] md:min-h-[260px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 h-full">
                  <Quote className="w-8 h-8 text-accent/60 mb-4" />

                  <p className="text-white text-lg md:text-xl leading-relaxed mb-8 italic">
                    "{t.quote}"
                  </p>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 ${t.color} rounded-2xl flex items-center justify-center text-white font-bold text-lg`}>
                        {t.avatar}
                      </div>
                      <div>
                        <p className="font-bold text-white">{t.name}</p>
                        <p className="text-white/60 text-sm">{t.role} · {t.flag} {t.location}</p>
                        <div className="flex gap-0.5 mt-1">
                          {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-accent text-accent" />)}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 bg-white/10 rounded-2xl px-5 py-3 shrink-0">
                      <div className="text-center">
                        <p className="text-xl font-bold text-red-300">{t.before}</p>
                        <p className="text-[10px] text-white/50 uppercase">Before</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/40" />
                      <div className="text-center">
                        <p className="text-xl font-bold text-emerald-400">{t.after}</p>
                        <p className="text-[10px] text-white/50 uppercase">After</p>
                      </div>
                      <div className="ml-2 text-right">
                        <p className="text-xs font-semibold text-white/80">{t.subject}</p>
                        <p className="text-[10px] text-white/50">{t.duration}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i, i > current ? 1 : -1)}
                  className={`rounded-full transition-all duration-300 ${i === current ? "bg-accent w-6 h-2" : "bg-white/30 w-2 h-2"}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
