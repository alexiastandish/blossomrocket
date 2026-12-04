import { ProductImageSlot } from "@/lib/types/productImage";

/**
 * Every product image on the home page lives here.
 * To replace a placeholder, add `src` to its slot — nothing else changes.
 */

type HeroSlide = ProductImageSlot & { category: string };

export const heroSlides: HeroSlide[] = [
  {
    category: "Apparel",
    label: "Quarter Zip",
    alt: "Branded quarter zip pullover",
    src: "https://imagedelivery.net/phVukYz6oCUHQR4c37ZNwQ/89725cd4-5337-470d-87c1-dcdd20f26f00/public",
    cropFromTop: true,
    cutout: true,
    size: "1200 × 1500",
    silhouette: "quarterZip",
    tone: "taupe",
  },
  {
    category: "Apparel",
    label: "Short Sleeve T-Shirt",
    alt: "Branded short sleeve T-shirt",
    src: "https://imagedelivery.net/phVukYz6oCUHQR4c37ZNwQ/379c805b-0739-423e-2b07-b40f00919000/public",
    cropFromTop: true,
    cutout: true,
    size: "1200 × 1500",
    silhouette: "tee",
    tone: "hotPink",
  },
  {
    category: "Drinkware",
    label: "Insulated Tumbler",
    alt: "Branded insulated tumbler",
    src: "https://imagedelivery.net/phVukYz6oCUHQR4c37ZNwQ/97210c1a-edee-451e-a9ca-0950b7fc9800/public",
    size: "1200 × 1500",
    silhouette: "tumbler",
    tone: "cyan",
  },
  {
    category: "Office",
    label: "Softbound Journal",
    alt: "Branded softbound journal",
    src: "https://imagedelivery.net/phVukYz6oCUHQR4c37ZNwQ/f57feda8-997a-4bc4-8160-aeb383f3cb00/public",
    cutout: true,
    inset: true,
    size: "1200 × 1500",
    silhouette: "notebook",
    tone: "lagoon",
  },
  {
    category: "Headwear",
    label: "Embroidered Cap",
    alt: "Branded embroidered cap",
    src: "https://imagedelivery.net/phVukYz6oCUHQR4c37ZNwQ/a1ad8cb6-b4ca-491f-4958-f215bd62fb00/public",
    size: "1200 × 1500",
    silhouette: "cap",
    tone: "amber",
  },
  {
    category: "Bags",
    label: "Everyday Tote",
    alt: "Branded canvas tote bag",
    src: "https://imagedelivery.net/phVukYz6oCUHQR4c37ZNwQ/f90f8298-a65b-4e3e-0a12-bb059b0b2400/public",
    cutout: true,
    inset: true,
    size: "1200 × 1500",
    silhouette: "tote",
    tone: "seaGlass",
  },
];

export const solutionImages = {
  companyStores: {
    label: "Company Stores",
    alt: "Coordinated collection of company store products",
    size: "1200 × 900",
    silhouette: "hoodie",
    tone: "violet",
  },
  coBranding: {
    label: "Co-Branding",
    alt: "Apparel decorated with two partner logos",
    size: "1200 × 900",
    silhouette: "tee",
    tone: "cyan",
  },
  swagStorefronts: {
    label: "Swag Storefronts",
    alt: "Selection of branded swag from a single storefront",
    size: "1200 × 900",
    silhouette: "tote",
    tone: "pink",
  },
  merchandise: {
    label: "Merchandise",
    alt: "Assortment of branded promotional products",
    size: "1600 × 900",
    silhouette: "tumbler",
    tone: "blue",
  },
  kits: {
    label: "On-Demand Kits",
    alt: "Open branded kit showing packaged merchandise",
    size: "1600 × 900",
    silhouette: "kit",
    tone: "violet",
  },
} satisfies Record<string, ProductImageSlot>;

/** The first tile is the large feature tile. */
export const showcaseImages: ProductImageSlot[] = [
  {
    label: "Apparel",
    alt: "Branded T-shirts, polos, and outerwear",
    size: "1400 × 1400",
    silhouette: "tee",
    tone: "violet",
  },
  {
    label: "Headwear",
    alt: "Branded caps",
    size: "800 × 800",
    silhouette: "cap",
    tone: "amber",
  },
  {
    label: "Drinkware",
    alt: "Branded tumblers and bottles",
    size: "800 × 800",
    silhouette: "tumbler",
    tone: "cyan",
  },
  {
    label: "Bags",
    alt: "Branded bags",
    size: "800 × 800",
    silhouette: "tote",
    tone: "pink",
  },
  {
    label: "Tech Accessories",
    alt: "Branded wireless charger",
    size: "800 × 800",
    silhouette: "charger",
    tone: "blue",
  },
];

export const differenceImage: ProductImageSlot = {
  label: "Brand collection",
  alt: "Matching branded products in approved brand colors",
  size: "1600 × 900",
  silhouette: "notebook",
  tone: "violet",
};
