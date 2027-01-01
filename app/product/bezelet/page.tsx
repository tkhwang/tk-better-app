import type { Metadata } from "next";
import ProductHero from "@/components/product/product-hero";
import ProductStrip from "@/components/product/product-strip";
import ProductPlate from "@/components/product/product-plate";
import ProductFeatures from "@/components/product/product-features";
import ProductReference from "@/components/product/product-reference";
import ProductInstall from "@/components/product/product-install";
import ProductCTA from "@/components/product/product-cta";
import {
  BezeletDragMock,
  BezeletPlaceMock,
  BezeletSearchMock,
  BezeletTapeMock,
} from "@/components/product/mocks/bezelet-mocks";
import { PRODUCTS } from "@/const/products";
import { getRepoStats, resolveFacts } from "@/lib/github";

const product = PRODUCTS.bezelet;

export const metadata: Metadata = {
  title: "Bezelet — your folders, one hover away",
  description:
    "A small tape at the edge of your Mac screen with your folder behind it. Hover to open, drag files out or in, move away and it hides again.",
};

export default async function BezeletProductPage() {
  const stats = await getRepoStats(product.repo);

  return (
    <main>
      <ProductHero product={product} />
      <ProductPlate product={product} />
      <ProductStrip slug={product.slug} values={resolveFacts(product.facts, stats)} />
      <ProductFeatures
        slug={product.slug}
        visuals={[
          <BezeletTapeMock key="tape" />,
          <BezeletDragMock key="drag" />,
          <BezeletSearchMock key="search" />,
          <BezeletPlaceMock key="place" />,
        ]}
      />
      <ProductReference slug={product.slug} />
      <ProductInstall product={product} />
      <ProductCTA product={product} />
    </main>
  );
}
