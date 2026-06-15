import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Star, Globe2, Users, Award, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import SEO from "@/components/SEO";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function About() {
  return (
    <div className="min-h-screen">
      <SEO
        title="About Us — Our Story & Mission"
        description="Learn how Tutoring Galaxy is helping 50,000+ students across Pakistan, UAE, UK and Australia achieve academic excellence through expert tutors and AI-powered personalised learning."
        canonical="/about"
      />
      {/* Hero */}
      <section className="bg-primary text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" animate="visible" className="max-w-3xl">
            <motion.p variants={fadeUp} className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Story</motion.p>
            <motion.h1 custom={1} variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-6">
              Where Every Student Shines
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} className="text-xl text-white/75 leading-relaxed">
              Tutoring Galaxy was founded with a simple but powerful belief: every student has the potential to excel. Through AI-powered assessments, expert tutors, and personalized learning paths, we're helping students across 4 countries unlock their true potential.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: "50,000+", label: "Students Assessed", color: "text-violet-600" },
              { icon: Globe2, value: "4", label: "Countries Served", color: "text-blue-600" },
              { icon: Star, value: "100+", label: "Expert Tutors", color: "text-yellow-500" },
              { icon: Award, value: "98%", label: "Parent Satisfaction", color: "text-emerald-600" },
            ].map((s, i) => (
              <motion.div key={s.label} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="text-center">
                <div className={`w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-3 ${s.color}`}>
                  <s.icon className="w-6 h-6" />
                </div>
                <p className="text-3xl font-bold text-primary">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.p variants={fadeUp} className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Our Mission</motion.p>
              <motion.h2 custom={1} variants={fadeUp} className="text-3xl font-bold text-primary mb-6">
                Nurturing Today's Talent, Building Tomorrow's Leaders
              </motion.h2>
              <motion.p custom={2} variants={fadeUp} className="text-muted-foreground leading-relaxed mb-6">
                At Tutoring Galaxy, we believe that quality education should be accessible to every student, regardless of their location or background. Our platform combines expert human tutors with cutting-edge AI technology to deliver personalized learning experiences that produce measurable results.
              </motion.p>
              <motion.div custom={3} variants={fadeUp} className="space-y-3">
                {[
                  "AI-powered assessments that identify every student's unique strengths and gaps",
                  "Personalized learning paths created by our AI for each individual student",
                  "Verified expert tutors with proven track records of grade improvements",
                  "Growing Stars Program for ongoing progress tracking and recognition",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="bg-primary rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">The Growing Stars Program</h3>
              <p className="text-white/75 text-sm leading-relaxed mb-6">
                Our flagship program provides students with a complete learning ecosystem — monthly reassessments, personalized study plans, expert tutor support, parent progress reports, and a clear career roadmap.
              </p>
              <div className="space-y-3">
                {[
                  "Monthly AI reassessments to track growth",
                  "Dedicated tutor for consistent support",
                  "Detailed parent progress reports",
                  "Career guidance and pathway planning",
                  "Star Awards & Scholarship recognition",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                    <span className="text-sm text-white/80">{item}</span>
                  </div>
                ))}
              </div>
              <Button asChild className="w-full mt-6 bg-accent text-primary hover:bg-accent/90 font-bold rounded-xl">
                <Link href="/growing-stars">Learn More</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-primary mb-4">We Serve Students Worldwide</motion.h2>
            <motion.p custom={1} variants={fadeUp} className="text-muted-foreground mb-12 max-w-xl mx-auto">Quality education across 4 countries</motion.p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { flag: "🇵🇰", country: "Pakistan", slug: "pakistan", desc: "Home tutoring in all major cities" },
              { flag: "🇦🇪", country: "UAE", slug: "uae", desc: "Expert tutors across Dubai & Abu Dhabi" },
              { flag: "🇬🇧", country: "United Kingdom", slug: "uk", desc: "Online tutoring for UK students" },
              { flag: "🇦🇺", country: "Australia", slug: "australia", desc: "Supporting students across Australia" },
            ].map((r, i) => (
              <motion.div key={r.country} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <Link href={`/regions/${r.slug}`}>
                  <div className="bg-gray-50 rounded-2xl p-6 cursor-pointer hover:-translate-y-1 transition-transform border border-gray-100">
                    <span className="text-4xl block mb-3">{r.flag}</span>
                    <p className="font-bold text-primary text-sm mb-1">{r.country}</p>
                    <p className="text-xs text-muted-foreground">{r.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">Take the AI assessment and discover your personalized learning path today.</p>
          <Button asChild size="lg" className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full px-10">
            <Link href="/assessment">Start Your Assessment Now <ArrowRight className="ml-2 w-5 h-5" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
