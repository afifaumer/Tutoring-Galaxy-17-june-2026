import { motion } from "framer-motion";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import {
  ArrowRight, CheckCircle2, BookOpen, Brain, Target, TrendingUp,
  Star, Users, Award, ChevronRight, Calculator, FlaskConical,
  Globe, Laptop, BarChart3, BookMarked, Atom, GraduationCap, Lightbulb
} from "lucide-react";
import { useListTutors } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useBooking } from "@/contexts/BookingContext";
import { useCountry } from "@/contexts/CountryContext";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" } }),
};

interface SubjectData {
  name: string;
  shortName: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
  tagline: string;
  description: string;
  whyItMatters: string;
  topics: string[];
  careerPaths: { title: string; field: string }[];
  curricula: {
    Pakistan: string[];
    UAE: string[];
    UK: string[];
    Australia: string[];
  };
  achievements: { label: string; value: string }[];
}

const SUBJECTS: Record<string, SubjectData> = {
  mathematics: {
    name: "Mathematics",
    shortName: "Maths",
    icon: Calculator,
    color: "text-blue-600",
    bgColor: "bg-blue-50 border-blue-200",
    tagline: "Build the Logic That Powers the World",
    description: "From foundational arithmetic to advanced calculus and statistics, our expert mathematics tutors make even the most challenging concepts clear, engaging, and achievable.",
    whyItMatters: "Mathematics is the language of science, engineering, finance, and technology. A strong foundation opens doors to virtually every high-earning profession.",
    topics: [
      "Algebra & Functions", "Calculus (Differentiation & Integration)", "Statistics & Probability",
      "Pure Mathematics", "Mechanics", "Trigonometry", "Coordinate Geometry", "Matrices & Vectors",
      "Number Theory", "Discrete Mathematics",
    ],
    careerPaths: [
      { title: "Data Scientist", field: "Technology" },
      { title: "Actuary", field: "Finance" },
      { title: "Engineer", field: "Engineering" },
      { title: "Economist", field: "Economics" },
      { title: "Quantitative Analyst", field: "Finance" },
      { title: "AI/ML Engineer", field: "Technology" },
    ],
    curricula: {
      Pakistan: ["Matric Mathematics", "FSc Pre-Engineering", "O-Level Maths (0580)", "A-Level Maths (9709)", "A-Level Further Maths", "ECAT Preparation"],
      UAE: ["British Curriculum GCSE & A-Level", "IB Mathematics AA & AI", "American Curriculum SAT Math", "MOE Mathematics"],
      UK: ["GCSE Mathematics (Edexcel/AQA/OCR)", "A-Level Mathematics", "A-Level Further Mathematics", "11+ & 13+ Entrance Prep"],
      Australia: ["HSC Mathematics Advanced & Extension", "VCE Mathematical Methods", "QCE Mathematical Methods", "WACE Mathematics"],
    },
    achievements: [
      { label: "Students Taught", value: "5,200+" },
      { label: "Avg Grade Improvement", value: "2 Grades" },
      { label: "Expert Tutors", value: "28+" },
      { label: "Success Rate", value: "96%" },
    ],
  },
  physics: {
    name: "Physics",
    shortName: "Physics",
    icon: Atom,
    color: "text-violet-600",
    bgColor: "bg-violet-50 border-violet-200",
    tagline: "Understand How the Universe Works",
    description: "From Newtonian mechanics to quantum physics, our expert tutors break down complex concepts into clear, intuitive explanations, backed by real exam technique.",
    whyItMatters: "Physics underpins engineering, medicine, computing, and astronomy. It trains you to think analytically and solve problems — skills valued in every industry.",
    topics: [
      "Mechanics & Motion", "Waves & Optics", "Electricity & Magnetism", "Thermal Physics",
      "Nuclear Physics", "Quantum Mechanics", "Astrophysics", "Particle Physics",
      "Practical Skills & Experiments", "Mathematical Physics",
    ],
    careerPaths: [
      { title: "Aerospace Engineer", field: "Engineering" },
      { title: "Medical Physicist", field: "Medicine" },
      { title: "Research Scientist", field: "Science" },
      { title: "Software Engineer", field: "Technology" },
      { title: "Geophysicist", field: "Earth Sciences" },
      { title: "Nuclear Engineer", field: "Energy" },
    ],
    curricula: {
      Pakistan: ["Matric Physics", "FSc Physics (Part I & II)", "O-Level Physics (5054)", "A-Level Physics (9702)", "ECAT Physics Preparation"],
      UAE: ["IB Physics SL & HL", "British A-Level Physics", "American AP Physics 1, 2 & C", "CBSE Physics"],
      UK: ["GCSE Physics (Edexcel/AQA)", "A-Level Physics", "IGCSE Physics", "13+ Science Entrance"],
      Australia: ["HSC Physics", "VCE Physics", "QCE Physics", "WACE Physics"],
    },
    achievements: [
      { label: "Students Taught", value: "3,800+" },
      { label: "Avg Grade Improvement", value: "2 Grades" },
      { label: "Expert Tutors", value: "19+" },
      { label: "Success Rate", value: "94%" },
    ],
  },
  chemistry: {
    name: "Chemistry",
    shortName: "Chemistry",
    icon: FlaskConical,
    color: "text-emerald-600",
    bgColor: "bg-emerald-50 border-emerald-200",
    tagline: "Master the Building Blocks of Life",
    description: "Whether it's organic reactions, electrochemistry, or stoichiometry, our tutors make chemistry logical, systematic, and exam-ready.",
    whyItMatters: "Chemistry is central to medicine, pharmacy, materials science, and environmental research. MDCAT and top university courses all require strong chemistry foundations.",
    topics: [
      "Atomic Structure & Bonding", "Organic Chemistry", "Physical Chemistry", "Inorganic Chemistry",
      "Stoichiometry & Calculations", "Electrochemistry", "Reaction Kinetics", "Thermodynamics",
      "Analytical Techniques", "Biochemistry",
    ],
    careerPaths: [
      { title: "Doctor / MBBS", field: "Medicine" },
      { title: "Pharmacist", field: "Healthcare" },
      { title: "Chemical Engineer", field: "Engineering" },
      { title: "Research Chemist", field: "Science" },
      { title: "Materials Scientist", field: "Science" },
      { title: "Forensic Scientist", field: "Law & Science" },
    ],
    curricula: {
      Pakistan: ["Matric Chemistry", "FSc Chemistry (Part I & II)", "O-Level Chemistry (5070)", "A-Level Chemistry (9701)", "MDCAT Chemistry Preparation"],
      UAE: ["IB Chemistry SL & HL", "British A-Level Chemistry", "American AP Chemistry", "CBSE Chemistry"],
      UK: ["GCSE Chemistry (AQA/Edexcel)", "A-Level Chemistry", "IGCSE Chemistry", "11+ & 13+ Science"],
      Australia: ["HSC Chemistry", "VCE Chemistry", "QCE Chemistry", "WACE Chemistry"],
    },
    achievements: [
      { label: "Students Taught", value: "4,100+" },
      { label: "Avg Grade Improvement", value: "2 Grades" },
      { label: "Expert Tutors", value: "22+" },
      { label: "Success Rate", value: "95%" },
    ],
  },
  biology: {
    name: "Biology",
    shortName: "Biology",
    icon: Lightbulb,
    color: "text-green-600",
    bgColor: "bg-green-50 border-green-200",
    tagline: "Discover the Science of Life",
    description: "From cell biology to genetics and ecology, our biology tutors help you build deep conceptual understanding alongside exam technique for top grades.",
    whyItMatters: "Biology is essential for medicine, dentistry, pharmacy, nursing, and research. It's one of the most popular and competitive A-Level and pre-med subjects.",
    topics: [
      "Cell Biology & Biochemistry", "Genetics & Evolution", "Human Physiology", "Plant Biology",
      "Ecology & Environment", "Microbiology", "Molecular Biology & DNA", "Reproduction",
      "Nervous System & Hormones", "Biodiversity & Classification",
    ],
    careerPaths: [
      { title: "Doctor / Surgeon", field: "Medicine" },
      { title: "Dentist", field: "Healthcare" },
      { title: "Biotechnologist", field: "Science" },
      { title: "Veterinarian", field: "Healthcare" },
      { title: "Environmental Scientist", field: "Environment" },
      { title: "Genetic Counsellor", field: "Healthcare" },
    ],
    curricula: {
      Pakistan: ["Matric Biology", "FSc Biology (Part I & II)", "O-Level Biology (5090)", "A-Level Biology (9700)", "MDCAT Biology Preparation"],
      UAE: ["IB Biology SL & HL", "British A-Level Biology", "American AP Biology", "CBSE Biology"],
      UK: ["GCSE Biology (AQA/Edexcel)", "A-Level Biology", "IGCSE Biology", "13+ Science"],
      Australia: ["HSC Biology", "VCE Biology", "QCE Biology", "WACE Biology"],
    },
    achievements: [
      { label: "Students Taught", value: "3,600+" },
      { label: "Avg Grade Improvement", value: "2 Grades" },
      { label: "Expert Tutors", value: "18+" },
      { label: "Success Rate", value: "95%" },
    ],
  },
  english: {
    name: "English",
    shortName: "English",
    icon: BookMarked,
    color: "text-amber-600",
    bgColor: "bg-amber-50 border-amber-200",
    tagline: "Communicate with Confidence & Clarity",
    description: "From creative writing and literary analysis to comprehension and grammar, our English tutors help every student find their voice and achieve top marks.",
    whyItMatters: "English is essential for every career. Strong communication and essay-writing skills are among the most valued capabilities by universities and employers worldwide.",
    topics: [
      "Essay Writing & Structure", "Literary Analysis & Criticism", "Creative Writing", "Reading Comprehension",
      "Grammar & Language", "Poetry Analysis", "Unseen Texts", "Oral Communication",
      "Academic English", "Shakespeare & Classic Literature",
    ],
    careerPaths: [
      { title: "Lawyer / Barrister", field: "Law" },
      { title: "Journalist", field: "Media" },
      { title: "Author / Writer", field: "Creative" },
      { title: "Academic Researcher", field: "Education" },
      { title: "Marketing Manager", field: "Business" },
      { title: "Content Strategist", field: "Technology" },
    ],
    curricula: {
      Pakistan: ["O-Level English Language (1123)", "O-Level English Literature (2010)", "A-Level English Language (9093)", "A-Level English Literature (9695)", "Matric English"],
      UAE: ["IB English A & B", "British A-Level English", "IELTS / TOEFL Preparation", "American AP English"],
      UK: ["GCSE English Language & Literature", "A-Level English", "11+ & 13+ English Entrance", "IELTS Preparation"],
      Australia: ["HSC English Advanced & Standard", "VCE English", "QCE English", "IELTS Preparation"],
    },
    achievements: [
      { label: "Students Taught", value: "6,200+" },
      { label: "Avg Grade Improvement", value: "2 Grades" },
      { label: "Expert Tutors", value: "25+" },
      { label: "Success Rate", value: "97%" },
    ],
  },
  economics: {
    name: "Economics",
    shortName: "Economics",
    icon: BarChart3,
    color: "text-orange-600",
    bgColor: "bg-orange-50 border-orange-200",
    tagline: "Think Like an Economist, Lead Like a CEO",
    description: "From micro to macro, our economics tutors teach you to think critically about markets, policy, and business — the skills top universities and employers demand.",
    whyItMatters: "Economics graduates enter the highest-paying careers in finance, consulting, government, and business. It combines analytical rigour with real-world relevance.",
    topics: [
      "Microeconomics", "Macroeconomics", "Supply & Demand", "Market Structures", "Monetary Policy",
      "International Trade", "Development Economics", "Behavioural Economics", "Data & Econometrics", "Essay Technique",
    ],
    careerPaths: [
      { title: "Investment Banker", field: "Finance" },
      { title: "Management Consultant", field: "Business" },
      { title: "Policy Analyst", field: "Government" },
      { title: "Economist", field: "Research" },
      { title: "Financial Analyst", field: "Finance" },
      { title: "Entrepreneur", field: "Business" },
    ],
    curricula: {
      Pakistan: ["O-Level Economics (2281)", "A-Level Economics (9708)", "Cambridge International AS & A Level"],
      UAE: ["IB Economics SL & HL", "British A-Level Economics", "American AP Economics"],
      UK: ["GCSE Economics (AQA/Edexcel)", "A-Level Economics", "IGCSE Economics"],
      Australia: ["HSC Economics", "VCE Economics", "QCE Economics"],
    },
    achievements: [
      { label: "Students Taught", value: "2,400+" },
      { label: "Avg Grade Improvement", value: "2 Grades" },
      { label: "Expert Tutors", value: "14+" },
      { label: "Success Rate", value: "94%" },
    ],
  },
  "computer-science": {
    name: "Computer Science",
    shortName: "CS",
    icon: Laptop,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50 border-indigo-200",
    tagline: "Code the Future",
    description: "From programming fundamentals and algorithms to databases and networking, our CS tutors prepare students for the most in-demand career of this century.",
    whyItMatters: "Computer Science skills are among the highest-paid globally. Whether you aim for software engineering, AI, or entrepreneurship, CS fundamentals are essential.",
    topics: [
      "Programming (Python, Java, C++)", "Data Structures & Algorithms", "Databases & SQL", "Networking & Security",
      "Operating Systems", "Web Development", "Artificial Intelligence Basics", "Software Engineering",
      "Computational Thinking", "Exam Paper Technique",
    ],
    careerPaths: [
      { title: "Software Engineer", field: "Technology" },
      { title: "Data Scientist", field: "Technology" },
      { title: "Cybersecurity Analyst", field: "Security" },
      { title: "AI/ML Engineer", field: "Technology" },
      { title: "Product Manager", field: "Business" },
      { title: "Tech Entrepreneur", field: "Business" },
    ],
    curricula: {
      Pakistan: ["O-Level Computer Science (2210)", "A-Level Computer Science (9618)", "Matric Computer Science"],
      UAE: ["IB Computer Science SL & HL", "British A-Level Computer Science", "American AP Computer Science A"],
      UK: ["GCSE Computer Science (AQA/OCR)", "A-Level Computer Science", "IGCSE Computer Science"],
      Australia: ["HSC Software Design & Development", "VCE Algorithmics & Software Development", "QCE Digital Solutions"],
    },
    achievements: [
      { label: "Students Taught", value: "1,800+" },
      { label: "Avg Grade Improvement", value: "2 Grades" },
      { label: "Expert Tutors", value: "12+" },
      { label: "Success Rate", value: "96%" },
    ],
  },
};

const ALL_SUBJECTS = Object.keys(SUBJECTS);

export default function SubjectPage() {
  const { subject } = useParams<{ subject: string }>();
  const { openBooking } = useBooking();
  const { country } = useCountry();

  const data = subject ? SUBJECTS[subject] : null;
  const { data: tutors, isLoading } = useListTutors({ subject: data?.name });

  if (!data) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold text-primary">Subject Not Found</h1>
        <p className="text-muted-foreground">Browse our available subjects below.</p>
        <div className="flex flex-wrap gap-3 justify-center">
          {ALL_SUBJECTS.map((s) => (
            <Link key={s} href={`/subjects/${s}`}>
              <Button variant="outline" className="capitalize">{s.replace("-", " ")}</Button>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const curricula = data.curricula[country.name] || data.curricula.Pakistan;
  const Icon = data.icon;

  return (
    <div className="min-h-screen bg-white">
      <SEO
        title={`${data.name} Tutors — O Level, A Level, IGCSE & More`}
        description={`${data.description.slice(0, 140)} Book a free trial with an expert ${data.name} tutor today.`}
        canonical={`/subjects/${subject}`}
      />
      {/* Hero */}
      <section className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%)", backgroundSize: "60px 60px" }} />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
              <Link href="/" className="hover:text-white">Home</Link>
              <ChevronRight className="w-3 h-3" />
              <span>Subjects</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-white">{data.name}</span>
            </div>
            <div className="flex items-start gap-5">
              <div className={`w-16 h-16 ${data.bgColor} rounded-2xl flex items-center justify-center shrink-0`}>
                <Icon className={`w-8 h-8 ${data.color}`} />
              </div>
              <div>
                <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">{country.flag} {country.name} Curriculum</p>
                <h1 className="text-4xl md:text-5xl font-bold mb-3">{data.name}</h1>
                <p className="text-accent text-xl font-semibold mb-3">{data.tagline}</p>
                <p className="text-white/70 text-lg max-w-2xl">{data.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 pt-10 border-t border-white/10">
              {data.achievements.map((a) => (
                <div key={a.label}>
                  <p className="text-3xl font-bold text-accent">{a.value}</p>
                  <p className="text-sm text-white/60 mt-1">{a.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Curriculum Coverage */}
      <section className="py-16 bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Curriculum Coverage</p>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                {data.name} for {country.flag} {country.name}
              </h2>
              <p className="text-muted-foreground mb-6">
                Our tutors are specialists in the {country.name} curriculum. Every session is tailored to your exact exam board and syllabus requirements.
              </p>
              <ul className="space-y-3">
                {curricula.map((c) => (
                  <li key={c} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span className="font-medium text-gray-800">{c}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {(["Pakistan", "UAE", "UK", "Australia"] as const).filter(c => c !== country.name).map((c) => (
                  <span key={c} className="text-xs text-muted-foreground bg-gray-100 px-3 py-1 rounded-full">
                    Also available for {c}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Topics Covered</p>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">What You'll Master</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.topics.map((topic, i) => (
                  <div key={topic} className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold ${data.color.replace("text-", "bg-").replace("-600", "-500")}`}>
                      {i + 1}
                    </div>
                    <span className="text-sm font-medium text-gray-800">{topic}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why It Matters + Career Paths */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
              <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Why It Matters</p>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">The Importance of {data.shortName}</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">{data.whyItMatters}</p>
              <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <Brain className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">
                    Our AI Star Finder Assessment identifies your exact strengths and gaps in {data.name},
                    then pairs you with the perfect tutor for your level and exam board.
                  </p>
                </div>
                <Button asChild className="mt-4 bg-primary text-white hover:bg-primary/90 rounded-xl w-full">
                  <Link href="/assessment">
                    Take Free AI Assessment <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-3">Career Pathways</p>
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Where {data.shortName} Takes You</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.careerPaths.map((career) => (
                  <div key={career.title} className={`border rounded-xl p-4 ${data.bgColor}`}>
                    <p className="font-bold text-primary text-sm">{career.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{career.field}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Tutors */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-accent font-semibold text-sm uppercase tracking-widest mb-2">Expert Educators</p>
              <h2 className="text-2xl md:text-3xl font-bold text-primary">Our {data.name} Tutors</h2>
            </div>
            <Button asChild variant="outline" className="border-primary text-primary hidden md:flex">
              <Link href="/tutors">View All <ChevronRight className="ml-1 w-4 h-4" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6">
                    <Skeleton className="w-14 h-14 rounded-2xl mb-4" />
                    <Skeleton className="h-5 w-36 mb-2" />
                    <Skeleton className="h-4 w-full mb-4" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ))
              : tutors?.slice(0, 3).map((tutor, i) => (
                  <motion.div
                    key={tutor.id}
                    custom={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
                        {tutor.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-primary">{tutor.name}</h3>
                        <p className="text-xs text-muted-foreground">{tutor.qualification}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-semibold text-gray-700">{tutor.rating}</span>
                          <span className="text-xs text-muted-foreground">({tutor.reviewCount} reviews)</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{tutor.bio}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{tutor.experience}+ yrs · {tutor.country}</span>
                      <Button size="sm" onClick={() => openBooking({ tutorName: tutor.name, subject: data.name })} className="bg-accent text-primary hover:bg-accent/90 rounded-xl text-xs font-bold">
                        Book Trial
                      </Button>
                    </div>
                  </motion.div>
                ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 25px 25px, white 2%, transparent 0%)", backgroundSize: "50px 50px" }} />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Excel in {data.name}?
            </motion.h2>
            <motion.p custom={1} variants={fadeUp} className="text-white/70 text-lg mb-8">
              Book a free trial class with one of our expert {country.name} tutors today. No commitment required.
            </motion.p>
            <motion.div custom={2} variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => openBooking({ subject: data.name })}
                className="bg-accent text-primary hover:bg-accent/90 font-bold rounded-full h-13 px-10"
              >
                Book Free Trial Class <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-full h-13 px-8 bg-transparent">
                <Link href="/assessment">Take AI Assessment First</Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
