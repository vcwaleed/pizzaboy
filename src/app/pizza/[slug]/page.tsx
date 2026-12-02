import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/menu";
import { PizzaDetailView } from "@/components/pizza-detail/pizza-detail-view";

export default async function PizzaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <PizzaDetailView product={product} />;
}
