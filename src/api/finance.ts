import { api } from "../lib/axios";

export const getPartnerFinance = async () => {
  const res = await api.get("/api/partner/finance/");
  return res.data;
};