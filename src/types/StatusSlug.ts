
  

export type StatusSlug = "pending" | "confirmed" | "packaging" | "shipped" | "delivered";

export interface Order {
  id: string;
  date: string;
  customer: string;
  product: string;
  price: string;
  status: StatusSlug;
  tracking: string;
  raw: any;
}