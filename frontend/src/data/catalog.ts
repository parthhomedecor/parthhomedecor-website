/*
 * OWNER IMAGE GUIDE
 * Replace any `image` value with "/showroom/photo-1.jpg" after placing the file
 * in frontend/public/showroom/. Public URLs work in development and production.
 * See frontend/public/showroom/README.txt for simple instructions.
 */

import pvcPanels from "../assets/products/pvc-panels.png";
import wpcPanels from "../assets/products/wpc-panels.png";
import flutedPanels from "../assets/products/fluted-panels.jpg";
import charcoalPanels from "../assets/products/charcoal-panels.jpg";
import uvSheets from "../assets/products/uv-sheets.png";
import uvRolls from "../assets/products/uv-rolls.png";
import puStone from "../assets/products/pu-stone.png";
import wallpaper from "../assets/products/wallpaper.png";
import soffitPanels from "../assets/products/soffit-panels.png";
import fancyLights from "../assets/products/fancy-lights.jpg";
import cobLights from "../assets/products/cob-lights.jpg";
import profileLights from "../assets/products/profile-lights.png";
import chandeliers from "../assets/products/chandeliers.jpg";
import interior1 from "../assets/services/interior-1.png";
import interior2 from "../assets/services/interior-2.png";
import interior3 from "../assets/services/interior-3.png";
import lighting1 from "../assets/services/lighting-1.png";
import lighting2 from "../assets/services/lighting-2.png";
import lighting3 from "../assets/services/lighting-3.png";

export const rooms = [
  "TV Unit Wall",
  "Living Room",
  "Bedroom",
  "Pooja Room",
  "Office & Commercial",
  "False Ceiling",
  "Selective Lighting",
] as const;

export const materials = [
  "PVC Panels",
  "SH PVC & Hotstamp Golden",
  "WPC Louvers 17mm/23mm",
  "Fluted Panels",
  "UV Marble Sheets",
  "UV Rolls",
  "PS Charcoal Panels",
  "PU Stone",
  "Wallpapers",
  "French Molding & Gold Trims",
  "PVC Channel False Ceiling",
  "Border Drop False Ceiling",
  "Gypsum False Ceiling",
  "Grid False Ceiling",
  "COB Lights",
  "LED Profile",
  "Fancy Wall Lights",
  "Jhoomar",
] as const;

export const styles = [
  "Modern Luxury",
  "Minimalist",
  "Classic Royal",
  "Budget Makeover",
] as const;

export type Room = (typeof rooms)[number];
export type Material = (typeof materials)[number];
export type DesignStyle = (typeof styles)[number];
export type ReferenceCategory = "TV Units" | "Walls" | "False Ceilings" | "Selective Lights";

export interface CatalogEntry {
  id: string;
  title: string;
  room: Room;
  materials: Material[];
  style: DesignStyle;
  highlight: string;
  image: string;
  alt: string;
  category: ReferenceCategory;
  areaLayout: string;
  approxWallSize: string;
  colourTheme: string;
  readMore: string;
}

export interface ProductItem {
  title: string;
  description: string;
  image: string;
  price: string;
  pdfLabel: string;
}

export const catalogWhatsAppLink = (productName: string) =>
  `https://wa.me/917017237170?text=${encodeURIComponent(
    `Hi Parth Home Decor, please send me the latest catalog and wholesale rates for ${productName}.`,
  )}`;

export const products: ProductItem[] = [
  { title: "PVC Wall Panels", description: "Waterproof, termite-proof, fast-fit wall and ceiling panels.", image: pvcPanels, price: "Custom quote", pdfLabel: "PVC Panels" },
  { title: "SH PVC & Hotstamp Golden", description: "Glossy PVC panels with premium hotstamp golden detailing.", image: "/images/products/super-heavy-golden-pvc.svg", price: "Custom quote", pdfLabel: "SH PVC" },
  { title: "WPC Louvers 17mm / 23mm", description: "Deep-ribbed wooden-look louvers for TV units and feature walls.", image: wpcPanels, price: "Starting ₹110/sq.ft*", pdfLabel: "WPC Louvers" },
  { title: "Fluted Panels", description: "Clean vertical rhythm for modern walls and cabinetry backs.", image: flutedPanels, price: "Custom quote", pdfLabel: "Fluted Panels" },
  { title: "UV Marble Sheets", description: "High-gloss seamless marble look for large wall surfaces.", image: uvSheets, price: "Starting ₹95/sq.ft*", pdfLabel: "UV Sheets" },
  { title: "UV Rolls", description: "Flexible UV marble finish for curves and continuous application.", image: uvRolls, price: "Custom quote", pdfLabel: "UV Rolls" },
  { title: "PS Charcoal Panels", description: "Rich charcoal surfaces for dramatic, low-maintenance walls.", image: charcoalPanels, price: "Custom quote", pdfLabel: "Charcoal Panels" },
  { title: "PU Stone", description: "Lightweight stone texture with a handcrafted architectural feel.", image: puStone, price: "Custom quote", pdfLabel: "PU Stone" },
  { title: "Wallpapers", description: "Patterned, textured and subtle wallpapers for a complete room mood.", image: wallpaper, price: "Custom quote", pdfLabel: "Wallpapers" },
  { title: "French Molding & Gold Trims", description: "Classic framing and champagne-gold accents for refined walls.", image: "/images/products/french-molding-gold-trims.svg", price: "Custom quote", pdfLabel: "Molding & Trims" },
  { title: "False Ceilings", description: "PVC channel, border drop, gypsum and grid ceiling solutions.", image: interior3, price: "Custom quote", pdfLabel: "False Ceilings" },
  { title: "COB Lights", description: "Focused downlights for clean, layered wall and ceiling illumination.", image: cobLights, price: "Custom quote", pdfLabel: "COB Lights" },
  { title: "LED Profile", description: "Slim architectural profiles for coves, shelves and feature lines.", image: profileLights, price: "Custom quote", pdfLabel: "LED Profile" },
  { title: "Fancy Wall Lights", description: "Decorative wall lights that add colour, rhythm and focal points.", image: fancyLights, price: "Custom quote", pdfLabel: "Wall Lights" },
  { title: "Jhoomar", description: "Statement chandeliers for dining, living and entrance spaces.", image: chandeliers, price: "Custom quote", pdfLabel: "Jhoomar" },
];

export const catalog: CatalogEntry[] = [
  {
    id: "tv-pvc",
    title: "Crisp PVC TV Feature Wall",
    room: "TV Unit Wall",
    materials: ["PVC Panels", "COB Lights"],
    style: "Budget Makeover",
    highlight: "A clean, waterproof TV wall designed for fast installation and easy upkeep.",
    image: interior1,
    alt: "PVC TV feature wall",
    category: "TV Units",
    areaLayout: "TV unit wall with floating console",
    approxWallSize: "10 ft × 8 ft",
    colourTheme: "Warm ivory and slate",
    readMore: "A practical TV wall composition using fast-fit PVC panels, concealed wiring and focused COB lighting.",
  },
  {
    id: "tv-wpc",
    title: "Ribbed WPC TV Wall",
    room: "TV Unit Wall",
    materials: ["WPC Louvers 17mm/23mm", "LED Profile"],
    style: "Modern Luxury",
    highlight: "Vertical louvers and linear lighting add depth without heavy construction.",
    image: interior2,
    alt: "WPC louvers TV wall",
    category: "TV Units",
    areaLayout: "TV wall with louvered centre panel",
    approxWallSize: "12 ft × 8 ft",
    colourTheme: "Walnut and warm white",
    readMore: "The ribbed WPC centre panel is paired with slim LED profile lighting for a contemporary, customisable finish.",
  },
  {
    id: "tv-uv",
    title: "High-Gloss UV Marble TV Wall",
    room: "TV Unit Wall",
    materials: ["UV Marble Sheets", "Fancy Wall Lights"],
    style: "Classic Royal",
    highlight: "A seamless marble-inspired surface for a polished, high-impact lounge.",
    image: interior3,
    alt: "UV marble TV wall",
    category: "TV Units",
    areaLayout: "Full-width media wall",
    approxWallSize: "11 ft × 8 ft",
    colourTheme: "Ivory marble and champagne",
    readMore: "UV marble sheets create a seamless, high-gloss statement with decorative wall lights for a warm evening mood.",
  },
  {
    id: "wall-fluted",
    title: "Architectural Fluted Wall",
    room: "Living Room",
    materials: ["Fluted Panels", "French Molding & Gold Trims"],
    style: "Modern Luxury",
    highlight: "A rhythmic fluted wall with subtle gold trims for an editorial living room.",
    image: interior1,
    alt: "Fluted living room wall",
    category: "Walls",
    areaLayout: "Single accent wall",
    approxWallSize: "10 ft × 9 ft",
    colourTheme: "Ivory, walnut and gold",
    readMore: "The wall combines vertical fluted panels with clean molding and restrained gold accents for a customisable finish.",
  },
  {
    id: "wall-charcoal",
    title: "Charcoal Statement Wall",
    room: "Living Room",
    materials: ["PS Charcoal Panels", "LED Profile"],
    style: "Minimalist",
    highlight: "Dark charcoal panels bring quiet drama and easy maintenance.",
    image: interior2,
    alt: "Charcoal statement wall",
    category: "Walls",
    areaLayout: "Feature wall with display niche",
    approxWallSize: "10 ft × 9 ft",
    colourTheme: "Charcoal and soft beige",
    readMore: "PS charcoal panels are paired with concealed LED profile lighting to create depth without visual clutter.",
  },
  {
    id: "wall-pu",
    title: "PU Stone Texture Wall",
    room: "Pooja Room",
    materials: ["PU Stone", "French Molding & Gold Trims"],
    style: "Classic Royal",
    highlight: "Lightweight stone texture brings a handcrafted, durable focal point.",
    image: interior3,
    alt: "PU stone wall",
    category: "Walls",
    areaLayout: "Pooja niche and surrounding wall",
    approxWallSize: "8 ft × 9 ft",
    colourTheme: "Sandstone and antique gold",
    readMore: "A lightweight PU stone treatment gives the wall natural character while keeping installation fast and practical.",
  },
  {
    id: "ceiling-pvc",
    title: "PVC Channel False Ceiling",
    room: "False Ceiling",
    materials: ["PVC Channel False Ceiling", "COB Lights"],
    style: "Budget Makeover",
    highlight: "A waterproof, termite-proof ceiling with clean lighting pockets.",
    image: soffitPanels,
    alt: "PVC channel false ceiling",
    category: "False Ceilings",
    areaLayout: "Living room ceiling",
    approxWallSize: "12 ft × 12 ft",
    colourTheme: "White and warm light",
    readMore: "PVC channel ceiling profiles provide a fast, durable and easy-to-maintain ceiling solution.",
  },
  {
    id: "ceiling-border",
    title: "Border Drop Ceiling",
    room: "False Ceiling",
    materials: ["Border Drop False Ceiling", "LED Profile"],
    style: "Modern Luxury",
    highlight: "A crisp border drop ceiling with continuous LED profile lines.",
    image: lighting1,
    alt: "Border drop false ceiling",
    category: "False Ceilings",
    areaLayout: "Bedroom or living room ceiling",
    approxWallSize: "11 ft × 11 ft",
    colourTheme: "Ivory and warm gold",
    readMore: "The border drop profile frames the room while hidden LED profile lighting creates a soft architectural glow.",
  },
  {
    id: "ceiling-gyp",
    title: "Gypsum & Grid Ceiling",
    room: "False Ceiling",
    materials: ["Gypsum False Ceiling", "Grid False Ceiling", "COB Lights"],
    style: "Minimalist",
    highlight: "Flexible gypsum and grid combinations for practical, seamless ceilings.",
    image: lighting2,
    alt: "Gypsum grid false ceiling",
    category: "False Ceilings",
    areaLayout: "Full room ceiling",
    approxWallSize: "12 ft × 14 ft",
    colourTheme: "Warm white",
    readMore: "Gypsum and grid sections can be combined for a clean ceiling plan with efficient access and lighting.",
  },
  {
    id: "light-cob",
    title: "COB Lighting Composition",
    room: "Selective Lighting",
    materials: ["COB Lights", "LED Profile"],
    style: "Minimalist",
    highlight: "Focused COB lights and slim profile lines for precise room illumination.",
    image: lighting1,
    alt: "COB lighting composition",
    category: "Selective Lights",
    areaLayout: "Living room lighting plan",
    approxWallSize: "Multiple zones",
    colourTheme: "Warm 3000K",
    readMore: "A layered plan combines focused COB lights with slim LED profile lines for both ambience and task lighting.",
  },
  {
    id: "light-fancy",
    title: "Fancy Wall Light Accent",
    room: "Selective Lighting",
    materials: ["Fancy Wall Lights", "French Molding & Gold Trims"],
    style: "Classic Royal",
    highlight: "Decorative wall lights and gold trims create an elegant evening atmosphere.",
    image: lighting2,
    alt: "Fancy wall lights",
    category: "Selective Lights",
    areaLayout: "Wall light pair and feature panel",
    approxWallSize: "Two accent zones",
    colourTheme: "Champagne and ivory",
    readMore: "Decorative wall lights are placed around a subtle panel composition for a graceful, customisable look.",
  },
  {
    id: "light-jhoomar",
    title: "Jhoomar Statement Lighting",
    room: "Selective Lighting",
    materials: ["Jhoomar", "LED Profile"],
    style: "Modern Luxury",
    highlight: "A statement jhoomar paired with a restrained profile-light layer.",
    image: lighting3,
    alt: "Jhoomar statement light",
    category: "Selective Lights",
    areaLayout: "Dining or living room centre",
    approxWallSize: "One central fixture",
    colourTheme: "Warm gold and white",
    readMore: "The statement jhoomar becomes the visual centre while profile lighting provides practical, even support.",
  },
  {
    id: "wall-wallpaper",
    title: "Textured Wallpaper Accent",
    room: "Bedroom",
    materials: ["Wallpapers", "French Molding & Gold Trims"],
    style: "Classic Royal",
    highlight: "Textured wallpaper and fine molding make a calm, tailored bedroom backdrop.",
    image: interior3,
    alt: "Textured bedroom wallpaper",
    category: "Walls",
    areaLayout: "Bedroom headboard wall",
    approxWallSize: "10 ft × 9 ft",
    colourTheme: "Soft taupe and gold",
    readMore: "The wallpaper adds texture while molding keeps the composition crisp and easy to maintain.",
  },
  {
    id: "ceiling-grid",
    title: "Grid Ceiling & Light Plan",
    room: "Office & Commercial",
    materials: ["Grid False Ceiling", "COB Lights"],
    style: "Minimalist",
    highlight: "A practical grid ceiling with evenly planned COB lighting.",
    image: lighting3,
    alt: "Grid ceiling and COB lights",
    category: "False Ceilings",
    areaLayout: "Commercial room ceiling",
    approxWallSize: "14 ft × 14 ft",
    colourTheme: "White and neutral",
    readMore: "Grid ceiling modules make access and future maintenance simple while COB lights deliver consistent illumination.",
  },
  {
    id: "wall-hotstamp",
    title: "SH PVC Hotstamp Golden Wall",
    room: "Living Room",
    materials: ["SH PVC & Hotstamp Golden", "Fancy Wall Lights"],
    style: "Classic Royal",
    highlight: "Glossy PVC with golden hotstamp detailing for a rich, fast-fit feature wall.",
    image: interior1,
    alt: "Golden hotstamp PVC wall",
    category: "Walls",
    areaLayout: "Single feature wall",
    approxWallSize: "10 ft × 9 ft",
    colourTheme: "Ivory and champagne gold",
    readMore: "The glossy PVC base is finished with hotstamp golden detailing for a decorative wall that installs quickly.",
  },
  {
    id: "wall-uv-roll",
    title: "Seamless UV Roll Wall",
    room: "Bedroom",
    materials: ["UV Rolls", "LED Profile"],
    style: "Modern Luxury",
    highlight: "Continuous UV roll application creates a seamless marble-inspired finish.",
    image: interior2,
    alt: "UV roll feature wall",
    category: "Walls",
    areaLayout: "Headboard and side wall",
    approxWallSize: "12 ft × 9 ft",
    colourTheme: "Stone grey and warm white",
    readMore: "UV rolls allow continuous application across a wider surface for a clean, high-gloss marble look.",
  },
  {
    id: "tv-charcoal",
    title: "Charcoal & Gold TV Unit",
    room: "TV Unit Wall",
    materials: ["PS Charcoal Panels", "French Molding & Gold Trims", "LED Profile"],
    style: "Modern Luxury",
    highlight: "Charcoal panels, fine gold trims and a slim light line create a refined media wall.",
    image: interior2,
    alt: "Charcoal gold TV unit",
    category: "TV Units",
    areaLayout: "TV unit with display shelves",
    approxWallSize: "12 ft × 8 ft",
    colourTheme: "Charcoal, ivory and gold",
    readMore: "A layered TV wall combining charcoal panels, fine gold molding and concealed LED profile lighting.",
  },
  {
    id: "light-profile",
    title: "Profile Light Cove",
    room: "Selective Lighting",
    materials: ["LED Profile", "PVC Channel False Ceiling"],
    style: "Modern Luxury",
    highlight: "A slim profile-light cove adds a soft architectural glow to the room.",
    image: lighting2,
    alt: "LED profile cove",
    category: "Selective Lights",
    areaLayout: "Ceiling cove and wall wash",
    approxWallSize: "Perimeter lighting",
    colourTheme: "Warm 3000K",
    readMore: "Slim LED profile lighting is integrated into a PVC channel cove for a clean, low-maintenance light layer.",
  },
];

export const catalogImageFallback = interior1;
