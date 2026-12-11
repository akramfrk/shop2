import { client } from "./client";
import type { CartItem, Order } from "../types";
export const createOrder = async (items: CartItem[]) =>
  (
    await client.post<Order>("/orders", {
      items: items.map(({ id, qty }) => ({ productId: id, quantity: qty })),
    })
  ).data;
export const getOrders = async () =>
  (await client.get<Order[]>("/orders")).data;
