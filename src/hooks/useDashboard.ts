import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "../api/dashboard";
import type { DashboardResponse } from "../types/dashboard-api";

export const useDashboard = () => {
  return useQuery<DashboardResponse>({
    queryKey: ["dashboard"],
    queryFn: getDashboard,
  });
};
