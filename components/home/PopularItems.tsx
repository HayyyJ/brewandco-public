import Image from "next/image";
import { getPopularItems } from "@/lib/menu";
import Badge from "@/components/ui/Badge";

export default function PopularItems() {
  const items = getPopularItems();

  return (
    <section className="bg-latte-200 py-20 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16">
        {/* Section heading */}
        <div className="flex flex-col gap-3 max-w-lg mb-12">
          <div className="flex items-center gap-2 text-bronze-500">
            <span className="w-6 h-px bg-bronze-500" />
            <span className="font-sans text-sm font-medium">From Our Kitchen</span>
          </div>
          <h2 className="leading-tight">
            <span className="block font-display text-4xl md:text-5xl font-extrabold text-mocha-900">
              Crowd
            </span>
            <span className="block font-display text-4xl md:text-5xl font-bold italic text-bronze-500">
              Favourites
            </span>
          </h2>
          <p className="font-sans text-base text-mocha-700 leading-relaxed max-w-sm">
            The cups and plates our regulars order without even looking at the menu.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <article
              key={item.name}
              className="flex flex-col bg-latte-50 rounded-2xl border border-latte-400 overflow-hidden group
                         transition-all duration-[300ms] ease-out
                         hover:shadow-[0_10px_24px_-4px_rgb(42_20_9/0.14)]"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.imageUrl}
                  alt={`${item.name} — ${item.category}`}
                  fill
                  className="object-cover object-center transition-transform duration-[400ms] ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2 p-6 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-xs font-medium tracking-wider text-bronze-500 uppercase">
                    {item.category}
                  </span>
                  {item.badge && <Badge>{item.badge}</Badge>}
                </div>
                <h3 className="font-display text-xl font-semibold text-mocha-900 leading-snug">
                  {item.name}
                </h3>
                <p className="font-sans text-sm text-mocha-700 leading-relaxed flex-1">
                  {item.description}
                </p>
                <p className="font-display text-lg font-semibold text-mocha-900 mt-2">
                  ${item.price.toFixed(2)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
