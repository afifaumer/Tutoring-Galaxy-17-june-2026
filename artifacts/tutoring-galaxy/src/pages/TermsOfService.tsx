import SEO from "@/components/SEO";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <SEO
        title="Terms of Service"
        description="Tutoring Galaxy's terms of service. Please read these terms carefully before using our platform."
        canonical="/terms"
        noIndex
      />
      <div className="container mx-auto px-4 max-w-3xl">
        <Button asChild variant="ghost" className="mb-8 text-primary">
          <Link href="/"><ArrowLeft className="w-4 h-4 mr-2" />Back to Home</Link>
        </Button>
        <div className="bg-white rounded-2xl border border-gray-100 p-8 md:p-12 shadow-sm">
          <h1 className="text-3xl font-bold text-primary mb-2">Terms of Service</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: June 2026</p>

          <div className="prose prose-gray max-w-none space-y-6 text-sm leading-relaxed text-gray-700">
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">1. Acceptance of Terms</h2>
              <p>By accessing or using Tutoring Galaxy's website and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our platform.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">2. Services</h2>
              <p>Tutoring Galaxy provides home and online tutoring services, AI-powered academic assessments, and educational guidance for students across Pakistan, UAE, United Kingdom, and Australia.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">3. Free Trial Class</h2>
              <p>One free trial session is offered per student per subject. We reserve the right to modify or withdraw the free trial offer at any time. The trial is non-transferable and has no cash value.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">4. Cancellation & Rescheduling</h2>
              <p>Sessions must be cancelled or rescheduled at least 12 hours in advance. Late cancellations may be charged. Repeat no-shows may result in suspension of services.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">5. Intellectual Property</h2>
              <p>All content on this website, including assessment materials, reports, and learning plans, is the intellectual property of Tutoring Galaxy. Reproduction without written consent is prohibited.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">6. Limitation of Liability</h2>
              <p>Tutoring Galaxy is not liable for any indirect or consequential loss arising from the use of our services. Our total liability is limited to the fees paid for the session(s) in question.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">7. Contact</h2>
              <p>Questions about these terms? Email <a href="mailto:hello@tutoringgalaxy.com" className="text-primary underline">hello@tutoringgalaxy.com</a>.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
