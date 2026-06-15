import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Star, Search, ArrowRight, MapPin, Clock, BookOpen } from "lucide-react";
import { useListTutors } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { useBooking } from "@/contexts/BookingContext";
import SEO from "@/components/SEO";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.07, duration: 0.4 } }),
};

const SUBJECTS = ["All", "Mathematics", "Physics", "Chemistry", "Biology", "English", "Economics", "Business", "History", "MDCAT Preparation"];
const CURRICULA = ["All", "O Level", "A Level", "IGCSE", "IB", "Matric", "FSc", "GCSE", "HSC", "VCE", "MDCAT"];
const COUNTRIES = ["All", "Pakistan", "UAE", "UK", "Australia"];

export default function Tutors() {
  const { openBooking } = useBooking();
  const [subject, setSubject] = useState("");
  const [curriculum, setCurriculum] = useState("");
  const [country, setCountry] = useState("");

  const { data: tutors, isLoading } = useListTutors({
    subject: subject || undefined,
    curriculum: curriculum || undefined,
    country: country || undefined,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO
        title="Find an Expert Tutor — O Level, A Level, IGCSE & More"
        description="Browse 100+ expert tutors specialising in O Level, A Level, IGCSE, IB, Matric, FSc, MDCAT and more. Filter by subject, curriculum, grade and country. Book your free trial today."
        canonical="/tutors"
      />
      {/* Header */}
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Expert Educators</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Perfect Tutor</h1>
            <p className="text-white/70 text-lg max-w-2xl">
              Search through our network of 100+ verified expert tutors across Pakistan, UAE, UK, and Australia.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b sticky top-16 z-30 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 text-sm text-gray-500 mr-2">
              <Search className="w-4 h-4" /> Filter by:
            </div>
            <select
              className="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              value={curriculum}
              onChange={(e) => setCurriculum(e.target.value === "All" ? "" : e.target.value)}
            >
              {CURRICULA.map((c) => <option key={c} value={c === "All" ? "" : c}>{c}</option>)}
            </select>
            <select
              className="border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20"
              value={country}
              onChange={(e) => setCountry(e.target.value === "All" ? "" : e.target.value)}
            >
              {COUNTRIES.map((c) => <option key={c} value={c === "All" ? "" : c}>{c}</option>)}
            </select>
            {(subject || curriculum || country) && (
              <button
                onClick={() => { setSubject(""); setCurriculum(""); setCountry(""); }}
                className="text-sm text-red-500 font-medium hover:text-red-600 ml-2"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tutor Grid */}
      <div className="container mx-auto px-4 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6">
                <div className="flex gap-4 mb-4">
                  <Skeleton className="w-16 h-16 rounded-2xl flex-shrink-0" />
                  <div className="flex-1">
                    <Skeleton className="h-5 w-36 mb-2" />
                    <Skeleton className="h-4 w-28 mb-2" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>
                <Skeleton className="h-16 w-full mb-4" />
                <Skeleton className="h-9 w-full" />
              </div>
            ))}
          </div>
        ) : tutors && tutors.length > 0 ? (
          <>
            <p className="text-sm text-muted-foreground mb-6">{tutors.length} tutor{tutors.length !== 1 ? "s" : ""} found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {tutors.map((tutor, i) => (
                <motion.div
                  key={tutor.id}
                  custom={i}
                  initial="hidden" animate="visible" variants={fadeUp}
                  className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold text-2xl flex-shrink-0">
                      {tutor.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-primary truncate">{tutor.name}</h3>
                      <p className="text-xs text-muted-foreground mb-1 truncate">{tutor.qualification}</p>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-semibold">{tutor.rating}</span>
                        <span className="text-xs text-muted-foreground">({tutor.reviewCount})</span>
                      </div>
                    </div>
                    {tutor.featured && (
                      <span className="ml-auto shrink-0 text-xs bg-accent/20 text-primary font-semibold px-2 py-0.5 rounded-full">Featured</span>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground mb-4 line-clamp-2 leading-relaxed">{tutor.bio}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {tutor.subjects.slice(0, 3).map((s) => (
                      <span key={s} className="text-xs bg-primary/8 text-primary px-2.5 py-1 rounded-full font-medium">{s}</span>
                    ))}
                    {tutor.subjects.length > 3 && (
                      <span className="text-xs text-muted-foreground px-2 py-1">+{tutor.subjects.length - 3}</span>
                    )}
                  </div>

                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-5">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{tutor.city || tutor.country}</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{tutor.experience}+ yrs</span>
                    {tutor.availability && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{tutor.availability.split(" ")[0]}</span>}
                  </div>

                  <div className="flex gap-2">
                    <Button asChild variant="outline" size="sm" className="flex-1 border-primary text-primary rounded-xl text-xs font-semibold">
                      <Link href={`/tutors/${tutor.slug}`}>View Profile</Link>
                    </Button>
                    <Button size="sm" onClick={() => openBooking({ tutorName: tutor.name, subject: tutor.subjects?.[0] })} className="flex-1 bg-accent text-primary hover:bg-accent/90 rounded-xl text-xs font-bold">
                      Book Trial
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No tutors found with the selected filters.</p>
            <Button onClick={() => { setSubject(""); setCurriculum(""); setCountry(""); }} className="mt-4 bg-primary text-white rounded-xl">
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Can't Find the Right Tutor?</h2>
          <p className="text-white/70 mb-8">Let our AI match you with the perfect tutor based on your assessment results.</p>
          <Button asChild size="lg" className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full px-10">
            <Link href="/assessment">Take AI Assessment <ArrowRight className="ml-2 w-5 h-5" /></Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
