import Link from "next/link";
import { MaterialIcon } from "@/components/ui/material-icon";
import { products } from "../home-data";

export function PopularSection() {
  return (
    <section className="px-4 pb-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[2rem] font-bold">Popular Near You</h3>
        <a href="#" className="text-lg font-semibold text-[#ee2b2b]">
          See More
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {products.map((product) => (
          <article key={product.name} className="flex flex-col rounded-3xl bg-white p-3 shadow-sm">
            <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-2xl">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 shadow-sm">
                <MaterialIcon name="star" className="fill-1 text-[9px] text-yellow-500" />
                <span className="text-[10px] font-bold leading-none">{product.rating}</span>
              </div>
            </div>

            <h4 className="truncate text-[1.25rem] font-bold leading-tight">{product.name}</h4>
            <p className="mb-2 truncate text-[0.78rem] text-slate-500">{product.description}</p>

            <div className="mt-auto flex items-center justify-between">
              <span className="text-[1.65rem] font-bold text-[#ee2b2b]">{product.price}</span>
              <Link
                href={`/pizza/${product.slug}`}
                aria-label={`Add ${product.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ee2b2b] text-white transition-colors hover:bg-[#da2020]"
              >
                <MaterialIcon name="add" className="text-xl" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
