export type Locale = "en" | "bn";

export interface BilingualText {
  en: string;
  bn: string;
}

export const SITE_INFO = {
  companyName: {
    en: "Triangle Techno Ventures Ltd.",
    bn: "ট্রায়াঙ্গেল টেকনো ভেঞ্চারস লিমিটেড",
  },
  shortName: "TTVL",
  tagline: {
    en: "Certified Fire Safety Equipment & Turnkey Engineering Solutions",
    bn: "সার্টিফাইড ফায়ার সেফটি ইকুইপমেন্ট ও টার্নকি ইঞ্জিনিয়ারিং সমাধান",
  },
  phone: "+880 1711-000000",
  phoneHref: "tel:+8801711000000",
  whatsappNumber: "8801711000000",
  whatsappMessage: "Hello Triangle Techno Ventures Ltd., I would like to request a quote for fire safety equipment/services.",
  facebookUrl: "https://www.facebook.com",
  linkedinUrl: "https://www.linkedin.com",
  email: "sales@triangletechnoventures.com",
  supportEmail: "info@triangletechnoventures.com",
  headOffice: {
    en: "Banani No. 27 Road A Block",
    bn: "বনানী নং ২৭ রোড, এ ব্লক",
  },
  warehouse: {
    en: "Plot 18, Tongi Industrial Area, Gazipur-1710, Bangladesh",
    bn: "প্লট ১৮, টঙ্গী শিল্প এলাকা, গাজীপুর-১৭১০, বাংলাদেশ",
  },
  workingHours: {
    en: "Sat – Thu: 9:00 AM – 6:00 PM (24/7 Emergency AMC Support)",
    bn: "শনি – বৃহঃ: সকাল ৯:০০ – সন্ধ্যা ৬:০০ (২৪/৭ জরুরি এএমসি সাপোর্ট)",
  },
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000",
};

export const COMPLIANCE_BADGES = [
  {
    code: "BFSCD",
    title: { en: "BFSCD Approved", bn: "বিএফএসসিডি অনুমোদিত" },
    subtitle: { en: "Bangladesh Fire Service & Civil Defence", bn: "বাংলাদেশ ফায়ার সার্ভিস ও সিভিল ডিফেন্স" },
  },
  {
    code: "NFPA",
    title: { en: "NFPA Compliant", bn: "এনএফপিএ মানদণ্ড" },
    subtitle: { en: "NFPA 13, 14, 20, 72 & 2001 Standards", bn: "এনএফপিএ ১৩, ১৪, ২০, ৭২ ও ২০০১ স্ট্যান্ডার্ড" },
  },
  {
    code: "UL / FM",
    title: { en: "UL Listed & FM Approved", bn: "ইউএল লিস্টেড ও এফএম অনুমোদিত" },
    subtitle: { en: "Certified Global Fire Protection Gear", bn: "আন্তর্জাতিক মানের সার্টিফাইড সরঞ্জাম" },
  },
  {
    code: "RSC / Nirapon",
    title: { en: "RSC / Nirapon Ready", bn: "আরএসসি / নিরাপন কমপ্লায়েন্স" },
    subtitle: { en: "RMG & Industrial Audit Compliance", bn: "গার্মেন্টস ও শিল্প কারখানা অডিট কমপ্লায়েন্স" },
  },
];

export const CLIENT_PARTNERS = [
  "Apex Textiles & Apparels Ltd.",
  "Bengal Pharma Industries",
  "Dhaka Logistics & Cold Chain",
  "Meghna Knitwear Group",
  "Padma Commercial Tower",
  "Square Knit Composite Ltd.",
  "Karnaphuli Packaging Mills",
  "Jamuna Garments & Spinning",
];
