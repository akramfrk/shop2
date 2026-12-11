import { useQuery } from "@tanstack/react-query";
import { getStorefront } from "../api/storefront";
export const useStorefront = () =>
  useQuery({ queryKey: ["storefront"], queryFn: getStorefront });
