export type Product = {
  _id: string;
  name: string;
  title?: string;
  description: string;
  price: number;
  currency?: string;
  category: string;
  imageUrl?: string;
  image?: string;
  images?: string[];
  stock: number;
  rating?: { rate: number; count: number };
};
export type CartItem = {
  id: string;
  title: string;
  price: number;
  image: string;
  qty: number;
  stock: number;
};
export type Order = {
  _id: string;
  status: string;
  currency: string;
  total: number;
  createdAt: string;
  items: Array<{
    productId: string;
    title: string;
    image: string;
    price: number;
    quantity: number;
  }>;
};
export type StoreLink = { label: string; href: string };
export type StorefrontConfig = {
  brand: { name: string; descriptor: string };
  announcement: string;
  currency: string;
  sections: { shop: string; collections: string; story: string };
  cart: { shippingLabel: string; shippingMessage: string };
  navigation: StoreLink[];
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    actionLabel: string;
    actionHref: string;
    noteTitle: string;
    note: string;
  };
  benefits: Array<{ icon: string; title: string; copy: string }>;
  collectionsHeading: { eyebrow: string; title: string };
  productsHeading: { eyebrow: string; title: string; description: string };
  collections: Array<{
    category: string;
    title: string;
    note: string;
    image: string;
  }>;
  sorting: Array<{ value: string; label: string }>;
  story: { eyebrow: string; title: string; description: string };
  login: { image: string; eyebrow: string; note: string };
  productBadge: string;
  footer: {
    description: string;
    groups: Array<{ title: string; links: StoreLink[] }>;
  };
};
export const productTitle = (product: Product) => product.title ?? product.name;
export const productImages = (product: Product) => {
  const images = product.images?.filter(Boolean) ?? [];
  if (images.length) return [...new Set(images)];
  const legacyImage = product.image ?? product.imageUrl;
  return legacyImage ? [legacyImage] : [];
};
