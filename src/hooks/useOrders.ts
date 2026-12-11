import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createOrder, getOrders } from "../api/orders";
export const useOrders = (enabled = true) =>
  useQuery({ queryKey: ["orders"], queryFn: getOrders, enabled });
export const useCreateOrder = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createOrder,
    onSuccess: async () => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["orders"] }),
        qc.invalidateQueries({ queryKey: ["products"] }),
      ]);
    },
    onError: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
};
