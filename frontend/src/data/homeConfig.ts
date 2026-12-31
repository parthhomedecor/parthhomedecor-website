import shopExterior from "../assets/about/shop-exterior.png";
import counter from "../assets/about/counter.png";
import interior1 from "../assets/services/interior-1.png";
import interior2 from "../assets/services/interior-2.png";
import interior3 from "../assets/services/interior-3.png";
import modular1 from "../assets/services/modular-1.png";
import modular2 from "../assets/services/modular-2.png";
import modular3 from "../assets/services/modular-3.png";
import lighting1 from "../assets/services/lighting-1.png";
import lighting2 from "../assets/services/lighting-2.png";
import lighting3 from "../assets/services/lighting-3.png";
import pvcPanels from "../assets/products/pvc-panels.png";
import wpcPanels from "../assets/products/wpc-panels.png";
import flutedPanels from "../assets/products/fluted-panels.jpg";
import uvSheets from "../assets/products/uv-sheets.png";
import uvRolls from "../assets/products/uv-rolls.png";
import charcoalPanels from "../assets/products/charcoal-panels.jpg";
import puStone from "../assets/products/pu-stone.png";
import wallpaper from "../assets/products/wallpaper.png";
import soffitPanels from "../assets/products/soffit-panels.png";
import mosaicTiles from "../assets/products/mosaic-tiles.jpg";
import threeDPanels from "../assets/products/3d-panels.jpg";
import profileLights from "../assets/products/profile-lights.png";
import chandeliers from "../assets/products/chandeliers.jpg";
import modularKitchen from "../assets/modular-kitchen.png";

export const homeConfig = {
  designIdeasGallery: {
    tvUnits: [interior1, interior2, interior3],
    walls: [flutedPanels, charcoalPanels, puStone],
    falseCeilings: [soffitPanels, lighting1, lighting2],
    pvcAndWpc: [pvcPanels, wpcPanels, soffitPanels],
    uvAndFluted: [uvSheets, uvRolls, flutedPanels],
    charcoalAndStone: [charcoalPanels, puStone, wallpaper],
    selectiveLights: [profileLights, lighting1, chandeliers],
    moldingAndTiles: [mosaicTiles, threeDPanels, wallpaper],
    kitchenAndWardrobe: [modularKitchen, modular1, modular2],
    exterior: [lighting3, modular3, interior3],
  },
  heroPoster: {
    image: shopExterior,
    title: "Premium Interiors, Crafted for Everyday Living",
    subtitle:
      "Explore wall panels, false ceilings, modular kitchens, wardrobes and designer lighting at our Etawah showroom.",
    buttonText: "Explore Our Catalog",
    buttonLink: "/products",
  },
  legacyNumbers: [
    { value: "500+", label: "Homes & Offices Transformed" },
    { value: "2,00,000+", label: "Sq.ft Area Covered" },
    { value: "360+", label: "5-Star Google Reviews" },
    { value: "100%", label: "Waterproof & Termite-Proof Quality" },
  ],
  videos: {
    instagramReel: "/videos/instagram-reel.mp4",
    showroom: "/videos/showroom-tour.mp4",
    customisedServices: "/videos/customised-services.mp4",
  },
  referencePhotos: {
    tvUnits: [
      "/images/references/tv-unit-1.png",
      "/images/references/tv-unit-2.png",
      "/images/references/tv-unit-3.png",
    ],
    walls: [
      "/images/references/wall-fluted.jpg",
      "/images/references/wall-charcoal.jpg",
      "/images/references/wall-pu-stone.png",
    ],
    falseCeilings: [
      "/images/references/false-ceiling-1.png",
      "/images/references/false-ceiling-2.png",
      "/images/references/false-ceiling-3.png",
    ],
    kitchenAndWardrobe: [
      "/images/references/kitchen-1.png",
      "/images/references/kitchen-2.png",
      "/images/references/kitchen-3.png",
    ],
    selectiveLights: [
      "/images/references/light-1.png",
      "/images/references/light-2.png",
      "/images/references/light-3.png",
    ],
  },
  showroomPoster: counter,
  reviews: [
    {
      name: "Rahul Sharma",
      initials: "R",
      avatarColor: "#8B4F1F",
      quote: "The PVC wall panels were finished neatly and the team completed the work in just two days. The shade advice and final fit were both very professional.",
      projectPhoto: "/images/reviews/review-1.jpg",
    },
    {
      name: "Neha Gupta",
      initials: "N",
      avatarColor: "#C48B3B",
      quote: "Clear quotation, helpful shade advice and a very clean false-ceiling installation. The team kept us informed and finished exactly as discussed.",
      projectPhoto: "/images/reviews/review-2.jpg",
    },
    {
      name: "Amit Verma",
      initials: "A",
      avatarColor: "#5C4033",
      quote: "The TV unit wall looks premium and the waterproof panels are easy to maintain. We appreciated the clean finishing and practical recommendations.",
      projectPhoto: "/images/reviews/review-3.jpg",
    },
    {
      name: "Pooja Singh",
      initials: "P",
      avatarColor: "#3E322C",
      quote: "A practical showroom experience with excellent material options and professional installation. The team helped us choose a finish that suits our space.",
      projectPhoto: "/images/reviews/review-4.jpg",
    },
  ],
};
