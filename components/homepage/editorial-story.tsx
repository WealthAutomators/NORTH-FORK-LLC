"use client";

import Image from "next/image";
import Link from "next/link";
import { editorialStory } from "@/data/homepage";
import { getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function EditorialStory() {
  const featured = getProductBySlug(editorialStory.featuredSlug);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted sm:aspect-[5/4] lg:col-span-7 lg:aspect-auto lg:min-h-[640px]">
            <Image
              src={editorialStory.image}
              alt={editorialStory.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <div className="lg:col-span-5 lg:pt-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              {editorialStory.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight md:text-5xl">
              {editorialStory.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{editorialStory.description}</p>
            <Button asChild size="lg" className="mt-8">
              <Link href={editorialStory.ctaLink}>{editorialStory.ctaText}</Link>
            </Button>
            <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden bg-muted sm:block">
              <Image
                src={editorialStory.secondaryImage}
                alt="A country road through open hills"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            {featured && (
              <Link href={`/product/${featured.slug}`} className="mt-8 flex gap-4 border-t border-border pt-6">
                <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-muted">
                  <Image src={featured.images[0]} alt={featured.name} fill className="object-cover" sizes="80px" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">From the story</p>
                  <p className="mt-1 font-medium">{featured.name}</p>
                  <p className="text-sm text-muted-foreground">{featured.shortDescription}</p>
                  <p className="mt-1 text-sm">{formatPrice(featured.salePrice ?? featured.price)}</p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
