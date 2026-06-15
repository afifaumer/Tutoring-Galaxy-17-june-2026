import { createContext, useContext, useState, type ReactNode } from "react";
import BookingModal from "@/components/BookingModal";

type BookingOptions = {
  tutorName?: string;
  subject?: string;
};

type BookingContextType = {
  openBooking: (options?: BookingOptions) => void;
};

const BookingContext = createContext<BookingContextType>({ openBooking: () => {} });

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<BookingOptions>({});

  const openBooking = (opts: BookingOptions = {}) => {
    setOptions(opts);
    setOpen(true);
  };

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      <BookingModal open={open} onClose={() => setOpen(false)} tutorName={options.tutorName} defaultSubject={options.subject} />
    </BookingContext.Provider>
  );
}

export const useBooking = () => useContext(BookingContext);
