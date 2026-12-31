/// <reference types="vite/client" />

interface Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
}

declare module "virtual:design-samples" {
  export type SampleCategory =
    | "Wall Panels (WPC / PVC)"
    | "TV Units"
    | "False Ceiling"
    | "Mosaic & Tiles"
    | "Full Rooms";

  export interface DesignSample {
    src: string;
    filename: string;
    categories: SampleCategory[];
    featured: boolean;
  }

  const designSamples: DesignSample[];
  export default designSamples;
}

declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.jpg" {
  const src: string;
  export default src;
}

declare module "*.jpeg" {
  const src: string;
  export default src;
}

declare module "*.svg" {
  const src: string;
  export default src;
}

declare module "*.webp" {
  const src: string;
  export default src;
}
