import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createWarehouseRequest } from "../api/warehouse";

export const useCreateWarehouse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createWarehouseRequest,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["warehouses"],
      });
    },
  });
};
