import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "About",
  description: company.description,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={company.displayName}
        description="A shop for the way a house is actually lived in — and for the days spent away from it."
        breadcrumbs={[{ label: "About" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted md:aspect-[4/3]">
            <Image src="/banners/about.jpg" alt={`About ${company.displayName}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="The approach">
            <p>
              {company.displayName} is a small catalog of things meant to be used: plates that stack,
              bags that take a weekend, layers that work outside the house. We look for objects with
              a plain kind of quality — useful at home, useful on the road, and easy to live with for a long time.
            </p>
            <p className="mt-4">
              The shop is not a marketplace of everything. It is a selection spanning home, outdoors,
              travel, apparel, and gifts, gathered so a weekend table, a garden path, and a packed bag
              can be thought of in the same place.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "Utility first", desc: "Pieces chosen because they earn a place in a cupboard, a coat closet, or a daypack." },
            { title: "A quieter catalog", desc: "Fewer products, more care. If it does not belong, it does not go on the shelf." },
            { title: "Weekend living", desc: "Home, outdoors, and travel, treated as one way of moving through the week." },
          ].map(({ title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <h3 className="font-serif text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="From the shop" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 6).map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
