import SEO from "@/components/SEO";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <SEO
        title="Privacy Policy"
        description="Tutoring Galaxy's privacy policy. Learn how we collect, use and protect your personal data."
        canonical="/privacy"
        noIndex
      />
      <div className="container mx-auto px-4 max-w-3xl">
        <Button asChild variant="ghost" className="mb-8 text-primary">
          <Link href="/"><ArrowLeft className="w-4 h-4 mr-2" />Back to Home</Link>
        </Button>
        <div className="bg-white rounded-2xl border border-gray-100 p-8 md:p-12 shadow-sm">
          <h1 className="text-3xl font-bold text-primary mb-2">Privacy Policy</h1>
          <p className="text-sm text-muted-foreground mb-8">Last updated: June 2026</p>

          <div className="prose prose-gray max-w-none space-y-6 text-sm leading-relaxed text-gray-700">
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">1. Information We Collect</h2>
              <p>We collect information you provide directly to us, including your name, email address, phone number, country, and any details submitted through our contact or booking forms. We also collect usage data such as pages visited and interactions with our assessment tools.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">2. How We Use Your Information</h2>
              <p>We use the information we collect to match you with suitable tutors, process bookings and trial class requests, send you progress reports and educational updates, and improve our platform and services.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">3. Data Sharing</h2>
              <p>We do not sell your personal data. We share information only with the tutors assigned to your child, and with service providers who assist in operating our platform (e.g., hosting, analytics). All third parties are bound by confidentiality agreements.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">4. Data Retention</h2>
              <p>We retain your data for as long as your account is active or as needed to provide services. You may request deletion of your data at any time by contacting us.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">5. Your Rights</h2>
              <p>Depending on your location, you may have rights to access, correct, or delete your personal data. To exercise these rights, please contact us at <a href="mailto:hello@tutoringgalaxy.com" className="text-primary underline">hello@tutoringgalaxy.com</a>.</p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-primary mb-2">6. Contact</h2>
              <p>For any privacy-related questions, email us at <a href="mailto:hello@tutoringgalaxy.com" className="text-primary underline">hello@tutoringgalaxy.com</a> or reach us via WhatsApp at <a href="https://wa.me/923340917037" className="text-primary underline">+92 334 091 7037</a>.</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
