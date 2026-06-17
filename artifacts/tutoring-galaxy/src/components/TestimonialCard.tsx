import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

const REVIEWS = [
  {
    name: "Aisha Khan",
    role: "Parent",
    location: "Islamabad, Pakistan",
    flag: "🇵🇰",
    avatar: "A",
    color: "bg-emerald-500",
    subject: "O-Level Mathematics",
    before: "D",
    after: "A*",
    quote:
      "My daughter went from failing to top of her class in just 8 weeks. The AI assessment identified exactly where she was struggling and the tutor built a laser-focused plan.",
  },
  {
    name: "Lena Schneider",
    role: "Parent",
    location: "Dubai, UAE",
    flag: "🇦🇪",
    avatar: "L",
    color: "bg-red-500",
    subject: "IB Mathematics HL",
    before: "4",
    after: "7",
    quote:
      "IB Maths HL score improved from 4 to 7 before final exams. The tutor understood the IB curriculum inside out — absolutely worth every session.",
  },
  {
    name: "Sarah Mitchell",
    role: "Parent",
    location: "London, UK",
    flag: "🇬🇧",
    avatar: "S",
    color: "bg-blue-600",
    subject: "GCSE English & Sciences",
    before: "C/C",
    after: "A/A*",
    quote:
      "Both my children improved dramatically. The tutors are knowledgeable, patient, and genuinely invested. Best educational decision we've made.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.5 } }),
};

export default function TestimonialCard() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">Real Results</p>
          <h2 className="text-3xl font-bold text-primary">What Families Say About Us</h2>
          <div className="flex items-center justify-center gap-1.5 mt-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-sm text-muted-foreground ml-1">4.9 / 5.0 · 1,250+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col"
            >
              <Quote className="w-7 h-7 text-primary/20 mb-3" />

              <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-5 italic">"{r.quote}"</p>

              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 ${r.color} rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {r.avatar}
                </div>
                <div>
                  <p className="font-semibold text-primary text-sm">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.role} · {r.flag} {r.location}</p>
                  <div className="flex gap-0.5 mt-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5 text-sm">
                <span className="font-bold text-red-400">{r.before}</span>
                <span className="text-gray-400">→</span>
                <span className="font-bold text-emerald-500">{r.after}</span>
                <span className="text-gray-400 mx-1">·</span>
                <span className="text-gray-500 text-xs">{r.subject}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
