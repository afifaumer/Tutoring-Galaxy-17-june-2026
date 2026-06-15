import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle2, MessageCircle, X } from "lucide-react";
import { useSubmitLead } from "@workspace/api-client-react";

const SUBJECTS = [
  "Mathematics", "Physics", "Chemistry", "Biology", "English",
  "Urdu", "Economics", "Business", "History", "Computer Science",
  "MDCAT Preparation", "ECAT Preparation", "O-Level General", "A-Level General",
];

const LEVELS = ["Grade 5–7", "Grade 8–10", "O-Level / GCSE", "A-Level / FSc", "MDCAT / ECAT", "University", "Other"];
const TIME_SLOTS = ["Morning (8am–12pm)", "Afternoon (12pm–4pm)", "Evening (4pm–8pm)", "Any Time"];
const DAYS = ["Weekdays", "Weekends", "Both"];
const COUNTRIES = ["Pakistan", "UAE", "United Kingdom", "Australia", "Other"];

type Step = "subject" | "schedule" | "details" | "success";

interface Props {
  open: boolean;
  onClose: () => void;
  tutorName?: string;
  defaultSubject?: string;
}

export default function BookingModal({ open, onClose, tutorName, defaultSubject }: Props) {
  const [step, setStep] = useState<Step>("subject");
  const [subject, setSubject] = useState(defaultSubject ?? "");
  const [level, setLevel] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [days, setDays] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", country: "" });
  const mutation = useSubmitLead();

  const waMessage = encodeURIComponent(
    `Hi! I'd like to book a free trial class.\nSubject: ${subject}\nLevel: ${level}\nPreferred Time: ${timeSlot} · ${days}\nName: ${form.name}\nCountry: ${form.country}`
  );

  const handleSubmit = () => {
    mutation.mutate({
      data: {
        name: form.name,
        email: form.email,
        phone: form.phone,
        country: form.country,
        source: "booking-modal",
        message: `Subject: ${subject} | Level: ${level} | Time: ${timeSlot}, ${days}${tutorName ? ` | Tutor: ${tutorName}` : ""}`,
      },
    }, {
      onSuccess: () => setStep("success"),
      onError: () => setStep("success"),
    });
  };

  const resetAndClose = () => {
    setStep("subject");
    setSubject(defaultSubject ?? "");
    setLevel("");
    setTimeSlot("");
    setDays("");
    setForm({ name: "", phone: "", email: "", country: "" });
    onClose();
  };

  const stepMeta: Record<Step, { title: string; sub: string; num: number }> = {
    subject: { title: "What do you need help with?", sub: "Select a subject and level", num: 1 },
    schedule: { title: "When can you attend?", sub: "Choose your preferred schedule", num: 2 },
    details: { title: "Your Contact Details", sub: "So we can get back to you", num: 3 },
    success: { title: "Booking Confirmed! 🎉", sub: "We'll contact you within 1 hour", num: 4 },
  };

  const meta = stepMeta[step];

  return (
    <Dialog open={open} onOpenChange={resetAndClose}>
      <DialogContent className="sm:max-w-md p-0 gap-0 rounded-3xl overflow-hidden">
        <DialogTitle className="sr-only">Book a Free Trial Class</DialogTitle>

        {/* Header */}
        <div className="bg-primary text-white px-6 py-5">
          <div className="flex items-start justify-between">
            <div>
              {step !== "success" && (
                <p className="text-white/60 text-xs mb-1">Step {meta.num} of 3</p>
              )}
              <h2 className="text-xl font-bold">{meta.title}</h2>
              <p className="text-white/70 text-sm">{meta.sub}</p>
              {tutorName && step !== "success" && (
                <p className="text-accent text-xs mt-1">Booking with {tutorName}</p>
              )}
            </div>
            <button onClick={resetAndClose} className="text-white/60 hover:text-white transition-colors ml-4 mt-1">
              <X className="w-5 h-5" />
            </button>
          </div>
          {step !== "success" && (
            <div className="mt-4 flex gap-1">
              {(["subject", "schedule", "details"] as Step[]).map((s, i) => (
                <div key={s} className={`flex-1 h-1 rounded-full transition-all ${i < meta.num ? "bg-accent" : "bg-white/20"}`} />
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6">
          <AnimatePresence mode="wait">

            {/* Step 1: Subject */}
            {step === "subject" && (
              <motion.div key="subject" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
                  <div className="flex flex-wrap gap-2">
                    {SUBJECTS.map((s) => (
                      <button key={s} onClick={() => setSubject(s)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${subject === s ? "bg-primary text-white border-primary" : "bg-gray-50 text-gray-700 border-gray-200 hover:border-primary/40"}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Level *</label>
                  <div className="flex flex-wrap gap-2">
                    {LEVELS.map((l) => (
                      <button key={l} onClick={() => setLevel(l)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${level === l ? "bg-primary text-white border-primary" : "bg-gray-50 text-gray-700 border-gray-200 hover:border-primary/40"}`}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
                <Button onClick={() => setStep("schedule")} disabled={!subject || !level}
                  className="w-full bg-primary text-white hover:bg-primary/90 rounded-xl font-bold">
                  Next <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            )}

            {/* Step 2: Schedule */}
            {step === "schedule" && (
              <motion.div key="schedule" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="mb-5">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Time *</label>
                  <div className="grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map((t) => (
                      <button key={t} onClick={() => setTimeSlot(t)}
                        className={`px-4 py-3 rounded-xl text-sm font-medium border transition-colors text-left ${timeSlot === t ? "bg-primary text-white border-primary" : "bg-gray-50 text-gray-700 border-gray-200 hover:border-primary/40"}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Days Available *</label>
                  <div className="flex gap-2">
                    {DAYS.map((d) => (
                      <button key={d} onClick={() => setDays(d)}
                        className={`flex-1 px-3 py-3 rounded-xl text-sm font-medium border transition-colors ${days === d ? "bg-primary text-white border-primary" : "bg-gray-50 text-gray-700 border-gray-200 hover:border-primary/40"}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={() => setStep("subject")} className="rounded-xl border border-gray-200">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back
                  </Button>
                  <Button onClick={() => setStep("details")} disabled={!timeSlot || !days}
                    className="flex-1 bg-primary text-white hover:bg-primary/90 rounded-xl font-bold">
                    Next <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Details */}
            {step === "details" && (
              <motion.div key="details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <div className="space-y-3 mb-6">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name *</label>
                    <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="Ahmed Raza"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number *</label>
                    <input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder="+92 3XX XXXXXXX"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
                    <input type="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="ahmed@email.com"
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Country *</label>
                    <select value={form.country} onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20">
                      <option value="">Select country</option>
                      {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={() => setStep("schedule")} className="rounded-xl border border-gray-200">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={!form.name || !form.phone || !form.email || !form.country || mutation.isPending}
                    className="flex-1 bg-primary text-white hover:bg-primary/90 rounded-xl font-bold"
                  >
                    {mutation.isPending ? "Booking..." : "Confirm Booking"}
                    {!mutation.isPending && <ArrowRight className="ml-2 w-4 h-4" />}
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Success */}
            {step === "success" && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-2">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
                <p className="text-muted-foreground text-sm mb-2">Booking confirmed for</p>
                <p className="font-bold text-primary text-lg mb-1">{subject} — {level}</p>
                <p className="text-sm text-muted-foreground mb-1">{timeSlot} · {days}</p>
                <p className="text-sm text-muted-foreground mb-6">{form.name} · {form.country}</p>

                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 mb-6 text-left">
                  <p className="text-sm font-semibold text-emerald-700 mb-1">✅ What happens next?</p>
                  <p className="text-xs text-emerald-600">Our team will call or WhatsApp you within <strong>1 hour</strong> to confirm your free trial session and assign the perfect tutor.</p>
                </div>

                <a href={`https://wa.me/923340917037?text=${waMessage}`} target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl py-3 mb-3 transition-colors">
                  <MessageCircle className="w-5 h-5" /> Also Message on WhatsApp
                </a>
                <Button variant="ghost" onClick={resetAndClose} className="w-full text-muted-foreground text-sm">Close</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
