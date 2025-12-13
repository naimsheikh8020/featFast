import { useQuery } from "@tanstack/react-query";
import { getOrdersInfo } from "../api/orders";
import type { OrdersInfoResponse } from "../types/orders";

export const useOrdersInfo = () => {
  return useQuery<OrdersInfoResponse>({
    queryKey: ["orders-info"],
    queryFn: getOrdersInfo,
  });
};
