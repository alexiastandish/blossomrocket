import ProductImage from "@/components/products/ProductImage";
import SectionLabel from "@/components/SectionLabel";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { showcaseImages } from "@/data/homeProductImages";

export default function ProductShowcase() {
  return (
    <section
      id="home--product-showcase"
      className="section bg-surface-base"
      aria-labelledby="home--product-showcase-h"
    >
      <div className="mb-[52px] flex flex-wrap items-end justify-between gap-7">
        <div>
          <SectionLabel text="Products" />
          <h2
            id="home--product-showcase-h"
            className="rv h2 max-w-3xl text-fg-primary"
          >
            Your Brand, on Products{" "}
            <em className="grad-text not-italic">People Keep.</em>
          </h2>
        </div>
        <PrimaryButton
          label="Explore Merchandise"
          href="/solutions/merchandise-and-promotional-products"
          theme="light"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {showcaseImages.map((slot, index) => (
          <figure
            key={slot.label}
            className={`rv group relative ${index === 0 ? "col-span-2 lg:row-span-2" : ""}`}
            style={{ transitionDelay: `${index * 0.06}s` }}
          >
            <ProductImage
              slot={slot}
              sizes={
                index === 0
                  ? "(max-width: 1024px) 100vw, 50vw"
                  : "(max-width: 1024px) 50vw, 25vw"
              }
              className="aspect-square h-full w-full rounded-[20px]"
            />
            <figcaption className="absolute bottom-2 left-2 rounded-full bg-white px-3 py-1 text-[12px] sm:bottom-3 sm:left-3 sm:px-4 sm:py-1.5 sm:text-[13px] font-semibold text-ink shadow-[0_2px_12px_rgba(26,26,46,0.10)]">
              {slot.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
