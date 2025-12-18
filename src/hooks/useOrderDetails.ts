import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchOrders, updateOrderStatus } from "../api/orderDetails";
import type { StatusSlug, Order } from "../types/StatusSlug";

export const useOrderDetails = (page: number = 1) => {
  const queryClient = useQueryClient();

  const ordersQuery = useQuery({
    queryKey: ["bestellungen", page],
    queryFn: () => fetchOrders(page),
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: StatusSlug }) =>
      updateOrderStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bestellungen", page] });
    },
  });

  const orders: Order[] =
    ordersQuery.data?.results?.map((o: any) => ({
      id: o.order_id,
      date: new Date(o.created_at).toLocaleDateString(),
      customer: o.customer,
      product: o.product,
      price: `$${o.price}`,
      status: o.status,
      tracking: o.tracking,
      raw: o,
    })) ?? [];

  return {
    orders,
    isLoading: ordersQuery.isLoading,
    isError: ordersQuery.isError,
    updateStatus: statusMutation.mutate,
    isUpdating: statusMutation.isPending,
    updateError: (statusMutation.error as any)?.response?.data?.detail ?? null,
    hasNextPage: Boolean(ordersQuery.data?.next),
    hasPrevPage: Boolean(ordersQuery.data?.previous),
    totalCount: ordersQuery.data?.count ?? 0,
  };
};