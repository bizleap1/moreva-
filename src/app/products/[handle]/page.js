import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { fullName, getProduct, products } from "@/data/products";
import { site } from "@/data/site";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ handle: p.handle }));

export async function generateMetadata({ params }) {
  const p = getProduct((await params).handle);
  if (!p) return {};
  return {
    title: fullName(p),
    description: `${p.line} Grown and packed by MOREVA in Vidisha, Madhya Pradesh.`,
    alternates: { canonical: `/products/${p.handle}` },
  };
}

export default async function ProductPage({ params }) {
  const p = getProduct((await params).handle);
  if (!p) notFound();

  const related = products.filter((item) => item.handle !== p.handle).slice(0, 3);

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `MOREVA ${fullName(p)}`,
    description: p.line,
    image: p.packs.map((n) => `${site.url}/images/${n}.webp`),
    brand: { "@type": "Brand", name: "MOREVA" },
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: "INR",
      url: `${site.url}/products/${p.handle}`,
    },
  };

  return (
    <>
      <ProductDetail product={p} related={related} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
    </>
  );
}
