// src/hooks/usePartnerFinance.ts
import { useQuery } from "@tanstack/react-query";
import { getPartnerFinance } from "../api/finance";
import type { PartnerFinanceResponse } from "../types/finance";

export const usePartnerFinance = () => {
  return useQuery<PartnerFinanceResponse>({
    queryKey: ["partner-finance"],
    queryFn: getPartnerFinance,
  });
};
