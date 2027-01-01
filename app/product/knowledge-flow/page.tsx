import type { Metadata } from "next";
import ProductHero from "@/components/product/product-hero";
import ProductStrip from "@/components/product/product-strip";
import ProductPlate from "@/components/product/product-plate";
import ProductFeatures from "@/components/product/product-features";
import ProductReference from "@/components/product/product-reference";
import ProductInstall from "@/components/product/product-install";
import ProductCTA from "@/components/product/product-cta";
import {
  KnowledgeNoteMock,
  KnowledgeOnceMock,
  KnowledgePapersMock,
  KnowledgePrivacyMock,
} from "@/components/product/mocks/knowledge-flow-mocks";
import { PRODUCTS } from "@/const/products";
import { getRepoStats, resolveFacts } from "@/lib/github";

const product = PRODUCTS["knowledge-flow"];

export const metadata: Metadata = {
  title: "Knowledge Flow — saved links become Obsidian notes",
  description:
    "An Obsidian plugin that turns links saved in your Todoist Inbox into notes, and sends the PDFs of papers on to Calibre and Notability. Todoist is never changed.",
};

export default async function KnowledgeFlowProductPage() {
  const stats = await getRepoStats(product.repo);

  return (
    <main>
      <ProductHero product={product} />
      <ProductPlate product={product} />
      <ProductStrip slug={product.slug} values={resolveFacts(product.facts, stats)} />
      <ProductFeatures
        slug={product.slug}
        visuals={[
          <KnowledgeNoteMock key="note" />,
          <KnowledgePapersMock key="papers" />,
          <KnowledgeOnceMock key="once" />,
          <KnowledgePrivacyMock key="privacy" />,
        ]}
      />
      <ProductReference slug={product.slug} />
      <ProductInstall product={product} />
      <ProductCTA product={product} />
    </main>
  );
}
