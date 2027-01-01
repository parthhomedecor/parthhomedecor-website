import modularKitchen from "../assets/modular-kitchen.png";
import modular1 from "../assets/services/modular-1.png";
import modular2 from "../assets/services/modular-2.png";

export interface DesignIdea {
  title: string;
  image: string;
  alt: string;
  description: string;
  materials: string[];
}

export interface DesignIdeaCategory {
  title: string;
  description: string;
  designs: DesignIdea[];
}

export const designIdeaCategories: DesignIdeaCategory[] = [
  {
    title: "False Ceiling",
    description: "Real completed ceiling work and showroom references, with no generated ceiling renders.",
    designs: [
      {
        title: "Fluted PVC Ceiling with LED Cove",
        image: "/images/reviews/review-1.jpg",
        alt: "Completed fluted PVC ceiling with an illuminated cove",
        description: "A completed fluted ceiling with layered LED lighting and a warm wood finish.",
        materials: ["Fluted PVC", "LED Cove"],
      },
      {
        title: "Charcoal and White Designer Ceiling",
        image: "/images/reviews/review-3.jpg",
        alt: "Completed charcoal and white false ceiling",
        description: "A high-contrast ceiling layout pairing dark panels with a bright central detail.",
        materials: ["Charcoal Panels", "White Ceiling"],
      },
      {
        title: "Commercial Profile-Light Ceiling",
        image: "/images/reviews/review-4.jpg",
        alt: "Commercial false ceiling installation with profile lighting",
        description: "A commercial installation with a reflective ceiling and vertical profile lighting.",
        materials: ["Profile Lights", "Ceiling Panels"],
      },
      {
        title: "Minimal Border-Drop Ceiling",
        image: "/images/reviews/review-1.jpg",
        alt: "Real showroom border-drop ceiling with a fan and recessed light",
        description: "A clean border-drop ceiling with a central fan and recessed lighting.",
        materials: ["Border Drop", "Recessed Light"],
      },
      {
        title: "WPC Slat Ceiling with Cove Light",
        image: "/images/reviews/review-3.jpg",
        alt: "Real WPC slat ceiling with a warm LED cove",
        description: "WPC slats and concealed warm lighting create a layered ceiling feature.",
        materials: ["WPC Slats", "LED Cove"],
      },
      {
        title: "Linear Panel Ceiling",
        image: "/images/reviews/review-4.jpg",
        alt: "Real linear ceiling panels with a statement chandelier",
        description: "Linear ceiling panels paired with a statement chandelier and recessed light.",
        materials: ["Linear Panels", "Chandelier"],
      },
      {
        title: "Ceiling Panels with Gold Accents",
        image: "/images/design-ideas/pexels-1571459.jpg",
        alt: "Real ceiling panels with slim gold accents and chandelier lighting",
        description: "A showroom ceiling reference combining narrow gold accents and layered lighting.",
        materials: ["Ceiling Panels", "Gold Accents"],
      },
    ],
  },
  {
    title: "TV Unit Walls",
    description: "Focused TV-wall references, including completed owner projects and stock inspiration.",
    designs: [
      {
        title: "UV Marble and Walnut WPC TV Unit",
        image: "/images/design-ideas/pexels-6636297-tv-wall.jpg",
        alt: "Completed TV feature wall with UV marble and walnut WPC louvers",
        description: "A finished media wall combining a marble-look panel, walnut louvers and a floating console.",
        materials: ["UV Marble Sheet", "Walnut WPC Louvers"],
      },
      {
        title: "Fluted Wall with Golden UV Sheet",
        image: "/images/reviews/review-2.jpg",
        alt: "Completed TV unit with a fluted wall and golden UV sheet",
        description: "A completed TV feature wall with fluted detailing and a golden UV sheet backdrop.",
        materials: ["Fluted Panels", "Golden UV Sheet"],
      },
      {
        title: "Marble-Backed Showroom TV Unit",
        image: "/images/design-ideas/pexels-6636297-tv-wall.jpg",
        alt: "Showroom TV unit with a marble-look backdrop and floating console",
        description: "A compact media wall layout with a marble-look centre panel and side storage.",
        materials: ["UV Marble Sheet", "Floating Console"],
      },
      {
        title: "Panelled TV Feature Wall",
        image: "/images/design-ideas/pexels-1571459-tv-wall.jpg",
        alt: "Showroom TV feature wall with decorative panel finishes",
        description: "A showroom reference focused on the TV wall finish and its panel composition.",
        materials: ["Decorative Panels", "TV Backdrop"],
      },
      {
        title: "Floating Wood Console TV Wall",
        image: "/images/design-ideas/pexels-6636297-tv-wall.jpg",
        alt: "Wall-mounted television above a floating wood console and marble-look wall",
        description: "A focused television wall with a floating wood console and marble-look backdrop.",
        materials: ["Floating Wood Console", "Marble-Look Backdrop"],
      },
      {
        title: "Compact TV Console Wall",
        image: "/images/design-ideas/pexels-1571459-tv-wall.jpg",
        alt: "Close view of a television mounted above a compact console",
        description: "A close reference for a compact TV wall and low-profile console.",
        materials: ["TV Console", "Wall Panels"],
      },
    ],
  },
  {
    title: "Wall Panels",
    description: "Distinct wall treatments from the showroom, spanning fluted, marble-look and textured finishes.",
    designs: [
      {
        title: "Fluted Accent Wall",
        image: "/images/design-ideas/pexels-1571459.jpg",
        alt: "Real showroom fluted wall panel display",
        description: "Vertical fluted wall panels create texture and a strong architectural rhythm.",
        materials: ["Fluted Panels"],
      },
      {
        title: "WPC Louvers",
        image: "/images/references/wall-fluted.jpg",
        alt: "Real showroom WPC louver wall panel display",
        description: "A warm wood-look louver finish suited to TV walls and feature areas.",
        materials: ["WPC Louvers"],
      },
      {
        title: "UV Marble Sheet",
        image: "/images/design-ideas/pexels-1571459-tv-wall.jpg",
        alt: "Real showroom UV marble sheet wall panel",
        description: "A polished marble-look surface for a seamless feature wall.",
        materials: ["UV Marble Sheet"],
      },
      {
        title: "Decorative PVC Wall Panels",
        image: "/images/reviews/review-1.jpg",
        alt: "Real showroom decorative PVC wall panel display",
        description: "Decorative PVC panels offer a practical finish with visible surface texture.",
        materials: ["PVC Wall Panels"],
      },
      {
        title: "Mosaic Accent Wall",
        image: "/images/reviews/review-2.jpg",
        alt: "Real showroom mosaic accent wall display",
        description: "A patterned mosaic surface adds a distinct tactile accent to a feature wall.",
        materials: ["Mosaic Tiles"],
      },
      {
        title: "3D Textured Wall Panels",
        image: "/images/references/wall-charcoal.jpg",
        alt: "Real showroom three-dimensional wall tile display",
        description: "Three-dimensional panels create shadow and depth across an accent wall.",
        materials: ["3D Wall Panels"],
      },
    ],
  },
  {
    title: "Modular Kitchen",
    description: "Existing kitchen references plus stock photography showing varied layouts and finishes.",
    designs: [
      {
        title: "L-Shaped Acrylic Kitchen",
        image: "/images/design-ideas/pexels-3214064.jpg",
        alt: "Modern grey kitchen with an L-shaped cabinet layout",
        description: "A contemporary grey kitchen layout with clean cabinet fronts and bright work surfaces.",
        materials: ["Acrylic Finish", "L-Shaped Layout"],
      },
      {
        title: "Matte White U-Shaped Kitchen",
        image: "/images/design-ideas/pexels-2724749.jpg",
        alt: "Bright white kitchen with a U-shaped cabinet arrangement",
        description: "A bright U-shaped layout with generous counter space and understated cabinetry.",
        materials: ["Matte Finish", "U-Shaped Layout"],
      },
      {
        title: "Parallel Modular Kitchen",
        image: "/images/design-ideas/pexels-1643383.jpg",
        alt: "Open-plan kitchen with parallel cabinetry and dining space",
        description: "An open-plan kitchen reference with parallel work zones and a connected dining area.",
        materials: ["Parallel Layout", "Open Plan"],
      },
      {
        title: "Warm Wood Kitchen",
        image: "/images/design-ideas/pexels-323780.jpg",
        alt: "Traditional wood-finish kitchen with fitted cabinetry",
        description: "A warm wood-finish kitchen with practical fitted storage and a classic layout.",
        materials: ["Wood Finish", "Fitted Cabinets"],
      },
      {
        title: "Island Kitchen",
        image: modularKitchen,
        alt: "Existing island kitchen design reference",
        description: "An island layout adds a central work surface and an informal gathering point.",
        materials: ["Kitchen Island", "Contemporary Finish"],
      },
      {
        title: "Wood and White Modular Kitchen",
        image: modular1,
        alt: "Existing modular kitchen design with white and wood cabinetry",
        description: "A two-tone combination balances light cabinet fronts with warm wood accents.",
        materials: ["White Cabinets", "Wood Finish"],
      },
    ],
  },
  {
    title: "Modular Wardrobe",
    description: "Six distinct wardrobe and closet references, including Pexels stock photography.",
    designs: [
      {
        title: "Sliding Mirror Wardrobe",
        image: "/images/design-ideas/wardrobe-free.jpg",
        alt: "Bedroom wardrobe with broad sliding doors",
        description: "A sliding-door wardrobe keeps the bedroom circulation clear and adds full-height storage.",
        materials: ["Sliding Doors", "Mirror Finish"],
      },
      {
        title: "Warm Wood Wardrobe",
        image: "/images/design-ideas/wardrobe-wind.jpg",
        alt: "Bedroom with a floor-to-ceiling wood wardrobe",
        description: "A floor-to-ceiling wood wardrobe adds generous storage and a warm finish.",
        materials: ["Wood Finish", "Floor-to-Ceiling"],
      },
      {
        title: "Walk-In Closet",
        image: modular2,
        alt: "Existing walk-in closet design reference",
        description: "A walk-in closet layout brings hanging, drawer and display storage together.",
        materials: ["Walk-In Closet", "Integrated Storage"],
      },
      {
        title: "Matte Cream Hinged Wardrobe",
        image: "/images/design-ideas/pexels-32331030-wardrobe.png",
        alt: "Matte beige hinged wardrobe in a bright bedroom",
        description: "A calm matte finish and full-height hinged doors provide practical bedroom storage.",
        materials: ["Matte Beige Finish", "Hinged Doors"],
      },
      {
        title: "Floor-to-Ceiling Wardrobe",
        image: "/images/design-ideas/pexels-7587809-wardrobe.jpg",
        alt: "Light wood floor-to-ceiling wardrobe in a bedroom",
        description: "Full-height light wood cabinets make efficient use of the bedroom wall.",
        materials: ["Light Wood Finish", "Full-Height Storage"],
      },
      {
        title: "Bright Walk-In Closet",
        image: "/images/design-ideas/pexels-7587738-walk-in-closet.jpg",
        alt: "Bright walk-in closet with open built-in shelves",
        description: "Open shelving and hanging space keep a compact walk-in closet easy to organise.",
        materials: ["Open Shelving", "Walk-In Storage"],
      },
    ],
  },
];
