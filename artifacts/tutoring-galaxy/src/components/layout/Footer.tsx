import { Link } from "wouter";
import { Star, Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8 border-t border-primary-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-secondary text-primary p-1.5 rounded-lg">
                <Star className="w-5 h-5 fill-current" />
              </div>
              <span className="font-display font-bold text-2xl">
                TUTORING GALAXY
              </span>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-xs">
              Where Every Student Shines. A premium AI-powered tutoring and assessment platform helping students across Pakistan, UAE, UK, and Australia discover their potential.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <Linkedin className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                <Twitter className="w-5 h-5" />
                <span className="sr-only">Twitter</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-lg text-secondary">Platform</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/about" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">About Us</Link>
              <Link href="/assessment" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Star Finder Assessment</Link>
              <Link href="/growing-stars" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Growing Stars Program</Link>
              <Link href="/leaderboard" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Regional Leaderboards</Link>
              <Link href="/tutors" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Find an Expert Tutor</Link>
              <Link href="/pricing" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Pricing & Plans</Link>
            </nav>
          </div>

          {/* Subjects */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-lg text-secondary">Subjects</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/subjects/mathematics" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Mathematics</Link>
              <Link href="/subjects/physics" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Physics</Link>
              <Link href="/subjects/chemistry" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Chemistry</Link>
              <Link href="/subjects/biology" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Biology</Link>
              <Link href="/subjects/english" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">English</Link>
              <Link href="/subjects/economics" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Economics</Link>
              <Link href="/subjects/computer-science" className="text-primary-foreground/80 hover:text-white transition-colors text-sm">Computer Science</Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="font-display font-semibold text-lg text-secondary">Contact Us</h4>
            <div className="flex flex-col gap-4 text-sm text-primary-foreground/80">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-medium text-white">WhatsApp / Call</span>
                  <a href="https://wa.me/923340917037" target="_blank" rel="noreferrer" className="hover:text-secondary transition-colors">+92 334 091 7037</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-medium text-white">Email</span>
                  <a href="mailto:hello@tutoringgalaxy.com" className="hover:text-secondary transition-colors">hello@tutoringgalaxy.com</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="font-medium text-white">Headquarters</span>
                  <span>Islamabad, Pakistan<br/>Serving Students Globally</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Tutoring Galaxy. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
