"use client";

import { useMemo } from "react";
import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";

export function BestSellers() {
  const products = useMemo(() => {
    const list = getProductsBySlugs(homepageBestsellerSlugs);
    const day = Math.floor(Date.now() / 86_400_000);
    const offset = day % Math.max(list.length, 1);
    return [...list.slice(offset), ...list.slice(0, offset)];
  }, []);

  return (
    <section className="py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="Often chosen"
          title="Best sellers"
          viewMoreLink="/best-sellers"
        />
        <Carousel slidesToShow={4} className="px-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
