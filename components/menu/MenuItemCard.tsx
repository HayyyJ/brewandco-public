import Image from "next/image";
import { MenuItem } from "@/lib/menu";
import Badge from "@/components/ui/Badge";

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <article className="flex flex-col bg-latte-50 rounded-2xl border border-latte-400 overflow-hidden group transition-all duration-[300ms] ease-out hover:shadow-[0_10px_24px_-4px_rgb(42_20_9/0.14)]">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.imageUrl}
          alt={item.name}
          fill
          className="object-cover object-center transition-transform duration-[400ms] ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-2 p-5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-mocha-900 leading-snug">
            {item.name}
          </h3>
          {item.badge && <Badge className="flex-shrink-0">{item.badge}</Badge>}
        </div>
        <p className="font-sans text-xs text-mocha-600 leading-relaxed flex-1">
          {item.description}
        </p>
        <p className="font-display text-base font-semibold text-mocha-900 mt-1">
          ${item.price.toFixed(2)}
        </p>
      </div>
    </article>
  );
}
