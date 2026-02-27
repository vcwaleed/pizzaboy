import { notFound } from "next/navigation";
import { getProductBySlug } from "@/components/home/home-data";
import { PizzaDetailView } from "@/components/pizza-detail/pizza-detail-view";

type PizzaDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PizzaDetailPage({ params }: PizzaDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="flex min-h-[100dvh] justify-center bg-[#f8f6f6]">
      <PizzaDetailView product={product} />
    </div>
  );
}
