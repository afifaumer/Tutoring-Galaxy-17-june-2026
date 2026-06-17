import { ReactNode, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppBubble from "@/components/WhatsAppBubble";
import MobileBottomBar from "@/components/MobileBottomBar";

const PAGE_TITLES: Record<string, string> = {
  "/": "Tutoring Galaxy — Premium Home & Online Tutoring | Pakistan, UAE, UK, Australia",
  "/about": "About Us | Tutoring Galaxy — Expert Tutors, Real Results",
  "/tutors": "Find a Tutor | Tutoring Galaxy — Expert Tutors Near You",
  "/assessment": "AI Star Finder Assessment | Tutoring Galaxy — Discover Your GSS Score",
  "/leaderboard": "Growing Stars Leaderboard | Tutoring Galaxy — Top Students",
  "/growing-stars": "Growing Stars Program | Tutoring Galaxy — Nurturing Future Leaders",
  "/contact": "Contact Us | Tutoring Galaxy — Book a Free Trial",
  "/pricing": "Pricing & Plans | Tutoring Galaxy — Online, Home & Premium Tutoring",
  "/dashboard": "Parent Dashboard | Tutoring Galaxy — Track Your Child's Progress",
  "/admin": "Admin Panel | Tutoring Galaxy",
};

const SUBJECT_NAMES: Record<string, string> = {
  mathematics: "Mathematics",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  english: "English",
  economics: "Economics",
  "computer-science": "Computer Science",
};

function getPageTitle(path: string): string {
  if (PAGE_TITLES[path]) return PAGE_TITLES[path];
  if (path.startsWith("/tutors/")) return "Tutor Profile | Tutoring Galaxy";
  if (path.startsWith("/regions/")) {
    const region = path.split("/").pop() ?? "";
    return `${region.charAt(0).toUpperCase() + region.slice(1)} Tutoring | Tutoring Galaxy`;
  }
  if (path.startsWith("/subjects/")) {
    const slug = path.split("/").pop() ?? "";
    const name = SUBJECT_NAMES[slug] ?? slug;
    return `${name} Tutoring | Tutoring Galaxy — Expert ${name} Tutors`;
  }
  return "Tutoring Galaxy — Premium Home & Online Tutoring";
}

export default function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  useEffect(() => {
    document.title = getPageTitle(location);
  }, [location]);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background selection:bg-primary selection:text-white">
      <Navbar />
      <main className="flex-1 pb-16 lg:pb-0">
        {children}
      </main>
      <Footer />
      <WhatsAppBubble />
      <MobileBottomBar />
    </div>
  );
}
