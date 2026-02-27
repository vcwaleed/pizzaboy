export type Offer = {
  tag: string;
  title: string;
  description: string;
  cta: string;
  image: string;
  background: string;
  ctaClass: string;
};

export type Category = {
  name: string;
  icon: string;
  iconColor: string;
  bgColor: string;
};

export type Product = {
  slug: string;
  name: string;
  description: string;
  longDescription: string;
  price: string;
  basePrice: number;
  rating: string;
  reviews: string;
  image: string;
  badge?: string;
};

export const offers: Offer[] = [
  {
    tag: "Limited Time",
    title: "50% OFF",
    description: "On your first order today!",
    cta: "Order Now",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAEyMP6jENJePemA3v_s71EZiMHqQUR3uQtMiPUk7lkwr7tamCq0hXjw8HIZjKpKsKHGQRWFd7tzQyvwuGKXJdEE25mKQmrvxHOb9YqyD7LC0bcuE7K0krmv05S5CwIBHTdyTAEU39jq7GMpP3n9xQgRLXYC5IHTGzSnliVONLFrastX9tUoxKMzfJh3vbwPilwmQ6rmCzHqvvomXQnKSdz4Esbyc_C7_KGyIl4sYmj1M5zhWwkQopqP12hkLzQJ6L2qJiM-Y0nkn8",
    background: "bg-[#ee2b2b]",
    ctaClass: "bg-white text-[#ee2b2b]",
  },
  {
    tag: "New Arrival",
    title: "Cheese Burst",
    description: "Loaded with extra mozzarella",
    cta: "Explore",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDTEfZH5UY_T5_4E_GPCa5w0atMav_c9ukVsdU4LJ4r5nTnr9LMe_Dl5NptFDgHllp75DwdKFDLaQBHHHmgCfVII540ZRByILIaMUGKfC1mePOvMmPiyMe4nmypFuFFzVduPOGyM2XnEbgwjlT3UEoUT1gXG0JRq4hS8GXazo6hhH41m0kO46eyRsRbnvxdECYsjlxw02tgOJ89CP3PojXIoWc3TIuajMrkIRCaaS_ndNcArskEJmypBSBBNVBBZi1n2pq7Je9a6DU",
    background: "bg-slate-900",
    ctaClass: "bg-[#ee2b2b] text-white",
  },
];

export const categories: Category[] = [
  { name: "Veg", icon: "eco", iconColor: "text-green-600", bgColor: "bg-green-100" },
  { name: "Non-Veg", icon: "kebab_dining", iconColor: "text-red-600", bgColor: "bg-red-100" },
  { name: "Cheese", icon: "chess", iconColor: "text-orange-600", bgColor: "bg-orange-100" },
  {
    name: "Spicy",
    icon: "local_fire_department",
    iconColor: "text-amber-600",
    bgColor: "bg-amber-100",
  },
  { name: "Combos", icon: "layers", iconColor: "text-blue-600", bgColor: "bg-blue-100" },
];

export const products: Product[] = [
  {
    slug: "margherita-pizza",
    name: "Margherita Pizza",
    description: "Classic tomato and basil",
    longDescription:
      "A classic favorite topped with fresh basil, mozzarella cheese, and our signature slow-cooked tomato sauce on a hand-tossed artisan crust.",
    price: "$12.99",
    basePrice: 12.99,
    rating: "4.8",
    reviews: "120+ reviews",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAtkPD6zIaohjwx7Hkz8QfOg57QmRI-n0Ldy6ODK1F7HOguXhWT_ohqEmy-jtkvxGtyvwlEfAdrh56LI7uA8fal3GOQ2cv4dhqKuJJ4-R4C0C1_HWnhtTMSxLtszjDKAX39IbvNiaf_7AbxKg5HpRMtFgRCanC_ctHGj9IvU1Ys782r8bJOBTzPWRfoNjIA8Ke1j0XufN4mYknCFNszEsA9zT6S9tNUfoxvzB8fOa36Bwc4KcGJag8Digs09IBVLi8SgKrv1CigXWE",
    badge: "Best Seller",
  },
  {
    slug: "spicy-chicken",
    name: "Spicy Chicken",
    description: "Bold flavor with spice",
    longDescription:
      "A bold flavor profile with spicy chicken, roasted peppers, and creamy mozzarella layered over rich tomato sauce.",
    price: "$15.50",
    basePrice: 15.5,
    rating: "4.6",
    reviews: "95+ reviews",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCT0cwXWJlvQlHC3BGsmYZgDG7CXBQ2GZhpMygwWG6BPxeLGw_qvW1Oc5Jo8fpKRTb6lNBlrwAvYBrNu9nyHJQeUZ4HnoJZHPCBBHHoLeg6CJyYYvTnpFINLFknsV1mq6PyqYnHpzNYTNfEab1XLrNZJ-PVNGKPIA_YrRT5DReIaM9PNgkqyOIAYaeYu2lwP5l6LXicad4QPhWxJLCxmznefVD-jztIbEssmhcZ0VBeBhX46F1rS6vvGgvGvd-tC8PM6TBDXtGlfmE",
  },
  {
    slug: "meat-lovers",
    name: "Meat Lovers",
    description: "Bacon, ham & pepperoni",
    longDescription:
      "Loaded with bacon, ham, and pepperoni over a house tomato base with bubbling mozzarella and herbs.",
    price: "$18.99",
    basePrice: 18.99,
    rating: "4.9",
    reviews: "140+ reviews",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC5eC7OEEPwpFGIao_PfnB-i4TU1K_tfJckLsYPHx-VVYgioKgcjBO594Cln5oX5SIoCK4r8vDYljbcxu2mjeoGnSBbc_6eEn4_xamsRwk4kJCySqTwkZPe9GCP0j1kXkpr2iyVCUNCA7Hdwo5RwbbJznlheLbbhsc65e-V89lw9JqGOIedc33L45oIzuhD81qrMnWFVY0faILTq3mE5swWblGS77sX0szNQj7u2bLQpFarFrujioTBAZABaEHFkG29AAMtmc481no",
  },
  {
    slug: "double-pepperoni",
    name: "Double Pepperoni",
    description: "Twice the pepperoni fun",
    longDescription:
      "Twice the pepperoni with aged mozzarella and our signature sauce on a crisp-yet-chewy artisan crust.",
    price: "$14.25",
    basePrice: 14.25,
    rating: "4.7",
    reviews: "110+ reviews",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC9fPbLYVPlbg_bnEBsC0Q3lC3no6IqqQM27xOJB4JO0nYSJB_6RtvX3TfWAjx0_H9ZNt0MvTekJy4HfyHgACPJMpgFzGldUsPxBS4wOLhOR-3qaiRlVj8uEMg3CVwAu86VRXiWCAX6VLBNPl8HEHbUF-OiuADfN4plJURBqteXPmPM7kRYVnV2TwVJ713IykmoVnh1w0m1lEcYZNdzAeiIkEzb95x00Ya5XI4pAZvKhHyt2L98fcKzdA6lQzhMUeFD9WGgmdvzHEo",
    badge: "Best Seller",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
