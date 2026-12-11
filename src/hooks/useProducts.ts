import { useQuery } from "@tanstack/react-query";
import { getProduct, getProducts } from "../api/products";
export const useProducts = () =>
  useQuery({ queryKey: ["products"], queryFn: getProducts });
export const useProduct = (id: string) =>
  useQuery({
    queryKey: ["products", id],
    queryFn: () => getProduct(id),
    enabled: Boolean(id),
  });
