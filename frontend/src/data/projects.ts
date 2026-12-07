import { BilingualText } from "./site";

export interface ProjectItem {
  id: string;
  image: string;
  title: BilingualText;
  client: string;
  location: BilingualText;
  sector: "RMG & Textiles" | "Pharmaceuticals" | "Commercial Tower" | "Warehouse & Logistics";
  year: string;
  scope: BilingualText;
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-rmg-gazipur",
    image: "/images/projects/proj-rmg-gazipur.jpg",
    title: {
      en: "12-Story Composite Knitwear Factory Fire Protection",
      bn: "১২ তলা কম্পোজিট নিটওয়্যার কারখানার ফায়ার প্রোটেকশন",
    },
    client: "Meghna Knitwear Group",
    location: { en: "Konabari, Gazipur", bn: "কোনাবাড়ী, গাজীপুর" },
    sector: "RMG & Textiles",
    year: "2025",
    scope: {
      en: "Turnkey UL/FM 1500 GPM Electric & Diesel Fire Pump Room, 4,200+ Sprinkler Heads, Hydrant Risers, Addressable FDAS & RSC Remediation.",
      bn: "১৫০০ জিপিএম ইউএল/এফএম পাম্প রুম, ৪,২০০+ স্প্রিঙ্কলার হেড, হাইড্র্যান্ট রাইজার, অ্যাড্রেসেবল এফডিএএস ও আরএসসি কমপ্লায়েন্স।",
    },
    highlights: ["1500 GPM UL/FM Pump", "4,200 Sprinklers", "RSC Approved"],
  },
  {
    id: "proj-pharma-tongi",
    image: "/images/projects/proj-pharma-tongi.jpg",
    title: {
      en: "Cleanroom FM-200 Suppression & VESDA Detection",
      bn: "ফার্মাসিউটিক্যালস ক্লিনরুমে এফএম-২০০ ও ভেসডা সিস্টেম",
    },
    client: "Bengal Pharma Industries",
    location: { en: "Tongi BSCIC, Gazipur", bn: "টঙ্গী বিসিক, গাজীপুর" },
    sector: "Pharmaceuticals",
    year: "2025",
    scope: {
      en: "FM-200 clean agent suppression for server/API rooms, VESDA aspirating smoke detection, and BMS fire alarm interfacing.",
      bn: "সার্ভার ও এপিআই রুমের জন্য এফএম-২০০ ক্লিন এজেন্ট, ভেসডা ডিটেকশন এবং বিএমএস ইন্টারফেসিং।",
    },
    highlights: ["FM-200 Clean Agent", "VESDA Aspirating", "BMS Integrated"],
  },
  {
    id: "proj-tower-gulshan",
    image: "/images/projects/proj-tower-gulshan.jpg",
    title: {
      en: "18-Story Corporate Tower MEP, Pressurization & PAVA",
      bn: "১৮ তলা কর্পোরেট টাওয়ারের এমইপি, প্রেসারাইজেশন ও পাভা",
    },
    client: "Padma Commercial Tower",
    location: { en: "Gulshan-2, Dhaka", bn: "গুলশান-২, ঢাকা" },
    sector: "Commercial Tower",
    year: "2024",
    scope: {
      en: "Basement jet fan ventilation, staircase pressurization, EN 54 Voice Evacuation (PAVA), fire-rated doors, and BFSCD final NOC.",
      bn: "বেসমেন্ট জেট ফ্যান, সিঁড়ি প্রেসারাইজেশন, ইএন ৫৪ ভয়েস ইভাকুয়েশন (PAVA), ফায়ার ডোর ও বিএফএসসিডি এনওসি।",
    },
    highlights: ["EN 54 PAVA", "Jet Fan Ventilation", "BFSCD NOC"],
  },
  {
    id: "proj-logistics-savar",
    image: "/images/projects/proj-logistics-savar.jpg",
    title: {
      en: "High-Bay Logistics Hub ESFR Sprinkler & Beam Detection",
      bn: "লজিস্টিকস হাবের ইএসএফআর স্প্রিঙ্কলার ও বিম ডিটেকশন",
    },
    client: "Dhaka Logistics & Cold Chain",
    location: { en: "Ashulia, Savar", bn: "আশুলিয়া, সাভার" },
    sector: "Warehouse & Logistics",
    year: "2024",
    scope: {
      en: "ESFR K25.2 warehouse sprinkler system, 100m optical beam smoke detectors, external pillar hydrants, and 2000 GPM pump house.",
      bn: "ইএসএফআর কে২৫.২ স্প্রিঙ্কলার, ১০০মি বিম স্মোক ডিটেক্টর, পিলার হাইড্র্যান্ট এবং ২০০০ জিপিএম পাম্প হাউস।",
    },
    highlights: ["ESFR K25.2", "Beam Smoke Detectors", "2000 GPM Pump"],
  },
  {
    id: "proj-textile-narayanganj",
    image: "/images/projects/proj-textile-narayanganj.jpg",
    title: {
      en: "Spinning & Dyeing Mill Hydrant, Fire Door & Boiler Exhaust",
      bn: "স্পিনিং ও ডাইং মিলের হাইড্র্যান্ট, ফায়ার ডোর ও এগজস্ট",
    },
    client: "Apex Textiles & Apparels Ltd.",
    location: { en: "Fatullah, Narayanganj", bn: "ফতুল্লা, নারায়ণগঞ্জ" },
    sector: "RMG & Textiles",
    year: "2024",
    scope: {
      en: "External hydrant ring main, 36 UL-listed fire-rated steel doors, industrial exhaust ventilation, and annual AMC contract.",
      bn: "এক্সটার্নাল হাইড্র্যান্ট রিং মেইন, ৩৬টি ইউএল ফায়ার-রেটেড ডোর, ইন্ডাস্ট্রিয়াল এগজস্ট ও বার্ষিক এএমসি।",
    },
    highlights: ["36 Fire Doors", "Ring Main Hydrant", "24/7 AMC"],
  },
  {
    id: "proj-commercial-banani",
    image: "/images/projects/proj-commercial-banani.jpg",
    title: {
      en: "Hospitality Kitchen Hood Suppression & HVAC TAB",
      bn: "বাণিজ্যিক ভবনের কিচেন হুড সাপ্রেশন ও এইচভিএসি টিএবি",
    },
    client: "Banani Corporate Center",
    location: { en: "Banani, Dhaka", bn: "বনানী, ঢাকা" },
    sector: "Commercial Tower",
    year: "2023",
    scope: {
      en: "UL 300 wet chemical kitchen hood suppression, VRF HVAC installation with motorized fire/smoke dampers, and TAB certification.",
      bn: "ইউএল ৩০০ কিচেন হুড সাপ্রেশন, ফায়ার/স্মোক ড্যাম্পারসহ ভিআরএফ এইচভিএসি এবং টিএবি সার্টিফিকেশন।",
    },
    highlights: ["UL 300 Kitchen Hood", "Fire/Smoke Dampers", "HVAC TAB"],
  },
];
