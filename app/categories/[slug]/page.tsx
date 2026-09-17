import { notFound } from "next/navigation";
import Image from "next/image";
import { getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { categories } = await import("@/data/categories");
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Collection Not Found" };
  return {
    title: category.name,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const products = getProductsByCategory(slug);

  return (
    <>
      <div className="relative min-h-[280px] overflow-hidden bg-muted md:min-h-[360px]">
        <Image src={category.image} alt={category.name} fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-foreground/40" />
        <Container className="relative flex min-h-[280px] items-end pb-10 md:min-h-[360px]">
          <div className="max-w-xl text-primary-foreground">
            <p className="text-[11px] uppercase tracking-[0.22em]">Collection</p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight md:text-5xl">{category.name}</h1>
            <p className="mt-3 text-sm text-primary-foreground/90 md:text-base">{category.description}</p>
          </div>
        </Container>
      </div>
      <Container className="py-10 md:py-14">
        <p className="mb-8 text-sm text-muted-foreground">{products.length} products</p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </>
  );
}
