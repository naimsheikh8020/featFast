import { api } from "../lib/axios";

export const fetchWarehouses = async () => {
  const res = await api.get("/api/warehouse/");
  return res.data;
};

export const createWarehouseRequest = async (data: {
  name: string;
  address: string;
}) => {
  const res = await api.post("/api/warehouse/", {
    name: data.name,
    address: data.address,
  });

  return res.data;
};
