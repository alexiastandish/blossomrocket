import { ReactNode } from "react";
import { ProductSilhouette } from "@/lib/types/productImage";

const detail = {
  fill: "none",
  stroke: "currentColor",
  strokeOpacity: 0.3,
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const body = {
  fill: "white",
  fillOpacity: 0.8,
  stroke: "currentColor",
  strokeOpacity: 0.45,
  strokeWidth: 2,
  strokeLinejoin: "round",
} as const;

const ART: Record<ProductSilhouette, ReactNode> = {
  hoodie: (
    <>
      <path
        {...body}
        d="M72 48C76 24 124 24 128 48L154 58C164 62 168 70 170 80L182 154L156 160L148 112V176H52V112L44 160L18 154L30 80C32 70 36 62 46 58Z"
      />
      <path {...detail} d="M72 48C80 72 120 72 128 48M80 50C88 36 112 36 120 50M90 65V94M110 65V90" />
      <path {...detail} d="M70 160L78 128H122L130 160ZM52 166H148" />
    </>
  ),
  quarterZip: (
    <>
      <path
        {...body}
        d="M76 46V28C86 22 114 22 124 28V46L154 58C164 62 168 70 170 80L182 154L156 160L148 112V176H52V112L44 160L18 154L30 80C32 70 36 62 46 58Z"
      />
      <path {...detail} d="M76 46C86 54 114 54 124 46M100 25V92M52 166H148" />
      <rect {...detail} x="96" y="92" width="8" height="12" rx="3" />
      <circle {...detail} cx="126" cy="84" r="8" />
    </>
  ),
  tee: (
    <>
      <path
        {...body}
        d="M72 34C84 46 116 46 128 34L156 44L186 80L160 98L146 84V174H54V84L40 98L14 80L44 44Z"
      />
      <path {...detail} d="M66 36C80 56 120 56 134 36M54 84V68M146 84V68" />
      <circle {...detail} cx="122" cy="84" r="9" />
    </>
  ),
  cap: (
    <>
      <path {...body} d="M34 120C32 78 60 50 100 50C140 50 164 78 162 118C130 106 72 106 34 120Z" />
      <path {...body} d="M34 120C72 104 130 104 162 118C180 124 190 136 186 144C150 126 80 126 40 138C32 134 32 126 34 120Z" />
      <path {...detail} d="M100 50V107M100 50C80 62 70 84 68 110M100 50C120 62 130 84 132 110" />
      <circle {...body} cx="100" cy="49" r="4" />
    </>
  ),
  tumbler: (
    <>
      <path {...body} d="M66 48H134L124 178C123 184 77 184 76 178Z" />
      <rect {...body} x="60" y="34" width="80" height="16" rx="6" />
      <path {...detail} d="M108 34L116 10M69 78H131M74 152H126" />
      <circle {...detail} cx="100" cy="114" r="14" />
    </>
  ),
  tote: (
    <>
      <path {...detail} strokeWidth={5} d="M74 74C72 16 128 16 126 74" />
      <path {...body} d="M46 72H154L164 178H36Z" />
      <path {...detail} d="M45 84H155" />
      <circle {...detail} cx="100" cy="128" r="18" />
    </>
  ),
  notebook: (
    <>
      <path {...body} d="M60 28H146C152 28 156 32 156 38V164C156 170 152 174 146 174H60C54 174 50 170 50 164V38C50 32 54 28 60 28Z" />
      <path {...detail} d="M68 28V174M138 28V174M92 174V188L98 182L104 188V174" />
      <circle {...detail} cx="103" cy="92" r="14" />
    </>
  ),
  kit: (
    <>
      <path {...body} d="M28 86L100 112V184L28 154Z" />
      <path {...body} d="M172 86L100 112V184L172 154Z" />
      <path {...body} d="M28 86L100 62L172 86L100 112Z" />
      <path {...body} d="M28 86L10 66L82 44L100 62ZM172 86L190 66L118 44L100 62Z" />
      <path {...detail} d="M120 152L152 139M120 164L140 156" />
    </>
  ),
  charger: (
    <>
      <ellipse {...body} cx="100" cy="116" rx="76" ry="48" />
      <ellipse {...body} cx="100" cy="104" rx="76" ry="48" />
      <ellipse {...detail} cx="100" cy="104" rx="50" ry="31" />
      <path {...detail} d="M104 86L92 106H108L96 122M176 112C194 112 186 140 198 144" />
    </>
  ),
};

export default function ProductSilhouetteArt({ name }: { name: ProductSilhouette }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className="h-full w-full drop-shadow-[0_18px_24px_rgba(26,26,46,0.14)]"
      aria-hidden="true"
    >
      {ART[name]}
    </svg>
  );
}
