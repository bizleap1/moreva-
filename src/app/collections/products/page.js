import { Suspense } from "react";
import ShopCatalog from "@/components/ShopCatalog";
import { products } from "@/data/products";

export const metadata = {
  title: "Shop MOREVA",
  description:
    "Pure moringa. Thoughtfully made for your everyday routine. Moringa leaf powder, tablets and bundles from MOREVA's own farm.",
  alternates: { canonical: "/collections/products" },
};

export default async function Shop({ searchParams }) {
  const params = await searchParams;
  const initialCategory =
    typeof params?.category === "string" ? params.category : "all";

  return (
    <Suspense fallback={null}>
      <ShopCatalog products={products} initialCategory={initialCategory} />
    </Suspense>
  );
}
