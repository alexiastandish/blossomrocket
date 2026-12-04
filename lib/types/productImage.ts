export type ProductSilhouette =
  | "hoodie"
  | "quarterZip"
  | "tee"
  | "cap"
  | "tumbler"
  | "tote"
  | "notebook"
  | "kit"
  | "charger";

export type ProductTone = "violet" | "cyan" | "pink" | "amber" | "blue" | "green" | "taupe" | "hotPink" | "seaGlass" | "lagoon";

/** One image position on the site. Until `src` is set, a designed placeholder
 *  renders in its place; set `src` to swap in the real photo. */
export type ProductImageSlot = {
  /** Short product or category name, shown in captions. */
  label: string;
  /** Alt text for the real photo. */
  alt: string;
  /** Path under /public, or an imagedelivery.net / res.cloudinary.com URL. */
  src?: string;
  /** Keep the top of the photo when it is cropped, e.g. for models. */
  cropFromTop?: boolean;
  /** Transparent PNG: adds a soft shadow between the subject and background. */
  cutout?: boolean;
  /** Adds breathing room around a photo that runs close to the frame. */
  inset?: boolean;
  /** Recommended pixel size, printed on the placeholder. */
  size: string;
  silhouette: ProductSilhouette;
  tone: ProductTone;
};
