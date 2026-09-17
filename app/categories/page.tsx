import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";

export const metadata = {
  title: "Collections",
  description: "Shop NORTH FORK collections: home, outdoors, travel, apparel, and gifts.",
};

export default function CategoriesPage() {
  return (
    <Container className="py-10 md:py-16">
      <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Shop</p>
      <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight">Collections</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Five places to start — rooms of the catalog, not a wall of everything.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link key={category.id} href={`/categories/${category.slug}`} className="group block">
            <div className="relative aspect-[4/5] overflow-hidden bg-muted lg:aspect-[5/4]">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-primary-foreground">
                <h2 className="font-serif text-2xl">{category.name}</h2>
                <p className="mt-1 text-sm text-primary-foreground/85">{category.description}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.14em]">{category.productCount} pieces</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
