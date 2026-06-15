import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Star, Trophy, TrendingUp, Users, BookOpen, Award, CheckCircle2, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import SEO from "@/components/SEO";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const FEATURES = [
  { icon: TrendingUp, title: "Monthly Reassessment", desc: "Track your progress with AI-powered reassessments every month to measure real growth.", color: "text-violet-600 bg-violet-50" },
  { icon: BookOpen, title: "Personalized Study Plan", desc: "Your AI creates and updates your study roadmap based on your latest results.", color: "text-blue-600 bg-blue-50" },
  { icon: Users, title: "Dedicated Tutor Support", desc: "One expert tutor assigned to your journey for consistency and rapport.", color: "text-emerald-600 bg-emerald-50" },
  { icon: Star, title: "Parent Progress Reports", desc: "Detailed monthly reports sent directly to parents with insights and next steps.", color: "text-yellow-600 bg-yellow-50" },
  { icon: Trophy, title: "Star Awards & Recognition", desc: "Earn Diamond, Gold, Silver, and Bronze Stars based on your Growing Stars Score.", color: "text-orange-600 bg-orange-50" },
  { icon: Award, title: "Career Guidance Roadmap", desc: "AI-driven career pathway recommendations aligned with your strengths and goals.", color: "text-pink-600 bg-pink-50" },
];

const PLANS = [
  {
    name: "Starter",
    price: "PKR 3,500",
    period: "/month",
    desc: "Perfect for students beginning their journey",
    features: ["Monthly AI Assessment", "2 Tutor Sessions/month", "Parent Progress Report", "Basic Career Guidance"],
    highlight: false,
  },
  {
    name: "Growing Star",
    price: "PKR 7,500",
    period: "/month",
    desc: "Most popular — comprehensive support",
    features: ["Monthly AI Assessment", "8 Tutor Sessions/month", "Detailed Parent Reports", "Career Guidance Roadmap", "Star Awards Eligibility", "WhatsApp Priority Support"],
    highlight: true,
  },
  {
    name: "Diamond",
    price: "PKR 14,000",
    period: "/month",
    desc: "Elite program for top achievers",
    features: ["Weekly AI Assessment", "Unlimited Tutor Sessions", "Weekly Parent Reports", "Full Career Planning", "Scholarship Opportunities", "University Application Support", "24/7 Priority Support"],
    highlight: false,
  },
];

export default function GrowingStars() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Growing Stars Program — Track Progress & Earn Awards"
        description="Join the Growing Stars Program for monthly AI assessments, personalised learning plans, dedicated tutor support and a chance to earn Diamond, Gold, Silver and Bronze Star awards."
        canonical="/growing-stars"
      />
      {/* Hero */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%)", backgroundSize: "80px 80px" }} />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4 text-accent" /> Exclusive Program
            </motion.div>
            <motion.h1 custom={1} variants={fadeUp} className="text-4xl md:text-6xl font-bold mb-6">
              Growing Stars Program
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} className="text-xl text-white/75 max-w-2xl mx-auto mb-10">
              A complete learning ecosystem designed to nurture your talent, track your progress, and guide you toward a successful future.
            </motion.p>
            <motion.div custom={3} variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full h-14 px-10">
                Join Growing Stars <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <a href="https://wa.me/923340917037" target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 border border-white/30 text-white rounded-full h-14 px-10 text-base font-semibold hover:bg-white/10 transition-colors">
                <MessageCircle className="w-5 h-5" /> Ask on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary mb-4">Everything You Need to Excel</motion.h2>
            <motion.p custom={1} variants={fadeUp} className="text-muted-foreground max-w-xl mx-auto">A holistic program combining AI technology with human expertise</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <motion.div key={f.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${f.color}`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-14">
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary mb-4">Choose Your Plan</motion.h2>
            <motion.p custom={1} variants={fadeUp} className="text-muted-foreground max-w-xl mx-auto">Flexible options for every student's needs and goals</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PLANS.map((plan, i) => (
              <motion.div key={plan.name} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className={`rounded-2xl p-7 border ${plan.highlight ? "bg-primary text-white border-primary shadow-xl shadow-primary/20 scale-105" : "bg-white border-gray-100 shadow-sm"}`}>
                {plan.highlight && (
                  <div className="text-center mb-4">
                    <span className="bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full">Most Popular</span>
                  </div>
                )}
                <h3 className={`text-xl font-bold mb-1 ${plan.highlight ? "text-white" : "text-primary"}`}>{plan.name}</h3>
                <p className={`text-sm mb-4 ${plan.highlight ? "text-white/70" : "text-muted-foreground"}`}>{plan.desc}</p>
                <div className="mb-6">
                  <span className={`text-4xl font-bold ${plan.highlight ? "text-accent" : "text-primary"}`}>{plan.price}</span>
                  <span className={`text-sm ${plan.highlight ? "text-white/60" : "text-muted-foreground"}`}>{plan.period}</span>
                </div>
                <div className="space-y-3 mb-7">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? "text-accent" : "text-emerald-500"}`} />
                      <span className={`text-sm ${plan.highlight ? "text-white/80" : "text-gray-700"}`}>{f}</span>
                    </div>
                  ))}
                </div>
                <a href="https://wa.me/923340917037" target="_blank" rel="noreferrer"
                  className={`flex items-center justify-center w-full py-3 rounded-xl font-bold text-sm transition-colors ${plan.highlight ? "bg-accent text-primary hover:bg-accent/90" : "bg-primary text-white hover:bg-primary/90"}`}>
                  Get Started <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Become a Growing Star?</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">Take the AI assessment first to find out your current level, then join the program.</p>
          <Button asChild size="lg" className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full px-10">
            <Link href="/assessment">Start with AI Assessment <ArrowRight className="ml-2 w-5 h-5" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
