export interface ProductItem {
  name: string;
  category: string;
  group: "Interior" | "Modular" | "Exterior" | "Lighting";
  image: string;
  description: string;
  specification: string;
}

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

import modularKitchenImg from "../assets/modular-kitchen.png";

// Product images (Unsplash License — free for commercial use, downloaded locally)
import pvcPanelsImg from "../assets/products/pvc-panels.png";
import wpcPanelsImg from "../assets/products/wpc-panels.png";
import flutedPanelsImg from "../assets/products/fluted-panels.jpg";
import charcoalPanelsImg from "../assets/products/charcoal-panels.jpg";
import soffitPanelsImg from "../assets/products/soffit-panels.png";
import uvSheetsImg from "../assets/products/uv-sheets.png";
import uvRollsImg from "../assets/products/uv-rolls.png";
import threeDPanelsImg from "../assets/products/3d-panels.jpg";
import mosaicTilesImg from "../assets/products/mosaic-tiles.jpg";
import wallpaperImg from "../assets/products/wallpaper.png";
import puStoneImg from "../assets/products/pu-stone.png";
import verticalGardensImg from "../assets/products/vertical-gardens.png";
import woodenFlooringImg from "../assets/products/wooden-flooring.jpg";
import plyBoardImg from "../assets/products/ply-board.png";
import hdmrImg from "../assets/products/hdmr.jpg";
import laminatesImg from "../assets/products/laminates.jpg";
import acrylicImg from "../assets/products/acrylic.jpg";
import glassWorkImg from "../assets/products/glass-work.jpg";
import aluminiumSolutionsImg from "../assets/products/aluminium-solutions.jpg";
import acpCladdingImg from "../assets/products/acp-cladding.jpg";
import hplElevationImg from "../assets/products/hpl-elevation.jpg";
import fancyLightsImg from "../assets/products/fancy-lights.jpg";
import chandeliersImg from "../assets/products/chandeliers.jpg";
import ledPanelsImg from "../assets/products/led-panels.png";
import profileLightsImg from "../assets/products/profile-lights.png";
import cobLightsImg from "../assets/products/cob-lights.jpg";

// Service carousel images
import interior1 from "../assets/services/interior-1.png";
import interior2 from "../assets/services/interior-2.png";
import interior3 from "../assets/services/interior-3.png";
import modular1 from "../assets/services/modular-1.png";
import modular2 from "../assets/services/modular-2.png";
import modular3 from "../assets/services/modular-3.png";
import exterior1 from "../assets/services/exterior-1.png";
import exterior2 from "../assets/services/exterior-2.png";
import exterior3 from "../assets/services/exterior-3.png";
import lighting1 from "../assets/services/lighting-1.png";
import lighting2 from "../assets/services/lighting-2.png";
import lighting3 from "../assets/services/lighting-3.png";

export const companyInfo = {
  name: "Parth Home Decor",
  phone: "+91 7017237170",
  whatsapp: "+91 7017237170",
  whatsappLink: "https://wa.me/917017237170",
  email: "parthhomedecoretawah@gmail.com",
  address: "Near Bharthana Chauraha, NH-19 Service Road, Near Sai Cold Store, Etawah, UP 206001",
  instagramUrl: "https://www.instagram.com/parth__home_decor_etwah?igsh=cWZtNXFhamo1eno5",
  facebookUrl: "https://www.facebook.com/Parthtradershomedecor",
  mapEmbedUrl: "https://maps.google.com/maps?q=Parth+Home+Decor+%26+Interior+Showroom+Etawah&z=17&ie=UTF8&iwloc=&output=embed",
};

export const businessHours = [
  { day: "Mon–Sun", time: "8:00 AM – 10:00 PM" },
];

export const products: ProductItem[] = [
  // Interior
  {
    name: "PVC Panels",
    category: "Interior",
    group: "Interior",
    image: pvcPanelsImg,
    description:
      '10" & 12" × 10 ft panels, 5–10 mm thick. Standard, Super Heavy, Hotstamp Golden Line, Matte and Wooden finishes.',
    specification: '10" / 12" × 10 ft • 5–10 mm',
  },
  {
    name: "WPC Panels",
    category: "Interior",
    group: "Interior",
    image: wpcPanelsImg,
    description:
      '6" & 6.5" × 9.5 ft profiles in 17 mm, 23 mm and 24 mm. Pencil Louvers, Dual-Tone, Walnut and Teak textures.',
    specification: '6" / 6.5" × 9.5 ft • 17 / 23 / 24 mm',
  },
  {
    name: "Fluted Panels",
    category: "Interior",
    group: "Interior",
    image: flutedPanelsImg,
    description:
      '10" & 12" × 10 ft panels, 10–16 mm thick. 5-Line, 7-Line, Golden Line, Black Line, Matte and Wood textures.',
    specification: '10" / 12" × 10 ft • 10–16 mm',
  },
  {
    name: "Charcoal Panels",
    category: "Interior",
    group: "Interior",
    image: charcoalPanelsImg,
    description:
      '5" & 5.5" × 8 ft / 9.5 ft profiles and 8×2 ft / 8×4 ft sheets, 10–12 mm thick. Solid Charcoal, Matte, Metallic and Wood Ribs.',
    specification: '5" / 5.5" • 8 / 9.5 ft • 10–12 mm',
  },
  {
    name: "Soffit Panels",
    category: "Interior",
    group: "Interior",
    image: soffitPanelsImg,
    description:
      '10" & 12" × 10 ft panels, 5–8 mm thick, for fluted balcony and ceiling cladding.',
    specification: '10" / 12" × 10 ft • 5–8 mm',
  },
  {
    name: "UV Sheets",
    category: "Interior",
    group: "Interior",
    image: uvSheetsImg,
    description:
      "4 × 8 ft (32 sq.ft) rigid High-Gloss Polygranite sheets, 3–4 mm thick.",
    specification: "4 × 8 ft • 32 sq.ft • 3–4 mm",
  },
  {
    name: "UV Rolls",
    category: "Interior",
    group: "Interior",
    image: uvRollsImg,
    description:
      "4 × 10 ft (40 sq.ft), 1.8–3 mm self-adhesive waterproof UV marble rolls. All-India dispatch.",
    specification: "4 × 10 ft • 40 sq.ft • All-India dispatch",
  },
  {
    name: "3D Panels",
    category: "Interior",
    group: "Interior",
    image: threeDPanelsImg,
    description: "Sculpted dimensional panels with cinematic light play.",
    specification: "Sculpted 3D profile • Dimensional surface",
  },
  {
    name: "Mosaic Tiles",
    category: "Interior",
    group: "Interior",
    image: mosaicTilesImg,
    description:
      '12" × 12" (300 × 300 mm) self-adhesive Gold, Silver and Rose-Gold acrylic mirror tiles, plus glass mosaic.',
    specification: '12" × 12" • 300 × 300 mm',
  },
  {
    name: "Wallpaper",
    category: "Interior",
    group: "Interior",
    image: wallpaperImg,
    description:
      '21" × 10 m (~57 sq.ft per roll) Non-Woven and washable Vinyl wallpapers, plus custom 3D murals. All-India dispatch.',
    specification: '21" × 10 m • ~57 sq.ft / roll',
  },
  {
    name: "PU Stone",
    category: "Interior",
    group: "Interior",
    image: puStoneImg,
    description:
      "2 × 4 ft (8 sq.ft) panels in 20–50 mm 3D Rock / Moon Stone or 5 mm flexible PU Stone.",
    specification: "2 × 4 ft • 8 sq.ft • 3D / Flexible",
  },
  {
    name: "Vertical Gardens",
    category: "Interior",
    group: "Interior",
    image: verticalGardensImg,
    description: "Living and faux greenery installations.",
    specification: "Living & faux greenery • Wall installation",
  },
  {
    name: "Wooden Flooring",
    category: "Interior",
    group: "Interior",
    image: woodenFlooringImg,
    description: "Engineered and laminate wooden floors.",
    specification: "Engineered & laminate • Wood-look flooring",
  },

  // Modular
  {
    name: "Ply Board",
    category: "Modular",
    group: "Modular",
    image: plyBoardImg,
    description: "Premium plywood for furniture and joinery.",
    specification: "Plywood • Furniture & joinery applications",
  },
  {
    name: "HDHMR",
    category: "Modular",
    group: "Modular",
    image: hdmrImg,
    description:
      "16.75 mm / 18 mm HDHMR & BWP with Acrylic, Matte Laminate, Fluted Glass and Soft-Close Hardware options for kitchens and wardrobes.",
    specification: "16.75 / 18 mm • HDHMR & BWP",
  },
  {
    name: "Laminates",
    category: "Modular",
    group: "Modular",
    image: laminatesImg,
    description: "Matte laminate and textured finishes for modular kitchens, wardrobes and furniture.",
    specification: "Matte laminate • Textured finishes",
  },
  {
    name: "Acrylic",
    category: "Modular",
    group: "Modular",
    image: acrylicImg,
    description: "Acrylic shutter finishes for modular kitchens and wardrobes, with coordinated hardware options.",
    specification: "Acrylic • Kitchen & wardrobe shutters",
  },
  {
    name: "Glass Work",
    category: "Modular",
    group: "Modular",
    image: glassWorkImg,
    description: "Fluted glass options for modular kitchen and wardrobe shutters, as well as interior partitions.",
    specification: "Fluted glass • Shutters & partitions",
  },
  {
    name: "Aluminium Solutions",
    category: "Modular",
    group: "Modular",
    image: aluminiumSolutionsImg,
    description: "Aluminium kitchen and wardrobe systems with practical storage and soft-close hardware options.",
    specification: "Aluminium • Kitchen & wardrobe systems",
  },

  // Exterior
  {
    name: "ACP Cladding",
    category: "Exterior",
    group: "Exterior",
    image: acpCladdingImg,
    description: "Aluminium composite cladding for facades.",
    specification: "Aluminium composite • Facade cladding",
  },
  {
    name: "HPL Front Elevation",
    category: "Exterior",
    group: "Exterior",
    image: hplElevationImg,
    description: "High-pressure laminate elevation systems.",
    specification: "High-pressure laminate • Elevation systems",
  },

  // Lighting
  {
    name: "Fancy Lights",
    category: "Lighting",
    group: "Lighting",
    image: fancyLightsImg,
    description:
      "Fancy lights, Jhoomars, French Molding and Golden T/U/L Patti. All-India dispatch.",
    specification: "Decorative lighting & trims • All-India dispatch",
  },
  {
    name: "Chandeliers",
    category: "Lighting",
    group: "Lighting",
    image: chandeliersImg,
    description: "Chandeliers and Jhoomars for decorative interior lighting. All-India dispatch.",
    specification: "Chandeliers & Jhoomars • All-India dispatch",
  },
  {
    name: "LED Panels",
    category: "Lighting",
    group: "Lighting",
    image: ledPanelsImg,
    description: "Slim LED panel lights in warm, neutral and cool tones. All-India dispatch.",
    specification: "Warm / Neutral / Cool • All-India dispatch",
  },
  {
    name: "Profile Lights",
    category: "Lighting",
    group: "Lighting",
    image: profileLightsImg,
    description:
      "Warm 3000K, neutral and cool LED profiles, plus French Molding and Golden T/U/L Patti. All-India dispatch.",
    specification: "Warm 3000K / Neutral / Cool • All-India dispatch",
  },
  {
    name: "COB Lights",
    category: "Lighting",
    group: "Lighting",
    image: cobLightsImg,
    description: "Focused COB spotlights for layered interiors. All-India dispatch.",
    specification: "COB spotlights • All-India dispatch",
  },
];

export const categoryGroups = ["All", "Interior", "Modular", "Exterior", "Lighting"] as const;
export type CategoryGroup = (typeof categoryGroups)[number];

export const services = [
  {
    eyebrow: "Interior Solutions",
    title: "Residential & commercial interiors that endure.",
    desc: "From private residences to flagship retail, our team delivers complete interior work — wall, ceiling, decorative finishes — coordinated to a single design language.",
    items: [
      "Residential Interior Work",
      "Commercial Interior Work",
      "Wall & Ceiling Solutions",
      "Decorative Finishes",
    ],
    images: [interior1, interior2, interior3],
  },
  {
    eyebrow: "Modular Kitchen Solutions",
    title: "Modular kitchens, storage and bespoke joinery.",
    desc: "Engineered for daily life and built to last. Premium core materials, German hardware and a precision-fit installation process.",
    items: ["Modular Kitchens", "Wardrobes & Storage Solutions", "Custom Interior Fabrication", "Kitchen Accessories & Hardware"],
    images: [modular1, modular2, modular3],
  },
  {
    eyebrow: "Exterior Solutions",
    title: "Facades that compose the first impression.",
    desc: "ACP elevations, HPL facades and decorative installations — engineered for weather, designed for character.",
    items: ["ACP Elevation Work", "HPL Facades", "Exterior Decorative Installations"],
    images: [exterior1, exterior2, exterior3],
  },
  {
    eyebrow: "Lighting Solutions",
    title: "Light as architecture.",
    desc: "From consultation to commissioning — we plan lighting layers that sculpt your space across day and evening modes.",
    items: [
      "Lighting Design Consultation",
      "Decorative Lighting Installation",
      "Architectural Lighting",
    ],
    images: [lighting1, lighting2, lighting3],
  },
];

export const contactServices = [
  "Interior Materials",
  "Modular Kitchen",
  "Exterior Elevation",
  "Designer Lighting",
  "Consultation",
  "Other",
];

export const aboutValues = [
  { iconName: "Gem", title: "Quality", desc: "Only materials we'd specify in our own homes." },
  {
    iconName: "Sparkles",
    title: "Innovation",
    desc: "First to bring emerging finishes to the market.",
  },
  {
    iconName: "ShieldCheck",
    title: "Reliability",
    desc: "On-time delivery, transparent pricing, flawless install.",
  },
  {
    iconName: "HeartHandshake",
    title: "Customer Commitment",
    desc: "Long-term relationships over one-off transactions.",
  },
];

export const aboutStats = [
  { value: 500, suffix: "+", label: "Products Offered" },
  { value: 1200, suffix: "+", label: "Happy Clients" },
  { value: 850, suffix: "+", label: "Projects Completed" },
  { value: 2024, suffix: "", label: "Trusted Since" },
];

export const homeFeatures = [
  {
    iconName: "Award",
    title: "Premium Quality Materials",
    desc: "Sourced from leading mills and global brands, every product meets a luxury standard.",
  },
  {
    iconName: "Sparkles",
    title: "Expert Consultation",
    desc: "Our designers translate your vision into a curated, cohesive specification.",
  },
  {
    iconName: "Lightbulb",
    title: "Latest Design Trends",
    desc: "From fluted oak to architectural lighting — we move with the global aesthetic.",
  },
  {
    iconName: "Layers",
    title: "End-to-End Solutions",
    desc: "Materials, modular, exterior elevation and lighting under one roof.",
  },
  {
    iconName: "Wrench",
    title: "Reliable Installation",
    desc: "Skilled craftsmen and project managers ensure a flawless finish.",
  },
];

export const homeCategories = [
  {
    title: "Interior Materials",
    count: "13 Collections",
    img: img("photo-1618221195710-dd6b41faaea6"),
  },
  {
    title: "Modular Kitchens",
    count: "Custom Built",
    img: img("photo-1556909114-f6e7ad7d3136"),
  },
  {
    title: "Exterior Elevation",
    count: "ACP · HPL",
    img: img("photo-1487958449943-2429e8be8625"),
  },
  {
    title: "Designer Lighting",
    count: "Architectural",
    img: img("photo-1513506003901-1e6a229e2d15"),
  },
];

export const homeGallery = [
  img("photo-1600585154340-be6161a56a0c"),
  img("photo-1616486338812-3dadae4b4ace"),
  img("photo-1505691938895-1758d7feb511"),
  img("photo-1618221195710-dd6b41faaea6"),
  img("photo-1600210492486-724fe5c67fb0"),
  img("photo-1560448204-e02f11c3d0e2"),
  img("photo-1600585154526-990dced4db0d"),
  img("photo-1600607687939-ce8a6c25118c"),
];

export const homeTestimonials = [
  {
    quote:
      "Parth Home Decor elevated our villa with materials we couldn't find anywhere else. The detailing is impeccable.",
    name: "Ananya Mehta",
    role: "Homeowner, Pune",
  },
  {
    quote:
      "From the fluted panels to the chandelier selection, the entire process felt effortless and refined.",
    name: "Rohan Kapoor",
    role: "Architect",
  },
  {
    quote:
      "Our hotel lobby received endless compliments. Quality, craft, and consultancy of the highest order.",
    name: "Vikram Shah",
    role: "Hospitality Developer",
  },
];
