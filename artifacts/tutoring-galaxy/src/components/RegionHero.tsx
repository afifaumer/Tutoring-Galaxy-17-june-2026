import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

interface RegionHeroProps {
  flag: string;
  regionName: string;
  tagline: string;
  subtitle: string;
  syllabusTags: string[];
  heroImage: string;
  whatsappMessage: string;
}

export default function RegionHero({
  flag,
  regionName,
  tagline,
  subtitle,
  syllabusTags,
  heroImage,
  whatsappMessage,
}: RegionHeroProps) {
  const { openBooking } = useBooking();

  return (
    <section className="bg-primary text-white py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%)", backgroundSize: "80px 80px" }} />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Text column */}
          <motion.div initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              <span className="text-5xl">{flag}</span>
              <span className="bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm font-medium">{regionName}</span>
            </motion.div>
            <motion.h1 custom={1} variants={fadeUp} className="text-4xl md:text-5xl font-bold mb-4">{tagline}</motion.h1>
            <motion.p custom={2} variants={fadeUp} className="text-xl text-white/75 mb-6">{subtitle}</motion.p>

            {/* Syllabus tags */}
            <motion.div custom={3} variants={fadeUp} className="flex flex-wrap gap-2 mb-8">
              {syllabusTags.map((tag) => (
                <span key={tag} className="bg-white/10 border border-white/20 text-white/90 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div custom={4} variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={openBooking}
                className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full h-13 px-10"
              >
                Book Free Trial
              </Button>
              <a
                href={`https://wa.me/923340917037?text=${encodeURIComponent(whatsappMessage)}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 border border-white/30 text-white rounded-full h-13 px-10 text-base font-semibold hover:bg-white/10 transition-colors"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp Now
              </a>
            </motion.div>
          </motion.div>

          {/* Image column — desktop only */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center"
          >
            <img
              src={heroImage}
              alt={`${regionName} tutoring`}
              className="w-full h-auto max-h-80 object-cover rounded-2xl opacity-90 shadow-2xl"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
