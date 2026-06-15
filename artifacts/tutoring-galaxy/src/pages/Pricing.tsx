import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import {
  CheckCircle2, X, ArrowRight, Star, Zap, Home, Crown,
  ChevronDown, MessageCircle, Shield, Clock, Users, Award
} from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";
import { useCountry } from "@/contexts/CountryContext";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" } }),
};

type BillingCycle = "session" | "monthly";

interface PriceMap {
  Pakistan: { session: string; monthly: string; currency: string };
  UAE: { session: string; monthly: string; currency: string };
  UK: { session: string; monthly: string; currency: string };
  Australia: { session: string; monthly: string; currency: string };
}

const PLANS = [
  {
    key: "online",
    name: "Online",
    tagline: "Perfect for remote learners",
    icon: Zap,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
    popular: false,
    prices: {
      Pakistan:  { session: "PKR 2,500", monthly: "PKR 18,000", currency: "PKR" },
      UAE:       { session: "AED 150",   monthly: "AED 1,100",  currency: "AED" },
      UK:        { session: "£32",        monthly: "£230",        currency: "GBP" },
      Australia: { session: "AU$55",     monthly: "AU$400",     currency: "AUD" },
    } as PriceMap,
    description: "Live, interactive sessions via video call with screen sharing, digital whiteboard, and session recordings.",
    features: [
      { label: "Live video sessions", included: true },
      { label: "Digital whiteboard & screen share", included: true },
      { label: "Session recordings", included: true },
      { label: "Homework review & feedback", included: true },
      { label: "Progress reports (monthly)", included: true },
      { label: "WhatsApp tutor access", included: true },
      { label: "AI assessment included", included: true },
      { label: "Home visit", included: false },
      { label: "Dedicated tutor guaranteed", included: false },
      { label: "Priority scheduling", included: false },
      { label: "Parent progress calls", included: false },
    ],
    cta: "Start Online",
    color: "border-blue-200 hover:border-blue-400",
    badgeColor: "",
  },
  {
    key: "home",
    name: "Home",
    tagline: "Most popular choice",
    icon: Home,
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
    popular: true,
    prices: {
      Pakistan:  { session: "PKR 3,500", monthly: "PKR 25,000", currency: "PKR" },
      UAE:       { session: "AED 200",   monthly: "AED 1,450",  currency: "AED" },
      UK:        { session: "£48",        monthly: "£340",        currency: "GBP" },
      Australia: { session: "AU$80",     monthly: "AU$570",     currency: "AUD" },
    } as PriceMap,
    description: "Expert tutor visits your home at a scheduled time. Ideal for students who learn best face-to-face.",
    features: [
      { label: "Live video sessions", included: true },
      { label: "Digital whiteboard & screen share", included: true },
      { label: "Session recordings", included: true },
      { label: "Homework review & feedback", included: true },
      { label: "Progress reports (monthly)", included: true },
      { label: "WhatsApp tutor access", included: true },
      { label: "AI assessment included", included: true },
      { label: "Home visit", included: true },
      { label: "Dedicated tutor guaranteed", included: false },
      { label: "Priority scheduling", included: false },
      { label: "Parent progress calls", included: false },
    ],
    cta: "Book Home Tutor",
    color: "border-primary",
    badgeColor: "bg-primary text-white",
  },
  {
    key: "premium",
    name: "Premium",
    tagline: "Maximum results, guaranteed",
    icon: Crown,
    iconColor: "text-yellow-600",
    iconBg: "bg-yellow-50",
    popular: false,
    prices: {
      Pakistan:  { session: "PKR 5,000", monthly: "PKR 36,000", currency: "PKR" },
      UAE:       { session: "AED 300",   monthly: "AED 2,150",  currency: "AED" },
      UK:        { session: "£68",        monthly: "£490",        currency: "GBP" },
      Australia: { session: "AU$120",    monthly: "AU$860",     currency: "AUD" },
    } as PriceMap,
    description: "Our flagship package with a dedicated tutor, weekly parent calls, priority booking, and a performance guarantee.",
    features: [
      { label: "Live video sessions", included: true },
      { label: "Digital whiteboard & screen share", included: true },
      { label: "Session recordings", included: true },
      { label: "Homework review & feedback", included: true },
      { label: "Progress reports (monthly)", included: true },
      { label: "WhatsApp tutor access", included: true },
      { label: "AI assessment included", included: true },
      { label: "Home visit", included: true },
      { label: "Dedicated tutor guaranteed", included: true },
      { label: "Priority scheduling", included: true },
      { label: "Parent progress calls (weekly)", included: true },
    ],
    cta: "Go Premium",
    color: "border-yellow-300 hover:border-yellow-500",
    badgeColor: "bg-yellow-400 text-primary",
  },
];

const COMPARISON_FEATURES = [
  "Live video sessions",
  "Digital whiteboard & screen share",
  "Session recordings",
  "Homework review & feedback",
  "Progress reports",
  "WhatsApp tutor access",
  "AI assessment included",
  "Home visit",
  "Dedicated tutor guaranteed",
  "Priority scheduling",
  "Parent progress calls",
];

const FAQS = [
  {
    q: "Can I change my plan later?",
    a: "Yes — you can upgrade or downgrade at any time. If you upgrade mid-month, we'll pro-rate the difference. If you downgrade, the change takes effect at the start of the next billing cycle.",
  },
  {
    q: "Is the free trial really free?",
    a: "Absolutely. Your first session (up to 60 minutes) is completely free with no credit card required. We want you to experience the quality of our tutors before committing.",
  },
  {
    q: "How are tutors matched to my child?",
    a: "After the AI Star Finder Assessment, we match students with tutors based on subject expertise, curriculum experience, learning style, and location (for Home sessions). You can request a different tutor at any time.",
  },
  {
    q: "What subjects are covered?",
    a: "We cover Mathematics, Physics, Chemistry, Biology, English, Economics, Computer Science, and many more. We specialise in Matric, FSc, O-Level, A-Level, IB, GCSE, HSC, VCE, and university preparation.",
  },
  {
    q: "Are sessions available on weekends?",
    a: "Yes. Our tutors are available 7 days a week, including weekends and school holidays. You choose the schedule that works for your family.",
  },
  {
    q: "Do you offer group sessions?",
    a: "We focus on 1-to-1 personalised tutoring to maximise results. However, sibling pairs (2 students from the same household) can share a session at a reduced per-student rate — contact us to arrange.",
  },
  {
    q: "What if I'm not satisfied?",
    a: "We offer a satisfaction guarantee. If you're not happy with your tutor after the first paid session, we'll match you with a different tutor at no extra cost. Premium plan students have grade improvement guaranteed or we provide additional sessions free.",
  },
];

const TRUST_BADGES = [
  { icon: Shield, label: "Satisfaction Guaranteed", desc: "Or your money back on the first session" },
  { icon: Clock, label: "Flexible Scheduling", desc: "7 days a week, including holidays" },
  { icon: Users, label: "Verified Expert Tutors", desc: "Background-checked & curriculum-certified" },
  { icon: Award, label: "Grade Improvement", desc: "95% of students improve within 6 weeks" },
];

export default function Pricing() {
  const { openBooking } = useBooking();
  const { country } = useCountry();
  const [billing, setBilling] = useState<BillingCycle>("session");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Tutoring Prices & Plans — Online & Home Tutoring"
        description="Flexible tutoring plans across Pakistan, UAE, UK and Australia. Online from PKR 2,500 / AED 150 / £32 per session. First session is completely free. No commitment required."
        canonical="/pricing"
      />
      {/* Hero */}
      <section className="bg-primary text-white pt-20 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%)", backgroundSize: "60px 60px" }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial="hidden" animate="visible">
            <motion.div custom={0} variants={fadeUp} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4 text-accent fill-accent" />
              First session is completely free
            </motion.div>
            <motion.h1 custom={1} variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              Simple, Transparent Pricing
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} className="text-white/70 text-xl max-w-2xl mx-auto mb-8">
              Choose the plan that fits your child's needs. All plans include a free AI assessment and our tutor matching guarantee.
            </motion.p>

            {/* Billing toggle */}
            <motion.div custom={3} variants={fadeUp} className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl p-1.5">
              <button
                onClick={() => setBilling("session")}
                className={cn(
                  "px-5 py-2 rounded-xl text-sm font-semibold transition-all",
                  billing === "session" ? "bg-white text-primary shadow-sm" : "text-white/70 hover:text-white"
                )}
              >
                Per Session
              </button>
              <button
                onClick={() => setBilling("monthly")}
                className={cn(
                  "px-5 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2",
                  billing === "monthly" ? "bg-white text-primary shadow-sm" : "text-white/70 hover:text-white"
                )}
              >
                Monthly
                <span className="bg-accent text-primary text-[10px] font-bold px-2 py-0.5 rounded-full">Save 20%</span>
              </button>
            </motion.div>

            <motion.p custom={4} variants={fadeUp} className="mt-4 text-white/50 text-sm">
              Showing prices for {country.flag} {country.name} in {country.currency}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="container mx-auto px-4 -mt-20 relative z-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => {
            const priceData = plan.prices[country.name as keyof PriceMap];
            const price = billing === "session" ? priceData.session : priceData.monthly;
            const Icon = plan.icon;

            return (
              <motion.div
                key={plan.key}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className={cn(
                  "relative bg-white rounded-3xl border-2 p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                  plan.popular ? "border-primary ring-4 ring-primary/10" : plan.color
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                      ⭐ Most Popular
                    </span>
                  </div>
                )}

                <div className={`w-12 h-12 ${plan.iconBg} rounded-2xl flex items-center justify-center mb-5`}>
                  <Icon className={`w-6 h-6 ${plan.iconColor}`} />
                </div>

                <h3 className="text-2xl font-bold text-primary mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6">{plan.tagline}</p>

                <div className="mb-2">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={`${plan.key}-${billing}-${country.name}`}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="text-3xl font-bold text-primary"
                    >
                      {price}
                    </motion.p>
                  </AnimatePresence>
                  <p className="text-sm text-muted-foreground">
                    {billing === "session" ? "per session (60 min)" : "per month (8 sessions)"}
                  </p>
                </div>

                <p className="text-sm text-gray-600 leading-relaxed mb-6 pt-4 border-t border-gray-100">
                  {plan.description}
                </p>

                <Button
                  onClick={() => openBooking({ plan: plan.name })}
                  className={cn(
                    "w-full rounded-xl font-bold mb-6",
                    plan.popular
                      ? "bg-primary text-white hover:bg-primary/90"
                      : "bg-gray-100 text-primary hover:bg-gray-200"
                  )}
                >
                  {plan.cta} <ArrowRight className="ml-2 w-4 h-4" />
                </Button>

                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f.label} className="flex items-center gap-3 text-sm">
                      {f.included ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-gray-300 shrink-0" />
                      )}
                      <span className={f.included ? "text-gray-800" : "text-gray-400"}>{f.label}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Free trial note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          All plans start with a <strong>free 60-minute trial session</strong> — no credit card required. &nbsp;
          <a href="https://wa.me/923340917037" target="_blank" rel="noreferrer" className="text-primary font-semibold hover:underline">
            Book via WhatsApp
          </a>
        </motion.p>
      </section>

      {/* Trust Badges */}
      <section className="bg-gray-50 py-16 border-y">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {TRUST_BADGES.map((badge, i) => (
              <motion.div
                key={badge.label}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="flex flex-col items-center text-center gap-3"
              >
                <div className="w-12 h-12 bg-white border border-gray-200 rounded-2xl flex items-center justify-center shadow-sm">
                  <badge.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-bold text-primary text-sm">{badge.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{badge.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Compare Plans</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary">
              Everything You Get
            </motion.h2>
          </motion.div>

          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="text-left py-4 pr-4 text-sm font-semibold text-muted-foreground w-2/5">Feature</th>
                  {PLANS.map((plan) => (
                    <th key={plan.key} className="py-4 px-2 text-center">
                      <div className={cn(
                        "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-bold",
                        plan.popular ? "bg-primary text-white" : "bg-gray-100 text-gray-700"
                      )}>
                        <plan.icon className="w-3.5 h-3.5" />
                        {plan.name}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_FEATURES.map((feature, i) => (
                  <tr
                    key={feature}
                    className={cn("border-b border-gray-50 hover:bg-gray-50/60 transition-colors", i % 2 === 0 && "bg-gray-50/30")}
                  >
                    <td className="py-3.5 pr-4 text-sm text-gray-700 font-medium">{feature}</td>
                    {PLANS.map((plan) => {
                      const f = plan.features.find((f) => f.label.startsWith(feature.split("(")[0].trim()));
                      return (
                        <td key={plan.key} className="py-3.5 px-2 text-center">
                          {f?.included ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                          ) : (
                            <X className="w-5 h-5 text-gray-200 mx-auto" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                {/* Price row */}
                <tr className="border-t-2 border-gray-200 bg-gray-50">
                  <td className="py-4 pr-4 text-sm font-bold text-primary">Price ({billing === "session" ? "per session" : "per month"})</td>
                  {PLANS.map((plan) => {
                    const priceData = plan.prices[country.name as keyof PriceMap];
                    return (
                      <td key={plan.key} className="py-4 px-2 text-center">
                        <span className={cn("font-bold text-sm", plan.popular ? "text-primary text-base" : "text-gray-700")}>
                          {billing === "session" ? priceData.session : priceData.monthly}
                        </span>
                      </td>
                    );
                  })}
                </tr>
                {/* CTA row */}
                <tr>
                  <td className="py-4 pr-4" />
                  {PLANS.map((plan) => (
                    <td key={plan.key} className="py-4 px-2 text-center">
                      <Button
                        size="sm"
                        onClick={() => openBooking({ plan: plan.name })}
                        className={cn(
                          "rounded-xl text-xs font-bold",
                          plan.popular ? "bg-primary text-white hover:bg-primary/90" : "bg-gray-100 text-primary hover:bg-gray-200"
                        )}
                      >
                        {plan.cta}
                      </Button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.p variants={fadeUp} className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">FAQ</motion.p>
            <motion.h2 custom={1} variants={fadeUp} className="text-3xl md:text-4xl font-bold text-primary">Common Questions</motion.h2>
          </motion.div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                >
                  <span className="font-semibold text-primary text-sm md:text-base">{faq.q}</span>
                  <ChevronDown className={cn("w-5 h-5 text-muted-foreground shrink-0 transition-transform", openFaq === i && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 20px 20px, white 2%, transparent 0%)", backgroundSize: "40px 40px" }} />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-center justify-between gap-8 max-w-5xl mx-auto"
          >
            <motion.div variants={fadeUp}>
              <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Get Started Today</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Your Child's First Session is Free
              </h2>
              <p className="text-white/70 text-lg max-w-xl">
                No commitment. No credit card. Just 60 minutes with one of our expert tutors — and you'll see the difference.
              </p>
              <div className="flex flex-wrap gap-6 mt-6">
                {[
                  { value: "Free", label: "First Trial Session" },
                  { value: "95%", label: "Success Rate" },
                  { value: "4.9★", label: "Average Rating" },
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
              <Button
                size="lg"
                onClick={() => openBooking({})}
                className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full h-14 px-10 text-base shadow-lg shadow-accent/30"
              >
                Book Free Trial Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <a
                href="https://wa.me/923340917037"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white rounded-full h-12 px-8 text-sm font-semibold hover:bg-white/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Ask Us on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
