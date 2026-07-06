import { Category, MenuItem } from "@/lib/menu";
import MenuItemCard from "./MenuItemCard";

interface MenuSectionProps {
  category: Category;
  items: MenuItem[];
}

export default function MenuSection({ category, items }: MenuSectionProps) {
  const sectionId = category.toLowerCase().replace(/\s+/g, "-");

  return (
    <section id={sectionId} className="scroll-mt-20">
      {/* Category heading */}
      <div className="flex flex-col gap-2 mb-8">
        <h2 className="font-display text-3xl font-bold text-mocha-900">
          {category}
        </h2>
        <div className="w-10 h-px bg-bronze-500" />
      </div>

      {/* Items grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {items.map((item) => (
          <MenuItemCard
            key={item.name}
            item={item}
          />
        ))}
      </div>
    </section>
  );
}
