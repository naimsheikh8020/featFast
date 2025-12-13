import { api } from "../lib/axios";

export const fetchWarehouses = async () => {
  const res = await api.get("/api/warehouse/");
  return res.data;
};