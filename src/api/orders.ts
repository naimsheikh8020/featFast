import { api } from "../lib/axios";

export const getOrdersInfo = async () => {
  const res = await api.get("/api/orders/info/");
  return res.data;
};
