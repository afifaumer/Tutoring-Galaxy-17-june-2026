import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Country = "Pakistan" | "UAE" | "UK" | "Australia";

export interface CountryInfo {
  name: Country;
  flag: string;
  code: string;
  currency: string;
  curricula: string[];
  timezone: string;
  whatsappGreeting: string;
}

export const COUNTRIES: CountryInfo[] = [
  {
    name: "Pakistan",
    flag: "🇵🇰",
    code: "PK",
    currency: "PKR",
    curricula: ["Matric", "FSc", "O-Level", "A-Level", "IGCSE", "GED", "MDCAT", "ECAT"],
    timezone: "Asia/Karachi",
    whatsappGreeting: "Hi, I'd like to book a free trial class for Pakistan curriculum.",
  },
  {
    name: "UAE",
    flag: "🇦🇪",
    code: "AE",
    currency: "AED",
    curricula: ["British Curriculum", "American Curriculum", "IB Curriculum", "CBSE", "MOE"],
    timezone: "Asia/Dubai",
    whatsappGreeting: "Hi, I'd like to book a free trial class in the UAE.",
  },
  {
    name: "UK",
    flag: "🇬🇧",
    code: "GB",
    currency: "GBP",
    curricula: ["GCSE", "A-Level", "IB", "IGCSE", "11+ Entrance", "13+ Entrance"],
    timezone: "Europe/London",
    whatsappGreeting: "Hi, I'd like to book a free trial class for UK curriculum.",
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    code: "AU",
    currency: "AUD",
    curricula: ["HSC (NSW)", "VCE (Victoria)", "QCE (Queensland)", "WACE (WA)", "SACE (SA)"],
    timezone: "Australia/Sydney",
    whatsappGreeting: "Hi, I'd like to book a free trial class for Australian curriculum.",
  },
];

function detectCountry(): Country {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz.startsWith("Asia/Karachi") || tz.startsWith("Asia/Lahore")) return "Pakistan";
    if (tz.startsWith("Asia/Dubai") || tz.startsWith("Asia/Muscat")) return "UAE";
    if (tz.startsWith("Europe/London") || tz.startsWith("Europe/Dublin")) return "UK";
    if (tz.startsWith("Australia/")) return "Australia";
  } catch {}
  return "Pakistan";
}

interface CountryContextType {
  country: CountryInfo;
  setCountry: (name: Country) => void;
}

const CountryContext = createContext<CountryContextType | null>(null);

export function CountryProvider({ children }: { children: ReactNode }) {
  const [countryName, setCountryName] = useState<Country>(() => {
    const saved = localStorage.getItem("tg_country") as Country | null;
    if (saved && COUNTRIES.find((c) => c.name === saved)) return saved;
    return detectCountry();
  });

  useEffect(() => {
    localStorage.setItem("tg_country", countryName);
  }, [countryName]);

  const country = COUNTRIES.find((c) => c.name === countryName)!;

  return (
    <CountryContext.Provider value={{ country, setCountry: (n) => setCountryName(n) }}>
      {children}
    </CountryContext.Provider>
  );
}

export function useCountry() {
  const ctx = useContext(CountryContext);
  if (!ctx) throw new Error("useCountry must be used inside CountryProvider");
  return ctx;
}
