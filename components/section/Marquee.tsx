import Image from "next/image";

type Item = {
  label: string;
  color: string;
  href?: string;
  alt?: string;
};

type Items = Item[];

type MarqueeTheme = "light" | "dark";

type MarqueeProps = {
  items: Items;
  theme?: MarqueeTheme;
};

/**
 * Seamless infinite marquee.
 *
 * The track holds two identical groups and animates by exactly -50%, so the
 * loop restarts on a pixel-identical frame. Spacing lives *inside* each group
 * (gap between items + matching right padding after the last item) rather
 * than between groups, which keeps both halves the same width. Each group
 * repeats the items twice so a single group is wider than very large
 * viewports and the right edge never runs out of content.
 */
const REPEATS_PER_GROUP = 2;

function MarqueeGroup({
  items,
  theme,
  groupIndex,
}: {
  items: Items;
  theme?: MarqueeTheme;
  groupIndex: number;
}) {
  const repeated = Array.from(
    { length: REPEATS_PER_GROUP },
    () => items,
  ).flat();

  return (
    <div className="flex shrink-0 items-center gap-12 pr-12">
      {repeated.map((item, i) => {
        const key = `${groupIndex}-${i}`;
        return item?.href ? (
          <div key={key} className="relative h-14 w-32 shrink-0 -mx-6">
            <Image
              src={item.href}
              alt={item.label || ""}
              fill
              sizes="128px"
              className="object-contain"
            />
          </div>
        ) : (
          <span
            key={key}
            className={`py-[18px] flex items-center gap-12 text-[12px] tracking-[0.14em] uppercase ${theme === "dark" ? "text-white" : "text-ink-mid"} whitespace-nowrap font-medium shrink-0`}
          >
            {item.label}
            <span
              className="w-[5px] h-[5px] rounded-full shrink-0"
              style={{ background: item.color }}
            />
          </span>
        );
      })}
    </div>
  );
}

export default function Marquee({ items, theme }: MarqueeProps) {
  return (
    <div
      className={`overflow-x-clip border-t border-b py-2 border-[rgba(24,24,27,0.10)] ${theme === "dark" ? "bg-black" : "bg-white"}`}
      aria-hidden="true"
      role="presentation"
    >
      <div className="marquee-inner">
        <MarqueeGroup items={items} theme={theme} groupIndex={0} />
        <MarqueeGroup items={items} theme={theme} groupIndex={1} />
      </div>
    </div>
  );
}
