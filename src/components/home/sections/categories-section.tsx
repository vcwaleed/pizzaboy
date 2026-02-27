import { MaterialIcon } from "@/components/ui/material-icon";
import { categories } from "../home-data";

export function CategoriesSection() {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between px-4">
        <h3 className="text-[2rem] font-bold">Categories</h3>
        <a href="#" className="text-lg font-semibold text-[#ee2b2b]">
          View All
        </a>
      </div>

      <div className="no-scrollbar flex gap-5 overflow-x-auto px-4">
        {categories.map((category) => (
          <div key={category.name} className="flex min-w-[72px] flex-col items-center gap-2">
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-full ${category.bgColor} ${category.iconColor}`}
            >
              <MaterialIcon name={category.icon} className="text-[1.75rem]" />
            </div>
            <span className="text-[0.95rem] font-medium">{category.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
