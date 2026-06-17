import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { MessageCircle, Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";
import { useSubmitLead } from "@workspace/api-client-react";
import SEO from "@/components/SEO";

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", grade: "", subject: "", whatsapp: "" });
  const [submitted, setSubmitted] = useState(false);
  const mutation = useSubmitLead();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(
      {
        data: {
          name: form.name,
          email: "",
          phone: form.whatsapp,
          country: "",
          source: "contact-form",
          message: `Subject: ${form.subject} | Grade: ${form.grade}`,
        },
      },
      { onSuccess: () => setSubmitted(true) }
    );
  };

  return (
    <div className="min-h-screen">
      <SEO
        title="Contact Us — Book a Free Trial or Get Help"
        description="Get in touch with Tutoring Galaxy. Book a free trial class, find an expert tutor, or chat with us on WhatsApp. Serving students in Pakistan, UAE, UK and Australia."
        canonical="/contact"
      />
      {/* Header */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Get in Touch</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Tutoring Galaxy</h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">Have questions? We're here to help. Reach out via WhatsApp, email, or the form below.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}>
                <motion.h2 variants={fadeUp} className="text-2xl font-bold text-primary mb-6">We'd Love to Hear From You</motion.h2>

                {[
                  {
                    icon: MessageCircle,
                    title: "WhatsApp",
                    detail: "+92 334 091 7037",
                    action: "https://wa.me/923340917037",
                    label: "Chat Now",
                    color: "bg-emerald-50 text-emerald-600",
                  },
                  {
                    icon: Phone,
                    title: "Phone",
                    detail: "+92 334 091 7037",
                    action: "tel:+923340917037",
                    label: "Call Us",
                    color: "bg-blue-50 text-blue-600",
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    detail: "info@tutoringgalaxy.com",
                    action: "mailto:info@tutoringgalaxy.com",
                    label: "Email Us",
                    color: "bg-violet-50 text-violet-600",
                  },
                  {
                    icon: MapPin,
                    title: "Location",
                    detail: "Islamabad, Pakistan — Serving Worldwide",
                    color: "bg-orange-50 text-orange-600",
                  },
                ].map((item, i) => (
                  <motion.div key={item.title} custom={i} variants={fadeUp}
                    className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color}`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-primary text-sm">{item.title}</p>
                      <p className="text-muted-foreground text-sm">{item.detail}</p>
                      {item.action && (
                        <a href={item.action} target="_blank" rel="noreferrer"
                          className="text-xs font-semibold text-primary hover:underline mt-1 inline-block">
                          {item.label}
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  className="bg-emerald-50 border border-emerald-200 rounded-2xl p-10 text-center h-full flex flex-col items-center justify-center">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
                  <h3 className="text-2xl font-bold text-primary mb-2">Message Received!</h3>
                  <p className="text-muted-foreground max-w-sm">Thank you for reaching out. Our team will contact you within 1 hour via WhatsApp or email.</p>
                </motion.div>
              ) : (
                <motion.form
                  initial="hidden" whileInView="visible" viewport={{ once: true }}
                  variants={fadeUp}
                  onSubmit={handleSubmit}
                  className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-5"
                >
                  <h3 className="text-xl font-bold text-primary">Send Us a Message</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                      <input required value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        placeholder="Ahmed Raza" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Grade / Level *</label>
                      <select required value={form.grade} onChange={e => setForm(f => ({ ...f, grade: e.target.value }))}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20">
                        <option value="">Select Grade</option>
                        {["Grade 5–7", "Grade 8–10", "O-Level / GCSE", "A-Level / FSc", "MDCAT / ECAT", "University", "Other"].map(g => <option key={g}>{g}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject *</label>
                      <select required value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20">
                        <option value="">Select Subject</option>
                        {["Mathematics", "Physics", "Chemistry", "Biology", "English", "Urdu", "Economics", "Computer Science", "MDCAT Preparation", "ECAT Preparation", "Other"].map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">WhatsApp Number *</label>
                      <input required value={form.whatsapp} onChange={e => setForm(f => ({ ...f, whatsapp: e.target.value }))}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                        placeholder="+92 3XX XXXXXXX" />
                    </div>
                  </div>
                  <Button type="submit" disabled={mutation.isPending || !form.name || !form.grade || !form.subject || !form.whatsapp}
                    className="w-full bg-primary text-white hover:bg-primary/90 rounded-xl h-12 font-bold text-base">
                    {mutation.isPending ? "Sending..." : "Book Free Trial Class"}
                  </Button>
                  <div className="flex items-center justify-center gap-2 text-emerald-600 text-xs font-medium">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse inline-block" />
                    We reply within 10–15 minutes via WhatsApp
                  </div>
                  <p className="text-center text-xs text-muted-foreground">Or reach us instantly on WhatsApp at +92 334 091 7037</p>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
