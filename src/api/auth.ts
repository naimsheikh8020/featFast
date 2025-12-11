import { api } from "../lib/axios";

export const loginRequest = async (data: { email: string; password: string }) => {
  const res = await api.post("/api/users/login/", data);
  return res.data; // backend returns { user, access, refresh }
};
