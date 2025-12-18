export interface OrdersInfoResponse {
  new: number;
  packaging: number;
  shipping: number;
}

export type StatusSlug =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type Order = {
  id: string;
  date: string;
  customer: string;
  product: string;
  price: string;
  status: StatusSlug;
  tracking: string | null;
};
