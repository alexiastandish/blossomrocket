import Image from "next/image";
import { ProductImageSlot, ProductTone } from "@/lib/types/productImage";
import ProductSilhouetteArt from "./ProductSilhouetteArt";

const TONE: Record<ProductTone, string> = {
  violet: "from-violet-50 to-violet-200 text-violet-600",
  cyan: "from-cyan-50 to-cyan-200 text-cyan-700",
  pink: "from-pink-50 to-pink-200 text-pink-600",
  amber: "from-amber-50 to-amber-200 text-amber-700",
  blue: "from-blue-50 to-blue-200 text-blue-600",
  /** Tints of #796856. */
  taupe: "from-[#f4efe9] to-[#bfae9c] text-[#796856]",
  /** Tint of #ff4e9a into the full color. */
  hotPink: "from-[#ffc2dc] to-[#ff4e9a] text-[#ff4e9a]",
  /** Tint of #7ca2a5 into the full color. */
  seaGlass: "from-[#dfeaeb] to-[#7ca2a5] text-[#7ca2a5]",
  /** Tint of #2eb2be into the full color. */
  lagoon: "from-[#cdeef1] to-[#2eb2be] text-[#2eb2be]",
  green: "from-green-50 to-green-200 text-green-700",
};

/** Cutout shadow, colored like the background it falls on. */
function cutoutShadow(tone: ProductTone) {
  if (tone === "hotPink")
    return "drop-shadow-[3px_6px_10px_rgba(110,10,60,0.28)]";
  if (tone === "lagoon")
    return "drop-shadow-[3px_6px_10px_rgba(6,60,66,0.28)]";
  if (tone === "seaGlass")
    return "drop-shadow-[3px_6px_10px_rgba(28,54,57,0.28)]";
  return "drop-shadow-[3px_6px_10px_rgba(61,50,39,0.22)]";
}

type ProductImageProps = {
  slot: ProductImageSlot;
  /** next/image `sizes` for the real photo. */
  sizes: string;
  /** Load immediately — for the above-the-fold image only. */
  eager?: boolean;
  /** Sizing, aspect ratio, and corner classes for the frame. */
  className?: string;
};

/** Renders a slot's photo, or a designed placeholder until it has one. */
export default function ProductImage({
  slot,
  sizes,
  eager = false,
  className = "",
}: ProductImageProps) {
  return (
    <div className={`relative overflow-hidden bg-linear-to-br ${TONE[slot.tone]} ${className}`}>
      {slot.src ? (
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          draggable={false}
          className={`${slot.inset ? "object-contain p-[8%]" : "object-cover"} transition-transform duration-700 ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none ${slot.cropFromTop ? "object-top" : ""} ${slot.cutout ? cutoutShadow(slot.tone) : ""}`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.75),transparent_60%)]" />
          <div className="relative h-[58%] w-[58%] transition-transform duration-700 ease-out-expo group-hover:scale-[1.06] motion-reduce:transition-none">
            <ProductSilhouetteArt name={slot.silhouette} />
          </div>
          <span className="absolute right-3 top-3 hidden whitespace-nowrap rounded-full bg-white/70 sm:block px-2.5 py-1 text-[10px] font-medium text-ink-mid">
            Placeholder · {slot.size}
          </span>
        </div>
      )}
    </div>
  );
}
