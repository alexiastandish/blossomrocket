import { ReactNode } from "react";
import { Orb } from "@/components/ui/Orb";
import { OrbConfig } from "@/lib/types/section";
import HeroProductSlider from "./HeroProductSlider";

const ORBS: OrbConfig[] = [
  { color: "#9b5cf6", size: 600, top: "-100px", left: "-100px" },
  { color: "#06b6d4", size: 500, bottom: "-80px", right: "-80px" },
  { color: "#10b981", size: 300, top: "40%", left: "55%" },
];

type HomeHeroProps = {
  pillItems: string[];
  heading: ReactNode;
  body: string;
  ctaSlot: ReactNode;
};

/** Home page hero: copy beside the rotating product slider. */
export default function HomeHero({
  pillItems,
  heading,
  body,
  ctaSlot,
}: HomeHeroProps) {
  return (
    <header
      id="hero"
      className="section hero relative flex min-h-[100svh] items-center overflow-x-clip bg-surface-page"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {ORBS.map((orb) => (
          <Orb key={orb.color} orb={orb} />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-x-[clamp(32px,5vw,80px)] gap-y-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="anim-fade-up anim-delay-1 mb-6 font-display text-[clamp(2.25rem,4.6vw,4.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#18181b]">
            {heading}
          </h1>
          <p className="anim-fade-up anim-delay-2 subtext max-w-[560px] text-ink-mid">
            {body}
          </p>
          <div className="anim-fade-up anim-delay-3 mt-8">{ctaSlot}</div>
          <ul className="anim-fade-up anim-delay-4 mt-8 flex list-none flex-wrap justify-center gap-2 lg:justify-start">
            {pillItems.map((item) => (
              <li
                key={item}
                className="whitespace-nowrap rounded-full border border-[rgba(24,24,27,0.10)] px-3 py-1 text-[12px] font-medium text-ink-mid"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="anim-fade-up anim-delay-3 min-w-0">
          <HeroProductSlider />
        </div>
      </div>
    </header>
  );
}
