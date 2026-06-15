import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Star, Trophy, ArrowRight } from "lucide-react";
import { useGetLeaderboard, getGetLeaderboardQueryKey } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import SEO from "@/components/SEO";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.4 } }),
};

const starColors: Record<string, string> = {
  Diamond: "text-violet-600",
  Gold: "text-yellow-500",
  Silver: "text-gray-400",
  Bronze: "text-amber-700",
};

const CITIES = ["Islamabad", "Lahore", "Karachi", "Rawalpindi", "Peshawar", "Faisalabad", "Dubai", "London", "Sydney"];
const COUNTRIES = ["Pakistan", "UAE", "UK", "Australia"];

export default function Leaderboard() {
  const [region, setRegion] = useState("Islamabad");
  const [country, setCountry] = useState("Pakistan");

  const { data: entries, isLoading } = useGetLeaderboard(
    { region, country, limit: 20 },
    { query: { queryKey: getGetLeaderboardQueryKey({ region, country, limit: 20 }) } }
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <SEO
        title="Regional Student Leaderboard — Top Students in Pakistan, UAE, UK & Australia"
        description="See the top-ranked students on the Tutoring Galaxy leaderboard. Compete with the best across Pakistan, UAE, UK and Australia. Earn your Star Award and scholarship recognition."
        canonical="/leaderboard"
      />
      {/* Header */}
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Rankings</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Compete. Achieve. Become a Star!</h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">Regional Leaderboards & Star Awards recognize your talent and hard work.</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl">
        {/* Country tabs */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {COUNTRIES.map((c) => (
            <button
              key={c}
              onClick={() => { setCountry(c); setRegion(CITIES[0]); }}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition-colors ${country === c ? "bg-primary text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-primary hover:text-primary"}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* City tabs */}
        <div className="flex gap-1.5 mb-8 flex-wrap">
          {CITIES.slice(0, 6).map((c) => (
            <button
              key={c}
              onClick={() => setRegion(c)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${region === c ? "bg-primary/10 text-primary font-semibold" : "text-gray-500 hover:text-primary"}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Star tier legend */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            { tier: "Diamond Star", range: "90-100", color: "text-violet-600", bg: "bg-violet-50 border-violet-200" },
            { tier: "Gold Star", range: "80-89", color: "text-yellow-500", bg: "bg-yellow-50 border-yellow-200" },
            { tier: "Silver Star", range: "70-79", color: "text-gray-400", bg: "bg-gray-50 border-gray-200" },
            { tier: "Bronze Star", range: "60-69", color: "text-amber-700", bg: "bg-amber-50 border-amber-200" },
          ].map((t) => (
            <div key={t.tier} className={`border ${t.bg} rounded-xl px-4 py-2.5 flex items-center gap-2`}>
              <Star className={`w-4 h-4 ${t.color}`} />
              <div>
                <p className={`text-xs font-bold ${t.color}`}>{t.tier}</p>
                <p className="text-xs text-muted-foreground">GSS {t.range}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Leaderboard Table */}
        <motion.div
          initial="hidden" animate="visible" variants={fadeUp}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
        >
          <div className="px-6 py-4 bg-gray-50/80 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-primary">Regional Leaderboard — {country}</h2>
            <p className="text-xs text-muted-foreground">{region} Region</p>
          </div>

          <div className="divide-y divide-gray-50">
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4 px-6 py-4">
                  <Skeleton className="w-8 h-8 rounded-full" />
                  <Skeleton className="w-10 h-10 rounded-full" />
                  <div className="flex-1"><Skeleton className="h-4 w-40 mb-1" /><Skeleton className="h-3 w-24" /></div>
                  <Skeleton className="h-6 w-16" />
                </div>
              ))
            ) : entries && entries.length > 0 ? (
              entries.map((entry, i) => (
                <motion.div
                  key={`${entry.rank}-${entry.studentName}`}
                  custom={i}
                  initial="hidden" animate="visible" variants={fadeUp}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/50 transition-colors"
                >
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${entry.rank === 1 ? "bg-accent text-primary" : entry.rank === 2 ? "bg-gray-200 text-gray-700" : entry.rank === 3 ? "bg-amber-600 text-white" : "bg-gray-100 text-gray-500"}`}>
                    {entry.rank <= 3 ? <Trophy className="w-4 h-4" /> : entry.rank}
                  </div>
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm flex-shrink-0">
                    {entry.studentName.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-primary text-sm truncate">{entry.studentName}</p>
                    <p className="text-xs text-muted-foreground">{entry.grade}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary text-xl">{entry.gssScore}</p>
                    <p className={`text-xs font-semibold flex items-center gap-1 justify-end ${starColors[entry.starRating] ?? "text-gray-500"}`}>
                      <Star className="w-3 h-3" />{entry.starRating}
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground w-24 text-right hidden sm:block">{entry.region}</div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-16">
                <p className="text-muted-foreground">No entries found for this region.</p>
              </div>
            )}
          </div>
        </motion.div>

        <div className="mt-10 text-center">
          <Button asChild size="lg" className="bg-primary text-white hover:bg-primary/90 rounded-full px-10">
            <Link href="/assessment">Join the Leaderboard — Take Assessment <ArrowRight className="ml-2 w-5 h-5" /></Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
