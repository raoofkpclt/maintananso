import construction from "../assets/work/construction.jpg";
import cleaning from "../assets/work/cleaning.jpg";
import electrical from "../assets/work/electrical.jpg";
import plumbing from "../assets/work/plumbing.jpg";
import painting from "../assets/work/painting.jpg";
import decor from "../assets/work/decor.jpg";
import curtains from "../assets/work/curtains.jpg";
import wallpaper from "../assets/work/wallpaper.jpg";
import wood from "../assets/work/wood.jpg";

export const NUM = "916238735918"; 
export const PHONE_DISPLAY = "+91 6238735918";
export const PHONE_LINK = "tel:+916238735918";
export const EMAIL = "hello@maintanso.in";

export type Service = {
  id: string;
  title: string;
  desc: string;
  points: string[];
  image: string;
  position: string;
};

export const SERVICES: Service[] = [
  {
    id: "construction",
    title: "Construction",
    desc: "New builds, extensions and structural renovation, managed from plan to handover.",
    points: ["House and villa construction", "Extensions and renovation", "Compound walls and flooring", "Waterproofing and tiling"],
    image: construction,
    position: "50% 20%",
  },
  {
    id: "cleaning",
    title: "Cleaning",
    desc: "Deep and regular cleaning for homes, offices and post-construction sites.",
    points: ["Deep home cleaning", "Kitchen and bathroom cleaning", "Post-construction cleanup", "Tank and sofa cleaning"],
    image: cleaning,
    position: "50% 25%",
  },
  {
    id: "electrical",
    title: "Electrical work",
    desc: "Safe, licensed electrical work for new wiring and everyday faults.",
    points: ["Wiring and rewiring", "Switchboards and lighting", "Fans, geysers and appliances", "Earthing and safety checks"],
    image: electrical,
    position: "50% 65%",
  },
  {
    id: "plumbing",
    title: "Plumbing",
    desc: "Fast fixes and clean installations for every water line in your property.",
    points: ["Leak detection and repair", "Bathroom fittings and sanitary ware", "Pipe and drain unblocking", "Water tank and motor setup"],
    image: plumbing,
    position: "50% 45%",
  },
  {
    id: "painting",
    title: "Painting",
    desc: "Neat interior and exterior finishes with proper surface preparation.",
    points: ["Interior and exterior painting", "Putty, primer and texture finishes", "Waterproof exterior coats", "Touch-ups and repainting"],
    image: painting,
    position: "50% 50%",
  },
  {
    id: "decor",
    title: "Decor and interiors",
    desc: "Thoughtful interior styling that suits your space and budget.",
    points: ["Living room and bedroom decor", "False ceilings and lighting", "Modular kitchen and wardrobes", "Complete interior packages"],
    image: decor,
    position: "50% 55%",
  },
  {
    id: "curtains",
    title: "Curtains",
    desc: "Made-to-measure curtains and blinds fitted neatly in your home.",
    points: ["Custom curtains and sheers", "Roller and Roman blinds", "Rods, tracks and fitting", "Free measurement visit"],
    image: curtains,
    position: "50% 40%",
  },
  {
    id: "wallpaper",
    title: "Wallpaper",
    desc: "Premium wallpapers and wall panels installed with a seamless finish.",
    points: ["Designer and 3D wallpapers", "Feature walls", "Wall panelling", "Removal and surface prep"],
    image: wallpaper,
    position: "50% 45%",
  },
  {
    id: "wood",
    title: "Woodwork",
    desc: "Skilled carpentry from repairs to custom furniture built to last.",
    points: ["Doors, windows and frames", "Wardrobes and cabinets", "Custom furniture", "Polishing and repairs"],
    image: wood,
    position: "50% 40%",
  },
];

export const CHIPS = [
  ["construction", "Construction"],
  ["cleaning", "Cleaning"],
  ["electrical", "Electrical"],
  ["plumbing", "Plumbing"],
  ["painting", "Painting"],
  ["decor", "Decor"],
  ["curtains", "Curtains"],
  ["wallpaper", "Wallpaper"],
  ["wood", "Woodwork"],
] as const;

export const NAV = [
  ["#services", "Services"],
  ["#work", "Our work"],
  ["#reels", "Videos"],
  ["#process", "How it works"],
  ["#areas", "Areas"],
  ["#contact", "Contact"],
] as const;

export const STATS = [
  ["2,400+", "jobs completed"],
  ["9", "trades under one roof"],
  ["4.9/5", "average rating"],
  ["90 days", "work warranty"],
] as const;

export const STEPS = [
  ["Tell us what you need", "Call, WhatsApp or fill the form. We reply within 30 minutes."],
  ["Site visit and fixed quote", "We measure, advise and quote in writing before work begins."],
  ["Skilled team at work", "Trained technicians arrive on time with the right materials."],
  ["Handover and warranty", "You inspect the finish, we clean up and back it for 90 days."],
] as const;

export const WHY = [
  ["One team, every trade", "No juggling contractors. We coordinate civil, electrical, plumbing and interiors together."],
  ["Fixed, written quotes", "The price you approve is the price you pay."],
  ["Quality in every detail", "Supervised work, clean sites and photo sign-off at handover."],
] as const;

export const AREAS = [
  "Kozhikode", "Medical College", "Mavoor", "Ramanattukara", "Kunnamangalam", "Kuttikkattur",
  "Karanthoor", "Thamarassery", "Koduvally", "Nanminda", "Balussery", "Ponoor",
  "Ulliyery", "Koyilandi", "Nadapuram",
]

export const FORM_SERVICES = [
  "Construction", "Cleaning", "Electrical work", "Plumbing", "Painting",
  "Decor and interiors", "Curtains", "Wallpaper", "Woodwork", "Multiple services",
];