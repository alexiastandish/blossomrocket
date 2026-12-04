"use client";

import { PointerEvent, useRef, useState } from "react";
import ProductImage from "@/components/products/ProductImage";
import { heroSlides } from "@/data/homeProductImages";

const COUNT = heroSlides.length;
const SWIPE_THRESHOLD = 40;

/** Shortest signed distance from the active slide, so the ring wraps. */
function ringOffset(index: number, active: number) {
  const forward = (index - active + COUNT) % COUNT;
  return forward > COUNT / 2 ? forward - COUNT : forward;
}

function slideClass(offset: number) {
  if (offset === 0) return "z-20 opacity-100";
  if (offset === 1) return "z-10 translate-x-[46%] lg:translate-x-[28%] xl:translate-x-[36%] scale-[0.8] opacity-60";
  if (offset === -1) return "z-10 -translate-x-[46%] lg:-translate-x-[28%] xl:-translate-x-[36%] scale-[0.8] opacity-60";
  return offset > 0
    ? "translate-x-[70%] lg:translate-x-[40%] scale-[0.65] opacity-0"
    : "-translate-x-[70%] lg:-translate-x-[40%] scale-[0.65] opacity-0";
}

const CONTROL_CLASS =
  "flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-white/70 text-ink transition-colors hover:border-border-brand hover:text-violet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet";

function ControlIcon({ d }: { d: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Auto-advancing product slider. The active progress bar's CSS animation is
 * the timer: when it ends, the next slide shows. Pausing the animation (on
 * hover, keyboard focus, or the pause button) pauses the slider, and
 * prefers-reduced-motion removes it so nothing advances on its own.
 */
export default function HeroProductSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const swipeStart = useRef<number | null>(null);

  const step = (by: number) =>
    setActive((current) => (current + by + COUNT) % COUNT);

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) > SWIPE_THRESHOLD) step(distance < 0 ? 1 : -1);
  };

  const current = heroSlides[active];

  return (
    <section
      className="hero-slider w-full"
      data-paused={paused}
      aria-roledescription="carousel"
      aria-label="Branded product examples"
    >
      <div
        className="relative mx-auto aspect-square w-full max-w-[620px] touch-pan-y select-none"
        onPointerDown={(event) => {
          swipeStart.current = event.clientX;
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        {heroSlides.map((slide, index) => {
          const offset = ringOffset(index, active);
          return (
            <div
              key={slide.label}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${COUNT}: ${slide.label}`}
              aria-hidden={offset !== 0}
              className={`absolute inset-y-0 left-[10%] w-4/5 transition-all duration-700 ease-out-expo motion-reduce:transition-none ${slideClass(offset)}`}
            >
              <ProductImage
                slot={slide}
                eager={index === 0}
                sizes="(max-width: 1024px) 80vw, 500px"
                className="h-full w-full rounded-[28px] shadow-[0_24px_60px_-20px_rgba(54,38,126,0.35)]"
              />
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-6 flex max-w-[496px] sm:w-4/5 items-center justify-between gap-4 text-left">
        <div aria-live={paused ? "polite" : "off"} className="min-w-0">
          <p className="text-[12px] text-ink-mid">{current.category}</p>
          <p className="font-display text-base font-semibold text-ink">
            {current.label}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" className={CONTROL_CLASS} aria-label="Previous product" onClick={() => step(-1)}>
            <ControlIcon d="M10 3L5 8l5 5" />
          </button>
          <button
            type="button"
            className={`${CONTROL_CLASS} motion-reduce:hidden`}
            aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setPaused((value) => !value)}
          >
            <ControlIcon d={paused ? "M5.5 3.5v9l7-4.5z" : "M6 4v8M10 4v8"} />
          </button>
          <button type="button" className={CONTROL_CLASS} aria-label="Next product" onClick={() => step(1)}>
            <ControlIcon d="M6 3l5 5-5 5" />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-3 flex max-w-[496px] sm:w-4/5 gap-2">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.label}
            type="button"
            aria-label={`Show ${slide.label}`}
            aria-current={index === active}
            onClick={() => setActive(index)}
            className="flex h-6 flex-1 items-center rounded focus-visible:outline-2 focus-visible:outline-violet"
          >
            <span
              className={`block h-[3px] w-full overflow-hidden rounded-full ${index === active ? "bg-violet-300" : "bg-neutral-200"}`}
            >
              {index === active && (
                <span
                  className="hero-slider-progress block h-full w-full origin-left rounded-full bg-violet"
                  onAnimationEnd={() => step(1)}
                />
              )}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
