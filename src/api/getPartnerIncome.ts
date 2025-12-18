import { api } from "../lib/axios";

const LIMIT = 5;

export const getPartnerIncome = async (page: number) => {
  const res = await api.get(
    `/api/partner/income/?page=${page}&limit=${LIMIT}`
  );
  return res.data;
};
