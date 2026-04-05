export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: "tents" | "sleep" | "cook" | "light" | "accessories";
  badge?: string;
  gradient: string;
};

export type HireItem = {
  id: string;
  name: string;
  description: string;
  dailyRate: number;
  gradient: string;
};

export type Trailer = {
  id: string;
  name: string;
  tagline: string;
  sleeps: number;
  dailyRate: number;
  weeklyRate: number;
  highlights: string[];
  gradient: string;
};

export type Package = {
  id: string;
  name: string;
  description: string;
  price: number;
  includes: string[];
  gradient: string;
  popular?: boolean;
};

export const products: Product[] = [
  {
    id: "p-1",
    name: "2-Person Hiking Tent",
    description: "Lightweight dome tent, waterproof flysheet, ideal for Cape trails.",
    price: 2890,
    category: "tents",
    gradient: "from-emerald-900/90 to-stone-800/80",
  },
  {
    id: "p-2",
    name: "Family Cabin Tent (6)",
    description: "Room divider, standing height, mesh windows for summer breezes.",
    price: 6490,
    category: "tents",
    badge: "Bestseller",
    gradient: "from-teal-900/90 to-amber-900/70",
  },
  {
    id: "p-3",
    name: "Down Sleeping Bag -5°C",
    description: "Compressible, ethically sourced down. Stuff sack included.",
    price: 2190,
    category: "sleep",
    gradient: "from-stone-700/90 to-emerald-950/80",
  },
  {
    id: "p-4",
    name: "Self-Inflating Mat — Wide",
    description: "8 cm comfort, R-value 4.5. Pairs with our rental fleet.",
    price: 1590,
    category: "sleep",
    gradient: "from-emerald-950/90 to-stone-600/80",
  },
  {
    id: "p-5",
    name: "Camp Kitchen Kit",
    description: "Pots, utensils, cutting board, spice kit — ready for the braai.",
    price: 890,
    category: "cook",
    gradient: "from-amber-900/85 to-emerald-900/80",
  },
  {
    id: "p-6",
    name: "Dual-Burner Gas Stove",
    description: "Wind guards, piezo ignition. Compatible with standard gas canisters.",
    price: 1290,
    category: "cook",
    gradient: "from-neutral-800/90 to-teal-900/75",
  },
  {
    id: "p-7",
    name: "Rechargeable Lantern + Power Bank",
    description: "Warm and cool white modes. USB-C in/out for phones.",
    price: 650,
    category: "light",
    gradient: "from-yellow-900/70 to-stone-900/85",
  },
  {
    id: "p-8",
    name: "Cooler Box 45L",
    description: "Ice retention tested for Western Cape summers.",
    price: 990,
    category: "accessories",
    gradient: "from-sky-950/80 to-emerald-950/80",
  },
];

export const hireGear: HireItem[] = [
  {
    id: "h-1",
    name: "2-Person Tent Kit",
    description: "Tent, pegs, footprint, repair kit.",
    dailyRate: 180,
    gradient: "from-emerald-900/90 to-stone-800/80",
  },
  {
    id: "h-2",
    name: "Sleep System (2)",
    description: "Two sleeping bags + two mats.",
    dailyRate: 120,
    gradient: "from-stone-700/90 to-emerald-950/80",
  },
  {
    id: "h-3",
    name: "Cook Set Deluxe",
    description: "Stove, gas, pots, kettle, utensils.",
    dailyRate: 95,
    gradient: "from-amber-900/85 to-emerald-900/80",
  },
  {
    id: "h-4",
    name: "Lighting Pack",
    description: "Lantern, headlamps (2), spare batteries.",
    dailyRate: 45,
    gradient: "from-yellow-900/70 to-stone-900/85",
  },
  {
    id: "h-5",
    name: "Chair + Table Bundle",
    description: "Two camp chairs, folding table.",
    dailyRate: 70,
    gradient: "from-teal-900/85 to-neutral-800/80",
  },
  {
    id: "h-6",
    name: "Full Weekend Kit",
    description: "Tent (4p), sleep, cook, lighting — one bundled price per day.",
    dailyRate: 320,
    gradient: "from-emerald-950/90 to-amber-950/75",
  },
];

export const trailers: Trailer[] = [
  {
    id: "t-1",
    name: "Karoo Compact",
    tagline: "Couples & solo explorers",
    sleeps: 2,
    dailyRate: 890,
    weeklyRate: 5200,
    highlights: [
      "Queen bed with linen",
      "12V fridge + solar",
      "Outdoor kitchen & awning",
    ],
    gradient: "from-emerald-950/95 to-stone-700/70",
  },
  {
    id: "t-2",
    name: "Atlantic Family",
    tagline: "Coastal holidays made easy",
    sleeps: 4,
    dailyRate: 1290,
    weeklyRate: 7800,
    highlights: [
      "Bunk + convertible dinette",
      "Hot water geyser",
      "Bike rack + storage box",
    ],
    gradient: "from-teal-950/90 to-amber-900/65",
  },
];

// Fix Trailer type - I added badge in second item incorrectly. Remove badge from trailer object.

export const packages: Package[] = [
  {
    id: "pkg-1",
    name: "Weekend Escape",
    description: "Fri–Sun gear for two: tent, sleep, cook basics.",
    price: 890,
    includes: ["Pickup Friday PM", "Return Monday AM", "Damage waiver option"],
    gradient: "from-emerald-900/85 to-stone-600/75",
  },
  {
    id: "pkg-2",
    name: "Family Coastal Week",
    description: "6-person tent bundle + chairs + cooler + kitchen.",
    price: 2450,
    includes: ["7-day hire window", "Setup tips & checklist", "Emergency swap"],
    gradient: "from-teal-900/80 to-amber-800/70",
    popular: true,
  },
  {
    id: "pkg-3",
    name: "Trailer + Gear Combo",
    description: "Karoo Compact plus full kitchen & sleep add-ons.",
    price: 1180,
    includes: ["Per night (min 3)", "Gear matched to trailer", "Handover walkthrough"],
    gradient: "from-stone-800/90 to-emerald-950/80",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/hire-gear", label: "Hire Gear" },
  { href: "/trailer-rentals", label: "Trailer Rentals" },
  { href: "/packages", label: "Packages" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function formatZAR(centsOrRand: number, inCents = false) {
  const amount = inCents ? centsOrRand / 100 : centsOrRand;
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(amount);
}
