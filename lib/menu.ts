export type Category =
  | "Espresso"
  | "Greens"
  | "Pastries"
  | "Sandwiches"
  | "Cold Drinks";

export type Badge =
  | "House Favorite"
  | "Popular"
  | "Seasonal"
  | "New"
  | "Vegetarian";

export interface MenuItem {
  category: Category;
  name: string;
  description: string;
  price: number;
  badge?: Badge;
  imageUrl: string;
}

export const CATEGORIES: Category[] = [
  "Espresso",
  "Greens",
  "Pastries",
  "Sandwiches",
  "Cold Drinks",
];

// Local menu images live in public/images/menu/<slug>.webp.
// Traceability back to original Pexels photo IDs (for future re-matching):
//   espresso=324028 cappuccino=1170659 latte=312418 matcha-latte=1346347
//   turmeric-latte=302899 chamomile-honey-latte=1638280 butter-croissant=1775044
//   pain-au-chocolat=2067419 almond-croissant=1775043 avocado-poached-egg=1824353
//   smoked-salmon-bagel=1586947 caprese-focaccia=2097090 cold-brew=4109743
//   cold-brew-tonic=1194030 brew-lemonade=5946609
function menuImage(slug: string) {
  return `/images/menu/${slug}.webp`;
}

export const menuItems: MenuItem[] = [
  // ESPRESSO
  { category: "Espresso",    name: "Espresso",             description: "Classic double ristretto shot — rich, syrupy and intense",                                          price: 3.50,  badge: "House Favorite", imageUrl: menuImage("espresso")  },
  { category: "Espresso",    name: "Cappuccino",           description: "Equal thirds of espresso, steamed milk and thick dry foam",                                         price: 4.75,  badge: "Popular",        imageUrl: menuImage("cappuccino") },
  { category: "Espresso",    name: "Latte",                description: "Double espresso with generous steamed milk and a thin layer of foam",                               price: 5.50,  badge: "Popular",        imageUrl: menuImage("latte")  },

  // GREENS
  { category: "Greens",      name: "Classic Matcha Latte", description: "Ceremonial-grade Japanese matcha whisked with steamed whole milk",                                  price: 5.75,  badge: "Popular",        imageUrl: menuImage("matcha-latte") },
  { category: "Greens",      name: "Golden Turmeric Latte",description: "Turmeric, ginger, cinnamon and black pepper in warm oat milk",                                     price: 5.50,  badge: "House Favorite", imageUrl: menuImage("turmeric-latte")  },
  { category: "Greens",      name: "Chamomile Honey Latte",description: "Whole chamomile steeped in steamed oat milk with raw honey",                                       price: 5.25,  badge: "Seasonal",       imageUrl: menuImage("chamomile-honey-latte") },

  // PASTRIES
  { category: "Pastries",    name: "Butter Croissant",     description: "Classic French lamination, made in-house daily — deeply buttery and flaky",                        price: 3.75,  badge: "Popular",        imageUrl: menuImage("butter-croissant") },
  { category: "Pastries",    name: "Pain au Chocolat",     description: "Single-origin 70% dark chocolate bar wrapped in laminated dough",                                  price: 4.50,  badge: "House Favorite", imageUrl: menuImage("pain-au-chocolat") },
  { category: "Pastries",    name: "Almond Croissant",     description: "Twice-baked with almond frangipane and toasted flaked almonds",                                    price: 4.50,  badge: "House Favorite", imageUrl: menuImage("almond-croissant") },

  // SANDWICHES
  { category: "Sandwiches",  name: "Avocado & Poached Egg",description: "Smashed avocado, soft poached egg, chilli flakes and dukkah on seeded rye",                       price: 12.50, badge: "Popular",        imageUrl: menuImage("avocado-poached-egg") },
  { category: "Sandwiches",  name: "Smoked Salmon Bagel",  description: "Cold-smoked salmon, whipped cream cheese, capers, dill and pickled red onion",                    price: 14.00, badge: "House Favorite", imageUrl: menuImage("smoked-salmon-bagel") },
  { category: "Sandwiches",  name: "Caprese Focaccia",     description: "Buffalo mozzarella, heirloom tomato and house basil pesto on rosemary focaccia",                  price: 12.00, badge: "Vegetarian",     imageUrl: menuImage("caprese-focaccia") },

  // COLD DRINKS
  { category: "Cold Drinks", name: "Cold Brew",            description: "Single-origin beans steeped cold for 18 hours — smooth, low-acid and naturally sweet",            price: 5.50,  badge: "Popular",        imageUrl: menuImage("cold-brew") },
  { category: "Cold Drinks", name: "Cold Brew Tonic",      description: "House cold brew poured over ice tonic with a twist of orange peel",                               price: 6.00,  badge: "New",            imageUrl: menuImage("cold-brew-tonic") },
  { category: "Cold Drinks", name: "Brew Lemonade",        description: "House-pressed lemonade with rosemary syrup, fresh mint and a pinch of sea salt",                  price: 4.50,  badge: "Seasonal",       imageUrl: menuImage("brew-lemonade") },
];

export function getPopularItems(): MenuItem[] {
  return menuItems
    .filter((item) => item.badge === "Popular" || item.badge === "House Favorite")
    .slice(0, 6);
}

export function getItemsByCategory(category: Category): MenuItem[] {
  return menuItems.filter((item) => item.category === category);
}
