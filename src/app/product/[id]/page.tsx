import type { Metadata } from "next";
import ProductPage from "./ProductPage";
import { getProductById } from "@/services/products/productsApi";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  try {
    const response = await getProductById(id);
    const product = response.data.product;

    const description = product.description
      .flatMap((block) => [
        block.title,
        block.text,
        ...block.sections.flatMap((section) => [section.title, section.text]),
      ])
      .filter((text): text is string => Boolean(text?.trim()))
      .join(" ")
      .replace(/\s+/g, " ")
      .slice(0, 160);

    return {
      title: product.name,
      description:
        description ||
        `Discover ${product.name} at E-Pharmacy. View product details and order online.`,
    };
  } catch {
    return {
      title: "Product",
      description: "Explore healthcare products and medicines at E-Pharmacy.",
    };
  }
}

export default async function Page({ params }: Props) {
  const { id } = await params;

  return <ProductPage id={id} />;
}
