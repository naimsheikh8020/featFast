// import { api } from "../lib/axios";
// import type { StatusSlug } from "../types/StatusSlug";


// export const getOrderList = async () => {
//   const res = await api.get("/api/orders/?limit=5");
//   return res.data.results;
// };

// export const updateOrderStatus = async (
//   orderId: string,
//   status: StatusSlug
// ) => {
//   await api.patch(`/api/orders/${orderId}/`, { status });
// };
import { api } from "../lib/axios";
import type { StatusSlug } from "../types/StatusSlug";

export const fetchOrders = async (page: number) => {
  try {
    const res = await api.get(`/api/orders/?page=${page}`);
    return res.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      return {
        results: [],
        count: 0,
        next: null,
        previous: null,
      };
    }
    throw error;
  }
};

export const updateOrderStatus = async (id: number, status: StatusSlug) => {
  await api.patch(`/api/orders/${id}/`, { status });}