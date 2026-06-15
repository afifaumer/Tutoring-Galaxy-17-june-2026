import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, BookOpen, ArrowLeft, MessageCircle, CheckCircle2, Calendar } from "lucide-react";
import { useGetTutor, getGetTutorQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "wouter";
import { useBooking } from "@/contexts/BookingContext";
import SEO from "@/components/SEO";

export default function TutorProfile() {
  const { openBooking } = useBooking();
  const { slug } = useParams<{ slug: string }>();
  const { data: tutor, isLoading } = useGetTutor(slug!, {
    query: { enabled: !!slug, queryKey: getGetTutorQueryKey(slug!) },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <Skeleton className="h-8 w-32 mb-8" />
          <div className="bg-white rounded-2xl border border-gray-100 p-8">
            <div className="flex gap-6 mb-6">
              <Skeleton className="w-24 h-24 rounded-2xl" />
              <div className="flex-1"><Skeleton className="h-7 w-48 mb-3" /><Skeleton className="h-5 w-64 mb-3" /><Skeleton className="h-5 w-32" /></div>
            </div>
            <Skeleton className="h-32 w-full mb-4" />
            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-primary mb-4">Tutor Not Found</h1>
          <Button asChild><Link href="/tutors">Back to Tutors</Link></Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO
        title={`${tutor.name} — Expert ${tutor.subjects[0] ?? "Tutor"}`}
        description={`Book a free trial with ${tutor.name}, expert tutor in ${tutor.subjects.slice(0, 2).join(" and ")}. ${tutor.experience}+ years experience. Rated ${tutor.rating}/5 by students in ${tutor.country}.`}
        canonical={`/tutors/${slug}`}
      />
      <div className="bg-primary text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/tutors" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Tutors
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl -mt-8 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-primary/5 p-8 border-b border-gray-100">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="w-24 h-24 bg-primary/15 rounded-2xl flex items-center justify-center text-primary font-bold text-4xl flex-shrink-0">
                {tutor.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-primary">{tutor.name}</h1>
                    <p className="text-muted-foreground mt-1">{tutor.qualification}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`w-4 h-4 ${s <= Math.round(tutor.rating) ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}`} />
                        ))}
                      </div>
                      <span className="font-semibold text-gray-700">{tutor.rating}</span>
                      <span className="text-muted-foreground text-sm">({tutor.reviewCount} reviews)</span>
                    </div>
                  </div>
                  {tutor.featured && (
                    <span className="bg-accent/20 text-primary font-semibold text-xs px-3 py-1 rounded-full shrink-0">Top Rated</span>
                  )}
                </div>

                <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" />{tutor.city || tutor.country}</span>
                  <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" />{tutor.experience}+ years experience</span>
                  {tutor.availability && <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{tutor.availability}</span>}
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-lg font-bold text-primary mb-3">About</h2>
                <p className="text-muted-foreground leading-relaxed">{tutor.bio}</p>
              </div>

              <div>
                <h2 className="text-lg font-bold text-primary mb-3">Subjects</h2>
                <div className="flex flex-wrap gap-2">
                  {tutor.subjects.map((s) => (
                    <span key={s} className="bg-primary/8 text-primary px-4 py-2 rounded-xl text-sm font-medium">{s}</span>
                  ))}
                </div>
              </div>

              {tutor.curriculum && tutor.curriculum.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-primary mb-3">Curricula</h2>
                  <div className="flex flex-wrap gap-2">
                    {tutor.curriculum.map((c) => (
                      <span key={c} className="bg-accent/15 text-primary px-4 py-2 rounded-xl text-sm font-medium">{c}</span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h2 className="text-lg font-bold text-primary mb-4">What Students Say</h2>
                <div className="space-y-4">
                  {[
                    { name: "Parent, Lahore", text: "Exceptional tutor. My son's grades improved dramatically in just 6 weeks.", rating: 5 },
                    { name: "Student, O-Level", text: "Finally understood topics I had been struggling with for months. Highly recommend.", rating: 5 },
                  ].map((review) => (
                    <div key={review.name} className="bg-gray-50 rounded-xl p-5">
                      <div className="flex gap-0.5 mb-2">
                        {[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= review.rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}`} />)}
                      </div>
                      <p className="text-sm text-gray-600 italic mb-2">"{review.text}"</p>
                      <p className="text-xs text-muted-foreground font-semibold">{review.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar — Booking */}
            <div className="lg:col-span-1">
              <div className="bg-primary rounded-2xl p-6 text-white sticky top-24">
                <h3 className="text-lg font-bold mb-2">Book a Free Trial</h3>
                <p className="text-white/70 text-sm mb-6">Start with a no-commitment trial session to see if it's the right fit.</p>

                <div className="space-y-3 mb-6">
                  {["No commitment required", "60-minute trial session", "Personalized assessment", "Meet before you commit"].map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                      <span className="text-sm text-white/80">{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => openBooking({ tutorName: tutor.name, subject: tutor.subjects?.[0] })}
                  className="flex items-center justify-center gap-2 w-full bg-accent text-primary font-bold rounded-xl py-3 hover:bg-accent/90 transition-colors mb-3"
                >
                  <Calendar className="w-5 h-5" />
                  Book Free Trial Class
                </button>

                <p className="text-center text-xs text-white/50 mt-4">Typically responds within 1 hour</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
