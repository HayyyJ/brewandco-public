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

function px(id: number) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800`;
}

export const menuItems: MenuItem[] = [
  // ESPRESSO
  { category: "Espresso",    name: "Espresso",             description: "Classic double ristretto shot — rich, syrupy and intense",                                          price: 3.50,  badge: "House Favorite", imageUrl: px(324028)  },
  { category: "Espresso",    name: "Cappuccino",           description: "Equal thirds of espresso, steamed milk and thick dry foam",                                         price: 4.75,  badge: "Popular",        imageUrl: px(1170659) },
  { category: "Espresso",    name: "Latte",                description: "Double espresso with generous steamed milk and a thin layer of foam",                               price: 5.50,  badge: "Popular",        imageUrl: px(312418)  },

  // GREENS
  { category: "Greens",      name: "Classic Matcha Latte", description: "Ceremonial-grade Japanese matcha whisked with steamed whole milk",                                  price: 5.75,  badge: "Popular",        imageUrl: px(1346347) },
  { category: "Greens",      name: "Golden Turmeric Latte",description: "Turmeric, ginger, cinnamon and black pepper in warm oat milk",                                     price: 5.50,  badge: "House Favorite", imageUrl: px(302899)  },
  { category: "Greens",      name: "Chamomile Honey Latte",description: "Whole chamomile steeped in steamed oat milk with raw honey",                                       price: 5.25,  badge: "Seasonal",       imageUrl: px(1638280) },

  // PASTRIES
  { category: "Pastries",    name: "Butter Croissant",     description: "Classic French lamination, made in-house daily — deeply buttery and flaky",                        price: 3.75,  badge: "Popular",        imageUrl: px(1775044) },
  { category: "Pastries",    name: "Pain au Chocolat",     description: "Single-origin 70% dark chocolate bar wrapped in laminated dough",                                  price: 4.50,  badge: "House Favorite", imageUrl: px(2067419) },
  { category: "Pastries",    name: "Almond Croissant",     description: "Twice-baked with almond frangipane and toasted flaked almonds",                                    price: 4.50,  badge: "House Favorite", imageUrl: px(1775043) },

  // SANDWICHES
  { category: "Sandwiches",  name: "Avocado & Poached Egg",description: "Smashed avocado, soft poached egg, chilli flakes and dukkah on seeded rye",                       price: 12.50, badge: "Popular",        imageUrl: px(1824353) },
  { category: "Sandwiches",  name: "Smoked Salmon Bagel",  description: "Cold-smoked salmon, whipped cream cheese, capers, dill and pickled red onion",                    price: 14.00, badge: "House Favorite", imageUrl: px(1586947) },
  { category: "Sandwiches",  name: "Caprese Focaccia",     description: "Buffalo mozzarella, heirloom tomato and house basil pesto on rosemary focaccia",                  price: 12.00, badge: "Vegetarian",     imageUrl: px(2097090) },

  // COLD DRINKS
  { category: "Cold Drinks", name: "Cold Brew",            description: "Single-origin beans steeped cold for 18 hours — smooth, low-acid and naturally sweet",            price: 5.50,  badge: "Popular",        imageUrl: px(4109743) },
  { category: "Cold Drinks", name: "Cold Brew Tonic",      description: "House cold brew poured over ice tonic with a twist of orange peel",                               price: 6.00,  badge: "New",            imageUrl: px(1194030) },
  { category: "Cold Drinks", name: "Brew Lemonade",        description: "House-pressed lemonade with rosemary syrup, fresh mint and a pinch of sea salt",                  price: 4.50,  badge: "Seasonal",       imageUrl: px(5946609) },
];

export function getPopularItems(): MenuItem[] {
  return menuItems
    .filter((item) => item.badge === "Popular" || item.badge === "House Favorite")
    .slice(0, 6);
}

export function getItemsByCategory(category: Category): MenuItem[] {
  return menuItems.filter((item) => item.category === category);
}
