export type CategoryId = "all" | "veg" | "chicken" | "beef" | "cheese" | "spicy" | "sides";

export type Product = {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  basePrice: number;
  rating: number;
  reviews: number;
  image: string;
  category: Exclude<CategoryId, "all">;
  veg: boolean;
  spicy?: boolean;
  badge?: string;
  kcal: number;
  serves: string;
};

export const categories: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "veg", label: "Veg" },
  { id: "chicken", label: "Chicken" },
  { id: "beef", label: "Beef" },
  { id: "cheese", label: "Cheese" },
  { id: "spicy", label: "Spicy" },
  { id: "sides", label: "Sides & Drinks" },
];

// Food photography from Unsplash, served through the Next.js image
// optimizer (resized + cached) via remotePatterns in next.config.ts.
const img = (id: string) =>
  `https://images.unsplash.com/${id}?q=80&w=1200&auto=format&fit=crop`;

export const products: Product[] = [
  {
    slug: "margherita",
    name: "Margherita",
    description: "San Marzano tomato, fresh mozzarella, basil",
    longDescription:
      "Our signature slow-cooked tomato sauce, fresh mozzarella and hand-torn basil on a wood-fired, hand-tossed crust. Simple, the way it should be.",
    basePrice: 999,
    rating: 4.8,
    reviews: 412,
    image: img("photo-1574126154517-d1e0d89ef734"),
    category: "veg",
    veg: true,
    badge: "Bestseller",
    kcal: 640,
    serves: "Serves 1–2",
  },
  {
    slug: "double-pepperoni",
    name: "Double Pepperoni",
    description: "Beef pepperoni, aged mozzarella, oregano",
    longDescription:
      "Twice the beef pepperoni, layered edge to edge over aged mozzarella and our house tomato base. Crisped edges, proper pull.",
    basePrice: 1499,
    rating: 4.9,
    reviews: 386,
    image: img("photo-1513104890138-7c749659a591"),
    category: "beef",
    veg: false,
    badge: "Bestseller",
    kcal: 890,
    serves: "Serves 2–3",
  },
  {
    slug: "spicy-chicken",
    name: "Spicy Chicken",
    description: "Peri chicken, jalapeños, roasted peppers",
    longDescription:
      "Char-grilled peri chicken, jalapeños and roasted peppers over mozzarella with a chilli-honey drizzle. Heat that builds, not burns.",
    basePrice: 1399,
    rating: 4.6,
    reviews: 254,
    image: img("photo-1565299624946-b28f40a0ae38"),
    category: "spicy",
    veg: false,
    spicy: true,
    kcal: 810,
    serves: "Serves 2",
  },
  {
    slug: "meat-lovers",
    name: "Meat Lovers",
    description: "Beef pepperoni, smoked chicken, seekh chunks",
    longDescription:
      "Loaded with beef pepperoni, smoked chicken and seekh kebab chunks over bubbling mozzarella. For serious appetites only.",
    basePrice: 1799,
    rating: 4.7,
    reviews: 298,
    image: img("photo-1604382354936-07c5d9983bd3"),
    category: "beef",
    veg: false,
    kcal: 1020,
    serves: "Serves 3",
  },
  {
    slug: "bbq-chicken",
    name: "BBQ Chicken",
    description: "Smoky BBQ base, grilled chicken, red onion",
    longDescription:
      "Smoky barbecue base instead of tomato, grilled chicken strips, red onion and mozzarella, finished with a BBQ swirl.",
    basePrice: 1549,
    rating: 4.7,
    reviews: 231,
    image: img("photo-1595854341625-f33ee10dbf94"),
    category: "chicken",
    veg: false,
    kcal: 860,
    serves: "Serves 2–3",
  },
  {
    slug: "cheese-burst",
    name: "Cheese Burst",
    description: "Molten cheese core, mozzarella, cheddar",
    longDescription:
      "A molten cheese core under a blanket of mozzarella and cheddar. Cut it slow and watch it stretch.",
    basePrice: 1349,
    rating: 4.8,
    reviews: 347,
    image: img("photo-1590947132387-155cc02f3212"),
    category: "cheese",
    veg: true,
    badge: "New",
    kcal: 940,
    serves: "Serves 2",
  },
  {
    slug: "veggie-supreme",
    name: "Veggie Supreme",
    description: "Mushrooms, capsicum, olives, sweet corn",
    longDescription:
      "Mushrooms, capsicum, black olives, sweet corn and red onion over mozzarella. Fresh, crunchy, never soggy.",
    basePrice: 1199,
    rating: 4.5,
    reviews: 176,
    image: img("photo-1593560708920-61dd98c46a4e"),
    category: "veg",
    veg: true,
    kcal: 690,
    serves: "Serves 1–2",
  },
  {
    slug: "chicken-fajita",
    name: "Chicken Fajita",
    description: "Fajita chicken, capsicum, onion, lime crema",
    longDescription:
      "Fajita-spiced chicken with capsicum and onion, finished with a lime crema drizzle. A local favourite, done right.",
    basePrice: 1449,
    rating: 4.6,
    reviews: 219,
    image: img("photo-1585238342024-78d387f4a707"),
    category: "chicken",
    veg: false,
    spicy: true,
    kcal: 830,
    serves: "Serves 2",
  },
  {
    slug: "garlic-bread",
    name: "Cheesy Garlic Bread",
    description: "Wood-fired, garlic butter, mozzarella",
    longDescription:
      "Wood-fired bread brushed with garlic butter and topped with mozzarella. The side every order deserves.",
    basePrice: 449,
    rating: 4.7,
    reviews: 158,
    image: img("photo-1571407970349-bc81e7e96d47"),
    category: "sides",
    veg: true,
    kcal: 320,
    serves: "4 pieces",
  },
  {
    slug: "loaded-fries",
    name: "Loaded Fries",
    description: "Cheese sauce, chicken chunks, jalapeños",
    longDescription:
      "Crisp fries under cheese sauce, chicken chunks and jalapeños. Messy in the best way.",
    basePrice: 549,
    rating: 4.5,
    reviews: 143,
    image: img("photo-1541592106381-b31e9677c0e5"),
    category: "sides",
    veg: false,
    spicy: true,
    kcal: 480,
    serves: "Serves 1–2",
  },
  {
    slug: "cold-drink",
    name: "Soft Drink 1.5L",
    description: "Chilled, family size",
    longDescription: "A chilled 1.5L soft drink, the classic partner to a hot pizza.",
    basePrice: 220,
    rating: 4.4,
    reviews: 98,
    image: img("photo-1554866585-cd94860890b7"),
    category: "sides",
    veg: true,
    kcal: 630,
    serves: "1.5 litre",
  },
];

export const sizes = [
  { id: "S", label: "Small", inches: '9"', delta: 0 },
  { id: "M", label: "Medium", inches: '12"', delta: 300 },
  { id: "L", label: "Large", inches: '14"', delta: 550 },
] as const;

export type SizeId = (typeof sizes)[number]["id"];

export const crusts = [
  { id: "classic", label: "Classic Hand-Tossed", delta: 0, note: "Soft, chewy edge" },
  { id: "thin", label: "Thin & Crispy", delta: 0, note: "Light and crisp" },
  { id: "stuffed", label: "Cheese-Stuffed", delta: 250, note: "Mozzarella in the crust" },
  { id: "gluten-free", label: "Gluten-Free", delta: 200, note: "Made to order" },
] as const;

export type CrustId = (typeof crusts)[number]["id"];

export const toppings = [
  { id: "extra-cheese", label: "Extra Cheese", price: 180 },
  { id: "mushrooms", label: "Mushrooms", price: 120 },
  { id: "jalapenos", label: "Jalapeños", price: 100 },
  { id: "olives", label: "Black Olives", price: 140 },
  { id: "chicken", label: "Extra Chicken", price: 220 },
  { id: "pepperoni", label: "Extra Pepperoni", price: 260 },
] as const;

export type Promo = {
  code: string;
  title: string;
  description: string;
  kind: "percent" | "free-delivery" | "bogo";
  value?: number;
  cap?: number;
  minSubtotal?: number;
};

export const promos: Promo[] = [
  {
    code: "WELCOME50",
    title: "50% off your first order",
    description: "Half price on your first order, up to Rs 600 off.",
    kind: "percent",
    value: 50,
    cap: 600,
  },
  {
    code: "FREESHIP",
    title: "Free delivery",
    description: "Free delivery on orders over Rs 1,500.",
    kind: "free-delivery",
    minSubtotal: 1500,
  },
  {
    code: "BOGO",
    title: "Buy 1 Get 1 Free",
    description: "Add two medium pizzas, the cheaper one is free.",
    kind: "bogo",
  },
];

export const DELIVERY_FEE = 150;
export const FREE_DELIVERY_THRESHOLD = 2500;
export const TAX_RATE = 0.05;

export function formatPKR(value: number) {
  return `Rs ${Math.round(value).toLocaleString("en-PK")}`;
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function unitPriceFor(product: Product, size: SizeId, crust: CrustId, toppingIds: string[]) {
  if (product.category === "sides") return product.basePrice;
  const sizeDelta = sizes.find((s) => s.id === size)?.delta ?? 0;
  const crustDelta = crusts.find((c) => c.id === crust)?.delta ?? 0;
  const toppingsTotal = toppings
    .filter((t) => toppingIds.includes(t.id))
    .reduce((sum, t) => sum + t.price, 0);
  return product.basePrice + sizeDelta + crustDelta + toppingsTotal;
}
