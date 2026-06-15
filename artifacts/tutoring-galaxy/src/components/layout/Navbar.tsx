import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Star, Menu, Phone, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useBooking } from "@/contexts/BookingContext";
import { useCountry, COUNTRIES, type Country } from "@/contexts/CountryContext";
import { AnimatePresence, motion } from "framer-motion";

export default function Navbar() {
  const { openBooking } = useBooking();
  const { country, setCountry } = useCountry();
  const [scrolled, setScrolled] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCountryOpen(false);
      }
    }
    if (countryOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [countryOpen]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/tutors", label: "Find a Tutor" },
    { href: "/pricing", label: "Pricing" },
    { href: "/assessment", label: "AI Assessment" },
    { href: "/leaderboard", label: "Leaderboard" },
    { href: "/growing-stars", label: "Growing Stars" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <>
      <div className="bg-primary text-primary-foreground py-2 px-4 text-xs md:text-sm font-medium hidden md:flex justify-between items-center z-50 relative">
        <p>Where Every Student Shines | Premium Home & Online Tutoring</p>
        <div className="flex gap-4">
          <Link href="/dashboard" className="hover:text-secondary transition-colors">Parent Dashboard</Link>
          <Link href="/leaderboard" className="hover:text-secondary transition-colors">Leaderboard</Link>
          <Link href="/assessment" className="hover:text-secondary transition-colors">Star Finder Assessment</Link>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300 border-b",
          scrolled
            ? "bg-background/95 backdrop-blur-md border-border py-3 shadow-sm"
            : "bg-background border-transparent py-4"
        )}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary text-white p-1.5 rounded-lg group-hover:bg-secondary group-hover:text-primary transition-colors">
              <Star className="w-5 h-5 fill-current" />
            </div>
            <span className="font-display font-bold text-xl md:text-2xl tracking-tight text-primary">
              TUTORING GALAXY
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {/* Country Selector */}
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setCountryOpen((o) => !o)}
                className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors border border-gray-200 rounded-full px-3 py-1.5 hover:border-primary/40"
              >
                <span className="text-base leading-none">{country.flag}</span>
                <span className="hidden xl:block">{country.code}</span>
                <ChevronDown className={cn("w-3 h-3 transition-transform", countryOpen && "rotate-180")} />
              </button>

              <AnimatePresence>
                {countryOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 py-2 min-w-[180px]"
                  >
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest px-4 pt-1 pb-2">Select Region</p>
                    {COUNTRIES.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => { setCountry(c.name as Country); setCountryOpen(false); }}
                        className={cn(
                          "w-full flex items-center gap-3 px-4 py-2.5 text-sm text-left hover:bg-gray-50 transition-colors",
                          country.name === c.name && "bg-primary/5 font-semibold text-primary"
                        )}
                      >
                        <span className="text-lg">{c.flag}</span>
                        <span>{c.name}</span>
                        {country.name === c.name && <span className="ml-auto w-2 h-2 rounded-full bg-primary" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="https://wa.me/923340917037"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-primary hover:text-secondary transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+92 334 091 7037</span>
            </a>
            <Button onClick={() => openBooking({})} className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold rounded-full px-6">
              Book Free Trial
            </Button>
          </div>

          {/* Mobile Nav */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="w-6 h-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <SheetDescription className="sr-only">Access site pages and features</SheetDescription>
              <div className="flex flex-col gap-6 mt-8">
                <Link href="/" className="flex items-center gap-2 mb-4">
                  <div className="bg-primary text-white p-1.5 rounded-lg">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <span className="font-display font-bold text-xl text-primary">
                    TUTORING GALAXY
                  </span>
                </Link>

                {/* Mobile Country Selector */}
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Your Region</p>
                  <div className="grid grid-cols-2 gap-2">
                    {COUNTRIES.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => setCountry(c.name as Country)}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-colors border",
                          country.name === c.name
                            ? "bg-primary text-white border-primary"
                            : "bg-white text-gray-600 border-gray-200 hover:border-primary/40"
                        )}
                      >
                        <span>{c.flag}</span>
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
                <div className="mt-auto pt-8 border-t flex flex-col gap-4">
                  <a
                    href="https://wa.me/923340917037"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 text-primary font-medium"
                  >
                    <Phone className="w-5 h-5" />
                    <span>+92 334 091 7037</span>
                  </a>
                  <Button onClick={() => openBooking({})} className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    Book Free Trial
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}
