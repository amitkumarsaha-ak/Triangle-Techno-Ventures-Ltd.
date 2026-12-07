import { BilingualText } from "./site";

export interface ProductCategory {
  id: string;
  slug: string;
  iconName: string;
  image: string;
  name: BilingualText;
  shortDesc: BilingualText;
  standards: string[];
}

export interface ProductItem {
  id: string;
  sku: string;
  categoryId: string;
  image?: string;
  name: BilingualText;
  description: BilingualText;
  standards: string[];
  specs: { label: string; value: string }[];
  featured?: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "fire-pumps",
    slug: "fire-pumps",
    iconName: "Gauge",
    image: "/images/products/fp-electric.jpg",
    name: { en: "Fire Pumps", bn: "ফায়ার পাম্প" },
    shortDesc: {
      en: "Electric, Diesel, Jockey, Booster, Vertical Turbine, Control Panels & Flow Meters.",
      bn: "ইলেকট্রিক, ডিজেল, জকি, বুস্টার, ভার্টিক্যাল টারবাইন পাম্প, কন্ট্রোল প্যানেল ও ফ্লো মিটার।",
    },
    standards: ["UL Listed", "FM Approved", "NFPA 20"],
  },
  {
    id: "fire-suppression",
    slug: "fire-suppression",
    iconName: "Flame",
    image: "/images/products/fs-fm200.jpg",
    name: { en: "Fire Suppression", bn: "ফায়ার সাপ্রেশন সিস্টেম" },
    shortDesc: {
      en: "FM-200, Novec 1230, CO2, Inert Gas, Kitchen Hood, Clean Agent, Aerosol & Tube-Based.",
      bn: "এফএম-২০০, নোভেক ১২৩০, CO2, ইনার্ট গ্যাস, কিচেন হুড, ক্লিন এজেন্ট ও টিউব সাপ্রেশন।",
    },
    standards: ["NFPA 2001", "UL/FM", "EN 15004"],
  },
  {
    id: "fire-extinguishers",
    slug: "fire-extinguishers",
    iconName: "ShieldAlert",
    image: "/images/products/fe-abc-powder.jpg",
    name: { en: "Fire Extinguishers", bn: "ফায়ার এক্সটিংগুইশার" },
    shortDesc: {
      en: "ABC Dry Powder, CO2, Foam, Water, Water Mist, Clean Agent, Class K, Trolley & Modular.",
      bn: "এবিসি ড্রাই পাউডার, CO2, ফোম, ওয়াটার, ওয়াটার মিস্ট, ক্লাস কে ও ট্রলি মাউন্টেড।",
    },
    standards: ["EN 3", "UL Listed", "BFSCD"],
  },
  {
    id: "fire-detection-alarm",
    slug: "fire-detection-alarm",
    iconName: "BellRing",
    image: "/images/products/fd-facp.jpg",
    name: { en: "Fire Detection & Alarm", bn: "ফায়ার ডিটেকশন ও অ্যালার্ম" },
    shortDesc: {
      en: "Addressable & Conventional FACP, Smoke/Heat/Multi/Beam/VESDA, Gas & Flame Detectors, MCP.",
      bn: "অ্যাড্রেসেবল ও কনভেনশনাল এফএসিপি, স্মোক/হিট/বিম/ভেসডা, গ্যাস ও ফ্লেম ডিটেক্টর, এমসিপি।",
    },
    standards: ["EN 54", "UL 864", "NFPA 72"],
  },
  {
    id: "fire-hydrant-hose",
    slug: "fire-hydrant-hose",
    iconName: "Droplets",
    image: "/images/products/fh-landing-pillar.jpg",
    name: { en: "Fire Hydrant & Hose Reel", bn: "ফায়ার হাইড্র্যান্ট ও হোস রিল" },
    shortDesc: {
      en: "Landing Valve, Pillar Hydrant, Hose Reel Drum, RRL/Canvas Hose, Nozzle, Breeching Inlet.",
      bn: "ল্যান্ডিং ভালভ, পিলার হাইড্র্যান্ট, হোস রিল ড্রাম, আরআরএল/ক্যানভাস হোস, নজল ও ব্রিচিং ইনলেট।",
    },
    standards: ["BS 5041", "UL/FM", "NFPA 14"],
  },
  {
    id: "fire-sprinkler",
    slug: "fire-sprinkler",
    iconName: "CloudRain",
    image: "/images/products/sp-heads.jpg",
    name: { en: "Fire Sprinkler System", bn: "ফায়ার স্প্রিঙ্কলার সিস্টেম" },
    shortDesc: {
      en: "Upright, Pendent, Sidewall, Concealed & ESFR Heads, Alarm, Deluge, Pre-Action & ZCVA Valves.",
      bn: "আপরাইট, পেন্ডেন্ট, সাইডওয়াল, কনসিল্ড ও ইএসএফআর স্প্রিঙ্কলার হেড এবং অ্যালার্ম/ডেলুজ ভালভ।",
    },
    standards: ["UL Listed", "FM Approved", "NFPA 13"],
  },
  {
    id: "passive-fire-protection",
    slug: "passive-fire-protection",
    iconName: "DoorClosed",
    image: "/images/products/pf-fire-door.jpg",
    name: { en: "Passive Fire Protection", bn: "প্যাসিভ ফায়ার প্রোটেকশন" },
    shortDesc: {
      en: "Fire-Rated Doors, Panic Bar, Closer, Roller Shutter, Fire Curtain, Firestop & Paint.",
      bn: "ফায়ার-রেটেড ডোর, প্যানিক বার, ডোর ক্লোজার, রোলার শাটার, ফায়ার কার্টেন ও ফায়ারস্টপ।",
    },
    standards: ["UL 10C", "BS 476", "ASTM E814"],
  },
  {
    id: "emergency-light-signage",
    slug: "emergency-light-signage",
    iconName: "Lightbulb",
    image: "/images/products/el-exit-twinspot.jpg",
    name: { en: "Emergency Light & Signage", bn: "ইমার্জেন্সি লাইট ও সাইনেজ" },
    shortDesc: {
      en: "LED Exit Signs, Twin-Spot Emergency Lights, Photoluminescent Signs & Safety Signboards.",
      bn: "এলইডি এক্সিট সাইন, টুইন-স্পট ইমার্জেন্সি লাইট, ফটোলুমিনেসেন্ট সাইন ও সেফটি সাইনবোর্ড।",
    },
    standards: ["EN 60598", "ISO 7010", "NFPA 101"],
  },
  {
    id: "safety-gear-ppe",
    slug: "safety-gear-ppe",
    iconName: "HardHat",
    image: "/images/products/sg-suits-ppe.jpg",
    name: { en: "Safety Gear & PPE", bn: "সেফটি গিয়ার ও পিপিই" },
    shortDesc: {
      en: "Proximity Suit, Turnout Gear, Helmet/Gloves/Boots, SCBA, EEBD, Fire Blanket & Stretcher.",
      bn: "প্রক্সিমিটি স্যুট, টার্নআউট গিয়ার, হেলমেট/গ্লাভস/বুট, এসসিবিএ, ইইবিডি ও ফায়ার ব্ল্যাঙ্কেট।",
    },
    standards: ["EN 469", "NFPA 1971", "CE"],
  },
  {
    id: "valves-fittings",
    slug: "valves-fittings",
    iconName: "Wrench",
    image: "/images/products/vf-osy-butterfly.jpg",
    name: { en: "Valves & Fittings", bn: "ভালভ ও ফিটিংস" },
    shortDesc: {
      en: "Grooved Couplings & Fittings, OS&Y Gate, Butterfly, Check (NRV), PRV, Y-Strainer & Air Valve.",
      bn: "গ্রুভড কাপলিং ও ফিটিংস, ওএসএন্ডওয়াই গেট ভালভ, বাটারফ্লাই, চেক ভালভ, পিআরভি ও ওয়াই-স্ট্রেইনার।",
    },
    standards: ["UL Listed", "FM Approved", "ANSI/AWWA"],
  },
];

export const PRODUCTS: ProductItem[] = [
  // 1. Fire Pumps
  {
    id: "fp-electric",
    sku: "TTVL-FP-101",
    categoryId: "fire-pumps",
    featured: true,
    name: { en: "UL/FM Electric Motor Driven Fire Pump", bn: "ইউএল/এফএম ইলেকট্রিক ফায়ার পাম্প" },
    description: {
      en: "Horizontal split-case & end-suction centrifugal electric fire pumps engineered for industrial hydrant and sprinkler networks.",
      bn: "শিল্প কারখানার হাইড্র্যান্ট ও স্প্রিঙ্কলার নেটওয়ার্কের জন্য অনুমোদিত হরিজন্টাল স্প্লিট-কেস ইলেকট্রিক ফায়ার পাম্প।",
    },
    standards: ["UL Listed", "FM Approved", "NFPA 20"],
    specs: [
      { label: "Flow Capacity", value: "250 – 2500 GPM" },
      { label: "Head Range", value: "60 – 160 PSI" },
      { label: "Power Supply", value: "380V-415V / 50Hz" },
    ],
  },
  {
    id: "fp-diesel",
    sku: "TTVL-FP-102",
    categoryId: "fire-pumps",
    featured: true,
    name: { en: "Diesel Engine Driven Fire Pump Set", bn: "ডিজেল ইঞ্জিন চালিত ফায়ার পাম্প সেট" },
    description: {
      en: "Heavy-duty standby diesel fire pump with radiator/heat-exchanger cooling, dual battery bank, and fuel day tank.",
      bn: "রেডিয়েটর/হিট এক্সচেঞ্জার কুলিং, ডুয়াল ব্যাটারি ব্যাংক ও ফুয়েল ট্যাংকসহ হেভি-ডিউটি ডিজেল ফায়ার পাম্প।",
    },
    standards: ["UL Listed", "FM Approved", "NFPA 20"],
    specs: [
      { label: "Flow Capacity", value: "500 – 3000 GPM" },
      { label: "Engine", value: "Clarke / Perkins / Cummins" },
      { label: "Starting", value: "Auto Dual 12V/24V DC" },
    ],
  },
  {
    id: "fp-jockey",
    sku: "TTVL-FP-103",
    categoryId: "fire-pumps",
    name: { en: "Vertical Multistage Jockey & Booster Pump", bn: "ভার্টিক্যাল মাল্টিস্টেজ জকি ও বুস্টার পাম্প" },
    description: {
      en: "Stainless steel multistage pressure maintenance jockey pump to keep fire mains pressurized and prevent false main pump starts.",
      bn: "ফায়ার মেইন লাইনে চাপ ধরে রাখার জন্য স্টেইনলেস স্টিল মাল্টিস্টেজ জকি ও বুস্টার পাম্প।",
    },
    standards: ["NFPA 20", "CE"],
    specs: [
      { label: "Flow Rate", value: "5 – 50 GPM" },
      { label: "Material", value: "SS304 / SS316 Impeller" },
      { label: "Max Pressure", value: "Up to 25 Bar" },
    ],
  },
  {
    id: "fp-vertical-turbine",
    sku: "TTVL-FP-104",
    categoryId: "fire-pumps",
    name: { en: "Vertical Turbine Fire Pump", bn: "ভার্টিক্যাল টারবাইন ফায়ার পাম্প" },
    description: {
      en: "Deep-sump vertical turbine pump designed for underground reservoirs and non-positive suction lift applications.",
      bn: "ভূগর্ভস্থ জলাধার ও ডিপ-সাম্প অ্যাপ্লিকেশনের জন্য ভার্টিক্যাল টারবাইন ফায়ার পাম্প।",
    },
    standards: ["UL Listed", "FM Approved", "NFPA 20"],
    specs: [
      { label: "Flow Capacity", value: "500 – 2500 GPM" },
      { label: "Column Length", value: "Custom up to 15m" },
      { label: "Drive", value: "Electric / Diesel Right-Angle Gear" },
    ],
  },
  {
    id: "fp-control-panel",
    sku: "TTVL-FP-105",
    categoryId: "fire-pumps",
    name: { en: "Fire Pump Controller, Pressure Switch & Flow Meter", bn: "ফায়ার পাম্প কন্ট্রোল প্যানেল, প্রেসার সুইচ ও ফ্লো মিটার" },
    description: {
      en: "Microprocessor-based UL/FM fire pump controllers (Star-Delta/Soft Starter/ATS), Mercoid pressure switches, and Venturi flow meters.",
      bn: "মাইক্রোপ্রসেসর ভিত্তিক ফায়ার পাম্প কন্ট্রোলার, প্রেসার সুইচ এবং এনএফপিএ-২০ মানের ফ্লো মিটার।",
    },
    standards: ["UL 218", "FM Approved", "NFPA 20"],
    specs: [
      { label: "Enclosure", value: "NEMA 2 / IP54" },
      { label: "Flow Meter", value: "2\" – 12\" Venturi / Annubar" },
      { label: "Logging", value: "Event & Pressure Data Logger" },
    ],
  },

  // 2. Fire Suppression
  {
    id: "fs-fm200",
    sku: "TTVL-FS-201",
    categoryId: "fire-suppression",
    featured: true,
    name: { en: "FM-200 (HFC-227ea) Clean Agent System", bn: "এফএম-২০০ ক্লিন এজেন্ট সাপ্রেশন সিস্টেম" },
    description: {
      en: "Zero-residue gaseous fire suppression for server rooms, data centers, switchgear rooms, and archives with 10-second discharge.",
      bn: "সার্ভার রুম, ডেটা সেন্টার ও সুইচগিয়ার রুমের জন্য ১০ সেকেন্ডে অগ্নিনির্বাপণকারী এফএম-২০০ সিস্টেম।",
    },
    standards: ["UL Listed", "FM Approved", "NFPA 2001"],
    specs: [
      { label: "Discharge Time", value: "<= 10 Seconds" },
      { label: "Working Pressure", value: "25 / 42 Bar" },
      { label: "Safety", value: "Safe for Occupied Spaces" },
    ],
  },
  {
    id: "fs-novec",
    sku: "TTVL-FS-202",
    categoryId: "fire-suppression",
    name: { en: "Novec 1230 (FK-5-1-12) Fire Suppression", bn: "নোভেক ১২৩০ ফায়ার সাপ্রেশন সিস্টেম" },
    description: {
      en: "Eco-friendly clean agent fluid with 0 ODP and GWP < 1, protecting high-value electronics, telecom, and control rooms.",
      bn: "পরিবেশবান্ধব ও ইলেকট্রনিক্স সুরক্ষায় ব্যবহৃত নোভেক ১২৩০ ক্লিন এজেন্ট ফায়ার সাপ্রেশন।",
    },
    standards: ["UL Listed", "FM Approved", "NFPA 2001"],
    specs: [
      { label: "Ozone Depletion", value: "0.00 ODP" },
      { label: "GWP", value: "< 1" },
      { label: "Cylinder Sizes", value: "16L – 180L" },
    ],
  },
  {
    id: "fs-co2-inert",
    sku: "TTVL-FS-203",
    categoryId: "fire-suppression",
    name: { en: "CO2 & Inert Gas (IG-541 / IG-55) Suppression", bn: "CO2 ও ইনার্ট গ্যাস (IG-541/IG-55) সাপ্রেশন" },
    description: {
      en: "High-pressure CO2 and 200/300 Bar Inert Gas total flooding systems for generator rooms, turbines, and industrial hazards.",
      bn: "জেনারেটর রুম ও শিল্প ঝুঁকির জন্য হাই-প্রেশার CO2 এবং ইনার্ট গ্যাস টোটাল ফ্লাডিং সিস্টেম।",
    },
    standards: ["NFPA 12", "NFPA 2001", "UL/FM"],
    specs: [
      { label: "Inert Pressure", value: "200 / 300 Bar" },
      { label: "CO2 Type", value: "High Pressure Seamless" },
      { label: "Actuation", value: "Solenoid + Manual + Pneumatic" },
    ],
  },
  {
    id: "fs-kitchen-hood",
    sku: "TTVL-FS-204",
    categoryId: "fire-suppression",
    name: { en: "Wet Chemical Kitchen Hood Suppression", bn: "কিচেন হুড ফায়ার সাপ্রেশন সিস্টেম" },
    description: {
      en: "Automatic UL 300 kitchen hood suppression protecting commercial cooking ranges, fryers, exhaust plenums, and ducts.",
      bn: "বাণিজ্যিক কিচেন হুড, ফ্রায়ার ও ডাক্ট সুরক্ষার জন্য স্বয়ংক্রিয় ওয়েট কেমিক্যাল সাপ্রেশন।",
    },
    standards: ["UL 300", "NFPA 17A", "NFPA 96"],
    specs: [
      { label: "Agent", value: "Potassium Acetate Wet Chemical" },
      { label: "Detection", value: "Fusible Link / Linear Thermal" },
      { label: "Gas Shutoff", value: "Integrated Mechanical/Solenoid" },
    ],
  },
  {
    id: "fs-aerosol-tube",
    sku: "TTVL-FS-205",
    categoryId: "fire-suppression",
    name: { en: "Aerosol & Tube-Based Panel Suppression", bn: "অ্যারোসল ও টিউব-ভিত্তিক প্যানেল সাপ্রেশন" },
    description: {
      en: "Compact condensed aerosol generators and direct/indirect pneumatic detection tube systems for electrical panels, CNC, and server racks.",
      bn: "ইলেকট্রিক্যাল প্যানেল, সিএনসি মেশিন ও সার্ভার র‍্যাকের জন্য অ্যারোসল ও টিউব-ভিত্তিক সাপ্রেশন।",
    },
    standards: ["UL 2775", "NFPA 2010", "CE"],
    specs: [
      { label: "Power Needed", value: "Zero Power (Pneumatic Tube)" },
      { label: "Agent", value: "Clean Agent / Condensed Aerosol" },
      { label: "Coverage", value: "0.5 m³ to 15 m³ per Unit" },
    ],
  },

  // 3. Fire Extinguishers
  {
    id: "fe-abc-powder",
    sku: "TTVL-FE-301",
    categoryId: "fire-extinguishers",
    featured: true,
    name: { en: "ABC Dry Powder Fire Extinguisher", bn: "এবিসি ড্রাই পাউডার ফায়ার এক্সটিংগুইশার" },
    description: {
      en: "Multi-purpose stored-pressure ABC mono-ammonium phosphate extinguisher for Class A, B, C, and electrical fires.",
      bn: "ক্লাস এ, বি, সি এবং বৈদ্যুতিক আগুনের জন্য মাল্টি-পারপাস এবিসি ড্রাই পাউডার এক্সটিংগুইশার।",
    },
    standards: ["EN 3", "UL Listed", "BFSCD"],
    specs: [
      { label: "Capacities", value: "2kg, 4kg, 6kg, 9kg, 12kg" },
      { label: "Working Pressure", value: "15 Bar (N2)" },
      { label: "Powder Grade", value: "40% / 70% / 90% MAP" },
    ],
  },
  {
    id: "fe-co2",
    sku: "TTVL-FE-302",
    categoryId: "fire-extinguishers",
    name: { en: "CO2 Fire Extinguisher (Seamless Alloy Steel)", bn: "CO2 ফায়ার এক্সটিংগুইশার" },
    description: {
      en: "Clean, non-conductive Carbon Dioxide extinguisher ideal for electrical panels, server rooms, and laboratory equipment.",
      bn: "বৈদ্যুতিক প্যানেল, সার্ভার রুম ও ল্যাবরেটরির জন্য পরিষ্কার ও নিরাপদ CO2 এক্সটিংগুইশার।",
    },
    standards: ["EN 3", "BS 5423", "BFSCD"],
    specs: [
      { label: "Capacities", value: "2kg, 3kg, 5kg, 10kg, 22.5kg" },
      { label: "Test Pressure", value: "250 Bar" },
      { label: "Discharge Horn", value: "Anti-static Swivel Horn" },
    ],
  },
  {
    id: "fe-foam-water-mist",
    sku: "TTVL-FE-303",
    categoryId: "fire-extinguishers",
    name: { en: "Foam (AFFF), Water & Water Mist Extinguisher", bn: "ফোম (AFFF), ওয়াটার ও ওয়াটার মিস্ট এক্সটিংগুইশার" },
    description: {
      en: "AFFF Foam for flammable liquid fires, plus de-ionized Water Mist extinguishers safe for energized electrical hazards.",
      bn: "তরল জ্বালানির আগুনের জন্য AFFF ফোম এবং আধুনিক ওয়াটার মিস্ট ফায়ার এক্সটিংগুইশার।",
    },
    standards: ["EN 3", "CE"],
    specs: [
      { label: "Capacities", value: "6L, 9L, 50L" },
      { label: "Lining", value: "Internal Anti-Corrosion PE" },
      { label: "Fire Rating", value: "Class A & B" },
    ],
  },
  {
    id: "fe-clean-classk",
    sku: "TTVL-FE-304",
    categoryId: "fire-extinguishers",
    name: { en: "Clean Agent & Wet Chemical (Class K) Extinguisher", bn: "ক্লিন এজেন্ট ও ওয়েট কেমিক্যাল (ক্লাস কে) এক্সটিংগুইশার" },
    description: {
      en: "HFC-236fa / FK-5-1-12 Clean Agent for precision electronics and Class K Wet Chemical for commercial kitchen cooking oils.",
      bn: "ইলেকট্রনিক্সের জন্য ক্লিন এজেন্ট এবং বাণিজ্যিক রান্নাঘরের তেলের আগুনের জন্য ক্লাস কে এক্সটিংগুইশার।",
    },
    standards: ["UL Listed", "EN 3", "NFPA 10"],
    specs: [
      { label: "Capacities", value: "2kg, 4kg, 6L, 9L" },
      { label: "Residue", value: "Zero Residue (Clean Agent)" },
      { label: "Class K", value: "Saponification Cooling" },
    ],
  },
  {
    id: "fe-trolley-modular",
    sku: "TTVL-FE-305",
    categoryId: "fire-extinguishers",
    name: { en: "Trolley-Mounted & Automatic Modular Extinguisher", bn: "ট্রলি-মাউন্টেড ও অটোমেটিক মডুলার এক্সটিংগুইশার" },
    description: {
      en: "Wheeled 25kg/50kg/75kg trolley units for fuel depots & warehouses, plus ceiling-mounted 5kg/10kg automatic sprinkler-bulb modular units.",
      bn: "গুদাম ও ফুয়েল ডিপোর জন্য ২৫-৭৫ কেজি ট্রলি ইউনিট এবং সিলিং-মাউন্টেড অটোমেটিক মডুলার এক্সটিংগুইশার।",
    },
    standards: ["EN 1866", "BFSCD"],
    specs: [
      { label: "Trolley Sizes", value: "25kg, 50kg, 75kg, 100kg" },
      { label: "Modular Trigger", value: "68°C Glass Bulb" },
      { label: "Media", value: "ABC Powder / Clean Agent / CO2" },
    ],
  },

  // 4. Fire Detection & Alarm
  {
    id: "fd-facp",
    sku: "TTVL-FD-401",
    categoryId: "fire-detection-alarm",
    featured: true,
    name: { en: "Addressable & Conventional Fire Alarm Control Panel", bn: "অ্যাড্রেসেবল ও কনভেনশনাল ফায়ার অ্যালার্ম প্যানেল (FACP)" },
    description: {
      en: "1-to-8 loop intelligent addressable FACP with graphical LCD, network capability, and 2-to-32 zone conventional panels.",
      bn: "গ্রাফিক্যাল এলসিডি ও নেটওয়ার্ক সুবিধাযুক্ত ১-৮ লুপ অ্যাড্রেসেবল এবং ২-৩২ জোন কনভেনশনাল এফএসিপি।",
    },
    standards: ["EN 54-2/4", "UL 864", "NFPA 72"],
    specs: [
      { label: "Loop Capacity", value: "126 – 250 Devices / Loop" },
      { label: "Backup Battery", value: "24V DC Sealed Lead Acid" },
      { label: "Interfacing", value: "BMS, Lift, HVAC, PAVA" },
    ],
  },
  {
    id: "fd-detectors",
    sku: "TTVL-FD-402",
    categoryId: "fire-detection-alarm",
    name: { en: "Optical Smoke, Heat, Multi-Sensor & Beam Detectors", bn: "অপটিক্যাল স্মোক, হিট, মাল্টি-সেন্সর ও বিম ডিটেক্টর" },
    description: {
      en: "Full range of point detectors and long-range reflective optical beam smoke detectors (up to 100m) for high-bay warehouses.",
      bn: "উচ্চ সিলিংয়ের গুদাম ও কারখানার জন্য স্মোক, হিট, মাল্টি-সেন্সর এবং ১০০ মিটার রেঞ্জের বিম স্মোক ডিটেক্টর।",
    },
    standards: ["EN 54-7/5", "UL 268", "FM Approved"],
    specs: [
      { label: "Beam Range", value: "5m – 100m" },
      { label: "Heat Rating", value: "57°C Fixed / Rate-of-Rise" },
      { label: "Drift Comp.", value: "Automatic Sensitivity Calibration" },
    ],
  },
  {
    id: "fd-vesda-gas-flame",
    sku: "TTVL-FD-403",
    categoryId: "fire-detection-alarm",
    name: { en: "VESDA Aspirating, Gas & UV/IR Flame Detectors", bn: "ভেসডা, গ্যাস ও ফ্লেম ডিটেক্টর" },
    description: {
      en: "Very Early Smoke Detection Apparatus (VESDA) for data centers, plus industrial LPG/CH4/CO gas detectors and UV/IR flame detectors.",
      bn: "ডেটা সেন্টারের জন্য ভেসডা সিস্টেম এবং শিল্প কারখানার জন্য এলপিজি/সিএইচ৪ গ্যাস ও ফ্লেম ডিটেক্টর।",
    },
    standards: ["UL Listed", "FM Approved", "ATEX"],
    specs: [
      { label: "VESDA Coverage", value: "Up to 2,000 m² per Unit" },
      { label: "Gas Output", value: "4-20mA / RS485 Modbus" },
      { label: "Flame Response", value: "< 5 Seconds (UV/IR)" },
    ],
  },
  {
    id: "fd-notification-modules",
    sku: "TTVL-FD-404",
    categoryId: "fire-detection-alarm",
    name: { en: "MCP, Sounder Strobe, Alarm Bell, Isolator & Modules", bn: "এমসিপি, সাউন্ডার ও স্ট্রোব, অ্যালার্ম বেল ও মডিউল" },
    description: {
      en: "Resettable manual call points, high-dB horn strobes, 6-inch motorized alarm bells, short-circuit isolators, and relay/control modules.",
      bn: "ম্যানুয়াল কল পয়েন্ট, হর্ন স্ট্রোব, অ্যালার্ম বেল, আইসোলেটর এবং কন্ট্রোল ও মনিটর মডিউল।",
    },
    standards: ["EN 54-11/3", "UL 464"],
    specs: [
      { label: "Sound Output", value: "95 – 110 dB @ 1m" },
      { label: "MCP Type", value: "Indoor / IP67 Weatherproof" },
      { label: "Voltage", value: "24V DC Loop/External" },
    ],
  },

  // 5. Fire Hydrant & Hose Reel
  {
    id: "fh-landing-pillar",
    sku: "TTVL-FH-501",
    categoryId: "fire-hydrant-hose",
    featured: true,
    name: { en: "Landing Valve & External Pillar Hydrant", bn: "ল্যান্ডিং ভালভ ও পিলার হাইড্র্যান্ট" },
    description: {
      en: "Gunmetal/ductile iron 2.5-inch oblique landing valves for wet/dry risers and 2-way/3-way external underground & pillar hydrants.",
      bn: "ওয়েট রাইজারের জন্য গানমেটাল ল্যান্ডিং ভালভ এবং বহিরাঙ্গন ২-ওয়ে/৩-ওয়ে পিলার হাইড্র্যান্ট।",
    },
    standards: ["BS 5041", "UL Listed", "FM Approved"],
    specs: [
      { label: "Size", value: "2.5\" (65mm) Instantaneous" },
      { label: "Test Pressure", value: "22.5 Bar" },
      { label: "Body", value: "Gunmetal / Ductile Iron" },
    ],
  },
  {
    id: "fh-hose-reel-pipe",
    sku: "TTVL-FH-502",
    categoryId: "fire-hydrant-hose",
    name: { en: "Swing Fire Hose Reel Drum & RRL/Canvas Hose Pipe", bn: "হোস রিল ড্রাম ও আরআরএল/ক্যানভাস হোস পাইপ" },
    description: {
      en: "180° swing-type 19mm/25mm x 30m fire hose reel drums and 63mm RRL/Canvas fire hoses with brass/stainless couplings.",
      bn: "৩০ মিটার সুইং-টাইপ ফায়ার হোস রিল ড্রাম এবং ব্রাস কাপলিংসহ ৬৩মিমি আরআরএল/ক্যানভাস হোস পাইপ।",
    },
    standards: ["EN 671-1", "BS 6391", "UL Listed"],
    specs: [
      { label: "Hose Reel", value: "19mm / 25mm x 30m" },
      { label: "RRL Hose", value: "63mm x 15m / 30m" },
      { label: "Working Pressure", value: "12 – 15 Bar" },
    ],
  },
  {
    id: "fh-box-breeching-axe",
    sku: "TTVL-FH-503",
    categoryId: "fire-hydrant-hose",
    name: { en: "Hydrant Cabinet, 2/4-Way Breeching Inlet, Nozzle & Axe", bn: "হাইড্র্যান্ট বক্স, ২/৪-ওয়ে ব্রিচিং ইনলেট, নজল ও ফায়ারম্যান কুড়াল" },
    description: {
      en: "Powder-coated MS/SS hydrant cabinets, 2-way & 4-way fire brigade breeching inlets, branch pipe nozzles, and insulated fireman axes.",
      bn: "পাউডার-কোটেড হাইড্র্যান্ট বক্স, ২-ওয়ে/৪-ওয়ে ব্রিচিং ইনলেট, জেট/স্প্রে নজল ও ফায়ারম্যান কুড়াল।",
    },
    standards: ["BS 5041-3", "BFSCD"],
    specs: [
      { label: "Breeching Inlet", value: "100mm / 150mm Flanged" },
      { label: "Cabinet Steel", value: "1.5mm / 1.8mm CRCA" },
      { label: "Axe Insulation", value: "20kV Tested Rubber Handle" },
    ],
  },

  // 6. Fire Sprinkler System
  {
    id: "sp-heads",
    sku: "TTVL-SP-601",
    categoryId: "fire-sprinkler",
    featured: true,
    name: { en: "Upright, Pendent, Sidewall, Concealed & ESFR Sprinklers", bn: "আপরাইট, পেন্ডেন্ট, সাইডওয়াল, কনসিল্ড ও ইএসএফআর স্প্রিঙ্কলার হেড" },
    description: {
      en: "UL/FM standard & quick-response glass bulb sprinkler heads (K5.6, K8.0, K11.2, K14, K17, K25 ESFR) in brass, chrome, and white finishes.",
      bn: "বিভিন্ন কে-ফ্যাক্টর ও তাপমাত্রার ইউএল/এফএম অনুমোদিত আপরাইট, পেন্ডেন্ট, সাইডওয়াল, কনসিল্ড ও ইএসএফআর স্প্রিঙ্কলার হেড।",
    },
    standards: ["UL Listed", "FM Approved", "NFPA 13"],
    specs: [
      { label: "Temp Ratings", value: "57°C, 68°C, 79°C, 93°C, 141°C" },
      { label: "K-Factors", value: "5.6 / 8.0 / 11.2 / 14 / 25.2" },
      { label: "Response", value: "Standard & Quick Response" },
    ],
  },
  {
    id: "sp-alarm-deluge",
    sku: "TTVL-SP-602",
    categoryId: "fire-sprinkler",
    name: { en: "Alarm Check Valve, Deluge Valve & Pre-Action Valve", bn: "অ্যালার্ম চেক ভালভ, ডেলুজ ভালভ ও প্রি-অ্যাকশন ভালভ" },
    description: {
      en: "Wet-pipe alarm check valves with water motor gong, plus hydraulic/pneumatic/electric deluge and pre-action valve trim assemblies.",
      bn: "ওয়াটার মোটর গংসহ অ্যালার্ম চেক ভালভ, ডেলুজ ভালভ এবং প্রি-অ্যাকশন ভালভ অ্যাসেম্বলি।",
    },
    standards: ["UL Listed", "FM Approved", "NFPA 13"],
    specs: [
      { label: "Sizes", value: "2\" (50mm) to 8\" (200mm)" },
      { label: "Working Pressure", value: "175 – 300 PSI" },
      { label: "End Connection", value: "Flanged / Grooved" },
    ],
  },
  {
    id: "sp-zcva-switches",
    sku: "TTVL-SP-603",
    categoryId: "fire-sprinkler",
    name: { en: "Zone Control Valve Assembly (ZCVA), Flow & Tamper Switch", bn: "জোন কন্ট্রোল ভালভ (ZCVA), ফ্লো ও ট্যাম্পার সুইচ" },
    description: {
      en: "Pre-assembled floor ZCVA manifolds with butterfly valve, vane-type water flow switch, pressure gauge, and test & drain valve.",
      bn: "ফ্লোর জোন কন্ট্রোল ভালভ অ্যাসেম্বলি, ওয়াটার ফ্লো সুইচ, সুপারভাইজরি ট্যাম্পার সুইচ ও টেস্ট-ড্রেইন।",
    },
    standards: ["UL Listed", "FM Approved"],
    specs: [
      { label: "Sizes", value: "2\" to 8\"" },
      { label: "Flow Switch", value: "SPDT Dual Contacts + Delay" },
      { label: "Pressure Rating", value: "175 – 300 PSI" },
    ],
  },

  // 7. Passive Fire Protection
  {
    id: "pf-fire-door",
    sku: "TTVL-PF-701",
    categoryId: "passive-fire-protection",
    featured: true,
    name: { en: "UL/BS Fire-Rated Steel Door with Panic Bar & Closer", bn: "ইউএল/বিএস ফায়ার-রেটেড স্টিল ডোর, প্যানিক বার ও ক্লোজার" },
    description: {
      en: "90-to-180 minute fire-rated hollow metal doors complete with UL-listed push-bar panic exit device, hydraulic door closer, and vision panel.",
      bn: "৯০ থেকে ১৮০ মিনিট ফায়ার-রেটেড স্টিল ডোর, প্যানিক বার এক্সিট ডিভাইস, ডোর ক্লোজার ও ভিশন প্যানেল।",
    },
    standards: ["UL 10C", "BS 476 Part 22", "RSC Compliant"],
    specs: [
      { label: "Fire Rating", value: "60 / 90 / 120 / 180 Mins" },
      { label: "Core", value: "Mineral Wool / Honeycomb" },
      { label: "Hardware", value: "UL Listed SS304 Panic Bar" },
    ],
  },
  {
    id: "pf-shutter-curtain",
    sku: "TTVL-PF-702",
    categoryId: "passive-fire-protection",
    name: { en: "Fire-Rated Roller Shutter & Automatic Fire Curtain", bn: "ফায়ার-রেটেড রোলার শাটার ও অটোমেটিক ফায়ার কার্টেন" },
    description: {
      en: "Motorized 2-to-4 hour fire-rated rolling shutters and concertina/vertical fire curtains triggered automatically by FACP signal.",
      bn: "ফায়ার অ্যালার্ম সিগন্যালে স্বয়ংক্রিয়ভাবে বন্ধ হওয়া ২-৪ ঘণ্টার ফায়ার-রেটেড রোলার শাটার ও ফায়ার কার্টেন।",
    },
    standards: ["BS EN 1634-1", "UL 10B"],
    specs: [
      { label: "Fire Rating", value: "120 / 240 Minutes" },
      { label: "Control", value: "24V DC Fail-Safe Gravity" },
      { label: "Max Span", value: "Custom Industrial Spans" },
    ],
  },
  {
    id: "pf-firestop-paint",
    sku: "TTVL-PF-703",
    categoryId: "passive-fire-protection",
    name: { en: "Firestop Sealant, Putty, Collar & Fire-Retardant Paint", bn: "ফায়ারস্টপ সিল্যান্ট, পুটি, কলার ও ফায়ার-রিটার্ড্যান্ট পেইন্ট" },
    description: {
      en: "Intumescent acrylic sealants, firestop putty pads, pipe collars for MEP wall/slab penetrations, and intumescent steel coatings.",
      bn: "ওয়াল ও স্ল্যাব পেনিট্রেশন সিল করার জন্য ফায়ারস্টপ সিল্যান্ট, পুটি, কলার এবং স্ট্রাকচারাল স্টিলের জন্য ফায়ার-রিটার্ড্যান্ট পেইন্ট।",
    },
    standards: ["ASTM E814", "UL 1479", "BS 476"],
    specs: [
      { label: "Rating", value: "Up to 4 Hours F/T Rating" },
      { label: "Paint Type", value: "Water/Solvent Intumescent" },
      { label: "Application", value: "Cable Trays, Pipes, Steel" },
    ],
  },

  // 8. Emergency Light & Signage
  {
    id: "el-exit-twinspot",
    sku: "TTVL-EL-801",
    categoryId: "emergency-light-signage",
    name: { en: "LED Exit Sign & Twin-Spot Emergency Light", bn: "এলইডি এক্সিট সাইন ও টুইন-স্পট ইমার্জেন্সি লাইট" },
    description: {
      en: "Maintained/non-maintained double-sided LED exit signs and high-lumen twin-spot emergency floodlights with 3-hour battery backup.",
      bn: "৩ ঘণ্টা ব্যাটারি ব্যাকআপসহ এলইডি এক্সিট সাইন এবং উচ্চ ক্ষমতাসম্পন্ন টুইন-স্পট ইমার্জেন্সি লাইট।",
    },
    standards: ["EN 60598-2-22", "NFPA 101", "RSC"],
    specs: [
      { label: "Backup Duration", value: ">= 3 Hours" },
      { label: "Battery", value: "LiFePO4 / Ni-Cd High Temp" },
      { label: "IP Rating", value: "IP40 / IP65 Weatherproof" },
    ],
  },
  {
    id: "el-signage",
    sku: "TTVL-EL-802",
    categoryId: "emergency-light-signage",
    name: { en: "Photoluminescent Sign & Bilingual Safety Signboard", bn: "ফটোলুমিনেসেন্ট সাইন ও বাংলা-ইংরেজি সেফটি সাইনবোর্ড" },
    description: {
      en: "Glow-in-the-dark PVC/aluminum photoluminescent evacuation signs, floor-level exit markers, and bilingual (EN/BN) fire safety signboards.",
      bn: "অন্ধকারে জ্বলা ফটোলুমিনেসেন্ট ইভাকুয়েশন সাইন এবং বাংলা ও ইংরেজিতে ফায়ার সেফটি সাইনবোর্ড।",
    },
    standards: ["ISO 7010", "DIN 67510", "BFSCD"],
    specs: [
      { label: "Luminance", value: "Class C Photoluminescent" },
      { label: "Material", value: "Rigid PVC / Anodized Aluminum" },
      { label: "Languages", value: "Bilingual (EN & বাংলা)" },
    ],
  },

  // 9. Safety Gear & PPE
  {
    id: "sg-suits-ppe",
    sku: "TTVL-SG-901",
    categoryId: "safety-gear-ppe",
    name: { en: "Fire Proximity Suit, Turnout Gear, Helmet, Gloves & Boots", bn: "প্রক্সিমিটি স্যুট, টার্নআউট গিয়ার, হেলমেট, গ্লাভস ও বুট" },
    description: {
      en: "Aluminized radiant-heat proximity suits, 4-layer Nomex firefighter turnout gear, EN 443 helmets, Kevlar gloves, and steel-toe fire boots.",
      bn: "অ্যালুমিনাইজড প্রক্সিমিটি স্যুট, নোমেক্স টার্নআউট গিয়ার, ফায়ার হেলমেট, কেভলার গ্লাভস ও সেফটি বুট।",
    },
    standards: ["EN 469", "NFPA 1971", "CE"],
    specs: [
      { label: "Proximity Heat", value: "Up to 1000°C Radiant" },
      { label: "Turnout Layers", value: "Nomex Outer + PTFE + Thermal" },
      { label: "Sizes", value: "M / L / XL / XXL" },
    ],
  },
  {
    id: "sg-scba-rescue",
    sku: "TTVL-SG-902",
    categoryId: "safety-gear-ppe",
    name: { en: "SCBA, EEBD, Fire Blanket & Folding Rescue Stretcher", bn: "এসসিবিএ, ইইবিডি, ফায়ার ব্ল্যাঙ্কেট ও রেসকিউ স্ট্রেচার" },
    description: {
      en: "300-bar carbon fiber Self-Contained Breathing Apparatus (SCBA), 15-min EEBD escape sets, fiberglass fire blankets, and rescue stretchers.",
      bn: "৩০০ বার কার্বন ফাইবার এসসিবিএ সেট, ১৫ মিনিটের ইইবিডি, ফায়ার ব্ল্যাঙ্কেট এবং রেসকিউ স্ট্রেচার।",
    },
    standards: ["EN 137", "EN 1146", "EN 1869"],
    specs: [
      { label: "SCBA Cylinder", value: "6.8L Carbon Fiber (300 Bar)" },
      { label: "Duration", value: "45 Mins (SCBA) / 15 Mins (EEBD)" },
      { label: "Blanket Size", value: "1.2m x 1.8m / 1.8m x 1.8m" },
    ],
  },

  // 10. Valves & Fittings
  {
    id: "vf-grooved",
    sku: "TTVL-VF-1001",
    categoryId: "valves-fittings",
    name: { en: "UL/FM Grooved Couplings & Ductile Iron Fittings", bn: "ইউএল/এফএম গ্রুভড কাপলিং ও ফিটিংস" },
    description: {
      en: "Rigid & flexible grooved couplings, mechanical tees, elbows, reducers, and flange adapters for fast sprinkler & hydrant piping.",
      bn: "স্প্রিঙ্কলার ও হাইড্র্যান্ট পাইপিংয়ের জন্য ইউএল/এফএম অনুমোদিত গ্রুভড কাপলিং, মেকানিক্যাল টি, এলবো ও রিডিউসার।",
    },
    standards: ["UL Listed", "FM Approved", "ASTM A536"],
    specs: [
      { label: "Size Range", value: "1\" (25mm) to 12\" (300mm)" },
      { label: "Working Pressure", value: "300 PSI (20.7 Bar)" },
      { label: "Gasket", value: "Grade E EPDM" },
    ],
  },
  {
    id: "vf-osy-butterfly",
    sku: "TTVL-VF-1002",
    categoryId: "valves-fittings",
    featured: true,
    name: { en: "OS&Y Gate Valve & Supervised Butterfly Valve", bn: "ওএসএন্ডওয়াই গেট ভালভ ও সুপারভাইজড বাটারফ্লাই ভালভ" },
    description: {
      en: "UL/FM Outside Screw & Yoke (OS&Y) flanged gate valves and wafer/grooved butterfly valves with built-in supervisory tamper switches.",
      bn: "বিল্ট-ইন ট্যাম্পার সুইচসহ ইউএল/এফএম অনুমোদিত ওএসএন্ডওয়াই গেট ভালভ এবং বাটারফ্লাই ভালভ।",
    },
    standards: ["UL Listed", "FM Approved", "AWWA C509"],
    specs: [
      { label: "Size Range", value: "2\" to 12\"" },
      { label: "Working Pressure", value: "300 PSI" },
      { label: "Coating", value: "Fusion Bonded Epoxy" },
    ],
  },
  {
    id: "vf-check-prv-strainer",
    sku: "TTVL-VF-1003",
    categoryId: "valves-fittings",
    name: { en: "Check Valve (NRV), PRV, Y-Strainer & Air Release Valve", bn: "চেক ভালভ (NRV), পিআরভি, ওয়াই-স্ট্রেইনার ও এয়ার রিলিজ ভালভ" },
    description: {
      en: "Swing/wafer non-return check valves, pressure reducing/relief valves (PRV), flanged Y-strainers, and automatic air release valves.",
      bn: "সুইং/ওয়েফার চেক ভালভ, প্রেসার রিডিউসিং/রিলিফ ভালভ (PRV), ওয়াই-স্ট্রেইনার এবং এয়ার রিলিজ ভালভ।",
    },
    standards: ["UL Listed", "FM Approved", "ANSI B16.1"],
    specs: [
      { label: "Size Range", value: "1.5\" to 12\"" },
      { label: "PRV Range", value: "20 – 175 PSI Adjustable" },
      { label: "Body", value: "Ductile Iron / Bronze" },
    ],
  },
];
