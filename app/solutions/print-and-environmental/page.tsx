import FAQSection from "@/components/faqs/FAQSection";
import CardLinks from "@/components/section/CardLinks";
import { DEFAULT_OG_IMAGE } from "@/lib/constants/entities";
import faqs from "@/data/faqs/solutions/print-and-environmental.json";
import { PRINT_PRODUCTS } from "@/data/printProducts";

import Hero from "@/components/Hero";
import CardList from "@/components/section/CardList";
import CardLinkGrid from "@/components/section/CardLinkGrid";
import { SectionLayout } from "@/components/section";
import SectionCardOverlayList from "@/components/section/CardOverlayList";
import { Metadata } from "next";
import { CTASlots } from "@/components/CTASlot";

// Production side of print: getting signage, displays, decals, business
// cards, and trade show materials made. The design side (creating the files,
// no print order required) lives at /services/print-and-environmental-design.
const PAGE_URL =
  "https://blossomrocket.studio/solutions/print-and-environmental";

const META_TITLE = "Branded Signage & Printed Materials | Blossom Rocket";
const META_DESCRIPTION =
  "Branded signage, displays, decals, business cards, and trade show materials produced for business, event, and merchandise programs by Blossom Rocket.";

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  keywords: [
    "Branded Signage",
    "Custom Printed Materials",
    "Business Card Printing",
    "Trade Show Displays",
    "Wall Decals",
    "Environmental Graphics",
    "Print Production",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: PAGE_URL,
    siteName: "Blossom Rocket",
    type: "website",
  },
};

// ─── Schema constants ─────────────────────────────────────────────────────────

const PRODUCTS = PRINT_PRODUCTS.map((p) => p.topic);

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${PAGE_URL}/#service`,
  name: "Print & Environmental Solutions",
  url: PAGE_URL,
  provider: {
    "@type": "Organization",
    name: "Blossom Rocket",
    url: "https://blossomrocket.studio",
  },
  description: META_DESCRIPTION,
  serviceType: "Print Production",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Print & Environmental Solutions",
    itemListElement: PRODUCTS.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Product", name },
    })),
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://blossomrocket.studio",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Solutions",
      item: "https://blossomrocket.studio/solutions",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Print & Environmental Solutions",
      item: PAGE_URL,
    },
  ],
};

export default function page() {
  return (
    <>
      <script
        id="schema-service"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        id="schema-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div>
        {/* ── Section 1: Hero ── */}
        <Hero
          theme="brand"
          heading={
            <>
              Branded Signage & Printed Materials,{" "}
              <em className="grad-text not-italic">Produced On Brand.</em>
            </>
          }
          body={
            <>
              Print & Environmental Solutions are the physical pieces a brand
              needs beyond merchandise: signage, displays, decals, business
              cards, and trade show materials for offices, events, and
              locations. <span className="block h-4" />
              Blossom Rocket produces them from your approved artwork, or from
              designs created by Blossom Rocket&apos;s Print & Environmental
              Design service, so every printed piece matches the rest of your
              brand.
            </>
          }
          ctaSlot={
            <CTASlots
              ctas={[
                {
                  label: "Get Your Printed Materials Produced 🚀",
                  variant: "primary",
                },
              ]}
            />
          }
        />

        {/* ── Section 2: What Blossom Rocket produces ── */}
        <SectionLayout
          id="print-environmental-products"
          theme="light"
          eyebrow="Print & Environmental Solutions"
          heading={
            <>
              Printed Materials for{" "}
              <em className="grad-text not-italic">
                Offices, Events & Locations.
              </em>
            </>
          }
          subtext="Most organizations need printed pieces alongside their merchandise: business cards for new hires, signage for a new location, a backdrop and banners for a trade show. Blossom Rocket produces those materials for business, event, and merchandise programs, so they come from the same approved brand standards as everything else instead of a different vendor each time."
          ctaSlot={
            <CTASlots
              ctas={[
                {
                  label: "Start a Print Order With Blossom Rocket",
                  variant: "primary",
                },
              ]}
            />
          }
          cols={[5, 3]}
          pageUrl={PAGE_URL}
          schemaItems={PRODUCTS.map((topic) => ({ topic }))}
        >
          <CardLinkGrid
            heading="Print & Environmental Solutions include:"
            footerText="Each piece is produced from approved logos, colors, and artwork."
            items={PRODUCTS.map((label) => ({ label }))}
          />
          <CardLinks
            label="Related solutions and guides:"
            links={[
              {
                label:
                  "Need the files designed first? Print & Environmental Design",
                href: "/services/print-and-environmental-design",
              },
              {
                label: "On-Demand Kits with personalized print",
                href: "/solutions/on-demand-kits",
              },
              {
                label: "Merchandise & Promotional Products",
                href: "/solutions/merchandise-and-promotional-products",
              },
            ]}
          />
        </SectionLayout>

        {/* ── Section 3: Design vs. production ── */}
        <SectionCardOverlayList
          id="design-or-production"
          theme="dark"
          eyebrow="Design, Production, or Both"
          heading={
            <>
              Bring Your Own Artwork,{" "}
              <em className="grad-text not-italic">or Start With Design.</em>
            </>
          }
          subtext="Print & Environmental Solutions is the production side of Blossom Rocket's print work. If your artwork is already approved, production can start from it. If the materials still need to be designed, or your current files no longer match your brand, Print & Environmental Design creates production-ready files first. Either service works on its own."
          ctas={[
            {
              label: "Explore Print & Environmental Design",
              href: "/services/print-and-environmental-design",
              variant: "primary",
            },
          ]}
          cardHeading="Use Print & Environmental Solutions when you need:"
          cardVariant="list"
          items={[
            { topic: "Business cards for new hires and growing teams" },
            { topic: "Signage for a new office, location, or facility" },
            { topic: "Displays and trade show materials for an event" },
            { topic: "Decals and wall graphics for branded spaces" },
            { topic: "Printed collateral for sales and marketing" },
            { topic: "Personalized print inside On-Demand Kits" },
          ]}
          callout={{
            heading: "One set of brand standards, in print and on product.",
            body: "Printed materials, merchandise, and digital assets follow the same approved logos and colors, so a trade show booth matches the apparel your team wears at it.",
          }}
          pageUrl={PAGE_URL}
        />

        {/* ── Section 4: What's included ── */}
        <SectionLayout
          id="print-environmental-included"
          theme="light"
          layout="stacked"
          eyebrow="What's Included"
          heading={
            <>
              <em className="grad-text not-italic">What&apos;s included</em> in
              Print & Environmental Solutions?
            </>
          }
          pageUrl={PAGE_URL}
          schemaItems={PRODUCTS.map((topic) => ({ topic }))}
          ctaSlot={
            <CTASlots
              ctas={[
                {
                  label:
                    "Talk With Blossom Rocket About Your Printed Materials",
                  variant: "primary",
                },
              ]}
            />
          }
        >
          <CardList
            heading="Print & Environmental Solutions Include:"
            items={PRINT_PRODUCTS}
          />
        </SectionLayout>

        {/* ── Section 5: FAQs ── */}
        <FAQSection groups={faqs} theme="dark" pageUrl={PAGE_URL} />
      </div>
    </>
  );
}
