export const ROUTES = {
  home: "/",
  login: "/login",
  profile: "/profile",
  orders: "/orders",
  cart: "/cart",
  productPattern: "/product/:id",
  product: (id: string) => `/product/${id}`,
} as const;
