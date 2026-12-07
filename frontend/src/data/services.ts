import { BilingualText } from "./site";

export interface TechnicalService {
  id: string;
  number: string;
  iconName: string;
  image: string;
  name: BilingualText;
  summary: BilingualText;
  deliverables: { en: string; bn: string }[];
  standards: string[];
}

export const TECHNICAL_SERVICES: TechnicalService[] = [
  {
    id: "fire-protection-detection",
    number: "01",
    iconName: "Flame",
    image: "/images/services/fire-protection-detection.jpg",
    name: {
      en: "Fire Protection & Detection",
      bn: "ফায়ার প্রোটেকশন ও ডিটেকশন সিস্টেম",
    },
    summary: {
      en: "Turnkey supply, piping, wiring, and commissioning of FDAS, Hydrant & Sprinkler networks, UL/FM Pump Rooms, and Gas/Kitchen Hood Suppression.",
      bn: "এফডিএএস, হাইড্র্যান্ট ও স্প্রিঙ্কলার নেটওয়ার্ক, ইউএল/এফএম পাম্প রুম এবং গ্যাস ও কিচেন হুড সাপ্রেশনের টার্নকি ইনস্টলেশন ও কমিশনিং।",
    },
    deliverables: [
      { en: "Addressable & Conventional Fire Detection & Alarm System (FDAS)", bn: "অ্যাড্রেসেবল ও কনভেনশনাল ফায়ার ডিটেকশন ও অ্যালার্ম সিস্টেম (FDAS)" },
      { en: "Wet/Dry Riser Hydrant & Automatic Sprinkler Installation", bn: "হাইড্র্যান্ট এবং অটোমেটিক স্প্রিঙ্কলার নেটওয়ার্ক ইনস্টলেশন" },
      { en: "UL/FM Electric, Diesel & Jockey Fire Pump Room Setup", bn: "ইউএল/এফএম ইলেকট্রিক, ডিজেল ও জকি ফায়ার পাম্প রুম স্থাপন" },
      { en: "FM-200, Novec 1230, CO2 & Kitchen Hood Suppression Installation", bn: "এফএম-২০০, নোভেক ১২৩০, CO2 ও কিচেন হুড সাপ্রেশন ইনস্টলেশন" },
    ],
    standards: ["NFPA 13", "NFPA 14", "NFPA 20", "NFPA 72"],
  },
  {
    id: "fire-safety-plan-approval",
    number: "02",
    iconName: "FileCheck2",
    image: "/images/services/fire-safety-plan-approval.jpg",
    name: {
      en: "Fire Safety Plan Approval",
      bn: "ফায়ার সেফটি প্ল্যান অনুমোদন ও কনসালটেন্সি",
    },
    summary: {
      en: "Complete engineering drawings, hydraulic calculations, BFSCD licensing, RSC/Nirapon/Accord audit remediation, and factory fire drills.",
      bn: "অটোক্যাড/থ্রিডি ডিজাইন, হাইড্রোলিক ক্যালকুলেশন, বিএফএসসিডি লাইসেন্স ও অনুমোদন, আরএসসি/নিরাপন/অ্যাকর্ড কনসালটেন্সি এবং ফায়ার ড্রিল প্রশিক্ষণ।",
    },
    deliverables: [
      { en: "AutoCAD 2D & 3D Fire Protection As-Built & Shop Drawings", bn: "অটোক্যাড ২ডি ও ৩ডি ফায়ার প্রোটেকশন ডিজাইন ও শপ ড্রয়িং" },
      { en: "Hydraulic Calculation (Sprinkler & Hydrant Pipe Sizing)", bn: "স্প্রিঙ্কলার ও হাইড্র্যান্টের জন্য হাইড্রোলিক ক্যালকুলেশন" },
      { en: "BFSCD Fire License, NOC & Plan Approval Processing", bn: "বিএফএসসিডি ফায়ার লাইসেন্স, এনওসি ও প্ল্যান অনুমোদন সহায়তা" },
      { en: "RSC / Nirapon / Accord Consultancy, Fire Audit & Drill Training", bn: "আরএসসি / নিরাপন / অ্যাকর্ড কনসালটেন্সি, ফায়ার অডিট ও ড্রিল ট্রেনিং" },
    ],
    standards: ["BNBC 2020", "BFSCD", "RSC / Nirapon"],
  },
  {
    id: "building-management-system",
    number: "03",
    iconName: "Cpu",
    image: "/images/services/building-management-system.jpg",
    name: {
      en: "Building Management System (BMS)",
      bn: "বিল্ডিং ম্যানেজমেন্ট সিস্টেম (BMS)",
    },
    summary: {
      en: "Integrated central building automation linking fire alarms, HVAC, energy metering, access control, CCTV, and smart lift/lighting control.",
      bn: "ফায়ার অ্যালার্ম ইন্টারফেসিং, এনার্জি মনিটরিং, অ্যাক্সেস কন্ট্রোল, সিসিটিভি এবং স্মার্ট লাইটিং/লিফট কন্ট্রোলসহ সেন্ট্রাল বিএমএস।",
    },
    deliverables: [
      { en: "Central BMS Workstation & BACnet/Modbus Integration", bn: "সেন্ট্রাল বিএমএস ওয়ার্কস্টেশন এবং ব্যাকনেট/মডবাস ইন্টিগ্রেশন" },
      { en: "Fire Alarm (FACP) Interfacing for Automated Emergency Actions", bn: "জরুরি পরিস্থিতিতে অটোমেশনের জন্য ফায়ার অ্যালার্ম ইন্টারফেসিং" },
      { en: "Real-Time Energy Monitoring, Access Control & IP CCTV", bn: "রিয়েল-টাইম এনার্জি মনিটরিং, অ্যাক্সেস কন্ট্রোল ও আইপি সিসিটিভি" },
      { en: "Smart Lighting, Generator & Elevator Recall Control", bn: "স্মার্ট লাইটিং, জেনারেটর ও লিফট রিকল কন্ট্রোল" },
    ],
    standards: ["BACnet", "Modbus", "ISO 16484"],
  },
  {
    id: "hvac-system",
    number: "04",
    iconName: "Wind",
    image: "/images/services/hvac-system.jpg",
    name: {
      en: "HVAC System",
      bn: "এইচভিএসি (HVAC) সিস্টেম",
    },
    summary: {
      en: "Commercial and industrial Chiller, VRF/VRV installation, GI/pre-insulated ducting, UL fire & smoke dampers, and Testing, Adjusting & Balancing (TAB).",
      bn: "চিলার, ভিআরএফ/ভিআরভি ইনস্টলেশন, ডাক্টিং, ফায়ার ও স্মোক ড্যাম্পার এবং এইচভিএসি টেস্টিং, অ্যাডজাস্টিং ও ব্যালেন্সিং (TAB)।",
    },
    deliverables: [
      { en: "Water/Air-Cooled Chiller & VRF/VRV System Installation", bn: "চিলার এবং ভিআরএফ/ভিআরভি এসি সিস্টেম ইনস্টলেশন" },
      { en: "GI & Pre-Insulated Duct Fabrication & Acoustic Insulation", bn: "জিআই ও প্রি-ইনসুলেটেড ডাক্ট ফেব্রিকেশন ও ইনসুলেশন" },
      { en: "UL-Listed Motorized Fire & Smoke Damper Integration", bn: "ইউএল অনুমোদিত মটোরাইজড ফায়ার ও স্মোক ড্যাম্পার সংযোগ" },
      { en: "HVAC Testing, Adjusting & Balancing (TAB) Certification", bn: "এইচভিএসি টেস্টিং, অ্যাডজাস্টিং ও ব্যালেন্সিং (TAB)" },
    ],
    standards: ["ASHRAE", "SMACNA", "UL 555"],
  },
  {
    id: "air-ventilation",
    number: "05",
    iconName: "Fan",
    image: "/images/services/air-ventilation.jpg",
    name: {
      en: "Air Ventilation & Smoke Control",
      bn: "এয়ার ভেন্টিলেশন ও স্মোক কন্ট্রোল",
    },
    summary: {
      en: "Life-safety ventilation including basement jet fan systems, staircase & lift shaft pressurization, industrial exhaust, and smoke extraction.",
      bn: "বেসমেন্ট জেট ফ্যান, সিঁড়ি ও লিফট প্রেসারাইজেশন, ইন্ডাস্ট্রিয়াল এগজস্ট এবং ধোঁয়া নিষ্কাশন (স্মোক এক্সট্রাকশন) সিস্টেম।",
    },
    deliverables: [
      { en: "Basement Car Park Impulse Jet Fan Ventilation System", bn: "বেসমেন্ট কার পার্ক ইম্পালস জেট ফ্যান ভেন্টিলেশন সিস্টেম" },
      { en: "Staircase & Lift Well Positive-Pressure Pressurization", bn: "সিঁড়ি ও লিফট শ্যাফট পজিটিভ প্রেসারাইজেশন সিস্টেম" },
      { en: "Industrial Fume, Heat & Boiler Room Exhaust Fans", bn: "শিল্প কারখানার তাপ ও ধোঁয়া নিষ্কাশনকারী ইন্ডাস্ট্রিয়াল এগজস্ট" },
      { en: "400°C / 2-Hour Rated High-Temp Smoke Extraction Fans", bn: "৪০০°সে./২-ঘণ্টা রেটেড হাই-টেম্প স্মোক এক্সট্রাকশন ফ্যান" },
    ],
    standards: ["EN 12101-3", "NFPA 92", "BS 5588"],
  },
  {
    id: "pava-system",
    number: "06",
    iconName: "Megaphone",
    image: "/images/services/pava-system.jpg",
    name: {
      en: "Public Address & Voice Evacuation (PAVA)",
      bn: "পাবলিক অ্যাড্রেস ও ভয়েস ইভাকুয়েশন (PAVA)",
    },
    summary: {
      en: "EN 54-16 certified voice alarm & evacuation systems with multi-zone ceiling/horn speakers and seamless FACP emergency override.",
      bn: "ইএন ৫৪-১৬ সার্টিফাইড ভয়েস অ্যালার্ম, মাল্টি-জোন পিএ স্পিকার এবং ফায়ার অ্যালার্ম প্যানেলের সাথে সরাসরি ইন্টারফেসিং।",
    },
    deliverables: [
      { en: "EN 54-16 Voice Evacuation Controllers & Digital Amplifiers", bn: "ইএন ৫৪-১৬ ভয়েস ইভাকুয়েশন কন্ট্রোলার ও ডিজিটাল অ্যামপ্লিফায়ার" },
      { en: "Multi-Zone Fire-Rated Ceiling, Wall & Horn Speakers", bn: "মাল্টি-জোন ফায়ার-রেটেড সিলিং, ওয়াল ও হর্ন স্পিকার" },
      { en: "Automated Phased Evacuation & Fire Alarm Interfacing", bn: "ফায়ার অ্যালার্ম ইন্টারফেসিং ও অটোমেটেড ভয়েস ঘোষণা" },
      { en: "Fireman Microphone Console & Paging Stations", bn: "ফায়ারম্যান মাইক্রোফোন কনসোল ও পেজিং স্টেশন" },
    ],
    standards: ["EN 54-16", "EN 54-24", "NFPA 72"],
  },
  {
    id: "maintenance-testing",
    number: "07",
    iconName: "Wrench",
    image: "/images/services/maintenance-testing.jpg",
    name: {
      en: "Maintenance & Testing (AMC)",
      bn: "মেইনটেন্যান্স, টেস্টিং ও এএমসি সাপোর্ট",
    },
    summary: {
      en: "Comprehensive Annual Maintenance Contracts (AMC), extinguisher refilling & hydro-testing, pump/hydrant pressure testing, and 24/7 repair support.",
      bn: "বার্ষিক মেইনটেন্যান্স চুক্তি (AMC), এক্সটিংগুইশার রিফিলিং ও হাইড্রো-টেস্টিং, পাম্প/হাইড্র্যান্ট প্রেসার টেস্টিং এবং ২৪/৭ জরুরি মেরামত।",
    },
    deliverables: [
      { en: "Annual Maintenance Contract (AMC) for Fire & MEP Systems", bn: "ফায়ার ও এমইপি সিস্টেমের বার্ষিক মেইনটেন্যান্স চুক্তি (AMC)" },
      { en: "Fire Extinguisher Refilling, Servicing & Hydro-Testing", bn: "ফায়ার এক্সটিংগুইশার রিফিলিং ও হাইড্রো-প্রেসার টেস্টিং" },
      { en: "Fire Pump Flow Test & Hydrant/Sprinkler Pressure Testing", bn: "ফায়ার পাম্প ফ্লো টেস্ট ও হাইড্র্যান্ট/স্প্রিঙ্কলার প্রেসার টেস্টিং" },
      { en: "24/7 Rapid Emergency Breakdown & Spare Parts Support", bn: "২৪/৭ জরুরি ব্রেকডাউন ও স্পেয়ার পার্টস সাপোর্ট" },
    ],
    standards: ["NFPA 25", "NFPA 10", "RSC Audit"],
  },
];
