import { api } from "../lib/axios";

export const getDashboard = async () => {
  const res = await api.get("/api/dashboard/");
  return res.data;
};
