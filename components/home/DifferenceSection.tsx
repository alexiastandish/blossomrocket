import { CTASlots } from "@/components/CTASlot";
import ProductImage from "@/components/products/ProductImage";
import { CardCallout, SectionLayout } from "@/components/section";
import CardLinks from "@/components/section/CardLinks";
import { differenceImage } from "@/data/homeProductImages";

export default function DifferenceSection({ pageUrl }: { pageUrl: string }) {
  return (
    <SectionLayout
      id="home--the-blossom-rocket-difference"
      theme="brandSoft"
      eyebrow="The Blossom Rocket Difference"
      cols={[3, 5]}
      ctaSlot={
        <CTASlots
          theme="neutral"
          ctas={[
            {
              label: "Explore Company Stores",
              href: "/solutions/company-stores",
              variant: "primary",
            },
            {
              label: "Get In Touch",
              variant: "outline",
            },
          ]}
        />
      }
      heading={
        <>
          Not a Promo Distributor.{" "}
          <em className="grad-text not-italic">Not a Design Agency.</em>
        </>
      }
      subtext="Traditional promotional product distributors sell merchandise order by order, with minimums and upfront inventory. Creative agencies stop at logos and guidelines. Blossom Rocket runs the ordering environment itself, so what's “approved” actually ships. That matters because a brand only stays consistent when the people ordering merchandise can't choose an unapproved version."
      schemaItems={[
        { topic: "Centralized Ordering" },
        { topic: "Nothing to Stock" },
        { topic: "Always On-Brand" },
      ]}
      pageUrl={pageUrl}
    >
      <div>
        <ProductImage
          slot={differenceImage}
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="aspect-video rounded-[20px]"
        />
      </div>
      <CardCallout
        heading="One Place to Order."
        body="Every team, department, and location orders from the same approved catalog — so admin work and vendor back-and-forth disappear."
      />
      <CardCallout
        heading="Nothing to Stock."
        body="Products are made after you order, one at a time or thousands — no minimums, no inventory to buy or store, typically shipped in 2–5 business days, according to SplashBrands."
      />
      <CardCallout
        heading="Always On-Brand."
        body="Only approved logos, colors, and products make it into the catalog, so there's nothing for anyone to get wrong."
      />
      <CardCallout
        heading="Powered Through SplashBrands."
        body="Blossom Rocket configures the brand and supports your team; SplashBrands' platform and in-house production make the on-demand speed possible."
      />
      <CardLinks
        label="See how it fits your organization:"
        links={[
          {
            label: "Company stores for your industry",
            href: "/industries",
          },
          {
            label: "About Blossom Rocket and founder Alexia Standish",
            href: "/about",
          },
        ]}
      />
    </SectionLayout>
  );
}
