import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { useBooking } from "@/contexts/BookingContext";

export default function MobileBottomBar() {
  const { openBooking } = useBooking();

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 lg:hidden">
      <div className="flex items-stretch h-16 shadow-2xl border-t border-gray-100">
        <a
          href="https://wa.me/923340917037?text=Hi!%20I%27d%20like%20to%20know%20more%20about%20tutoring%20services."
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-1 bg-[#25D366] active:bg-[#1ebe5d] text-white transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-[11px] font-semibold">WhatsApp</span>
        </a>
        <a
          href="tel:+923340917037"
          className="flex-1 flex flex-col items-center justify-center gap-1 bg-blue-600 active:bg-blue-700 text-white transition-colors"
        >
          <Phone className="w-5 h-5" />
          <span className="text-[11px] font-semibold">Call Us</span>
        </a>
        <button
          onClick={() => openBooking()}
          className="flex-1 flex flex-col items-center justify-center gap-1 bg-primary active:bg-primary/90 text-accent transition-colors"
        >
          <CalendarCheck className="w-5 h-5" />
          <span className="text-[11px] font-bold">Book Trial</span>
        </button>
      </div>
      <div className="bg-primary" style={{ height: "env(safe-area-inset-bottom, 0px)" }} />
    </div>
  );
}
