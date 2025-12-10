export type ChannelType = "online" | "local";

export type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  stock: number;
  shop: ChannelType[];
  isActive: boolean;
};

export const initialProducts: Product[] = [
  {
    id: 1,
    name: "Nike Air Max 270",
    brand: "Nike",
    category: "Sport",
    price: 159.99,
    stock: 20,
    shop: ["online", "local"],
    isActive: true,
  },
  {
    id: 9,
    name: "Nike Air Max 270",
    brand: "Nike",
    category: "Sport",
    price: 159.99,
    stock: 20,
    shop: ["online", "local"],
    isActive: true,
  },
  {
    id: 10,
    name: "Nike Air Max 270",
    brand: "Nike",
    category: "Sport",
    price: 159.99,
    stock: 20,
    shop: ["online", "local"],
    isActive: true,
  },
  {
    id: 11,
    name: "Nike Air Max 270",
    brand: "Nike",
    category: "Sport",
    price: 159.99,
    stock: 20,
    shop: ["online", "local"],
    isActive: true,
  },
  {
    id: 2,
    name: "Adidas Ultraboost 22",
    brand: "Adidas",
    category: "Lauf",
    price: 179.99,
    stock: 8,
    shop: ["online"],
    isActive: false,
  },
  {
    id: 3,
    name: "New Balance 990v5",
    brand: "New Balance",
    category: "Alltag",
    price: 199.99,
    stock: 12,
    shop: ["local"],
    isActive: true,
  },
  {
    id: 4,
    name: "New Balance 990v5",
    brand: "New Balance",
    category: "Alltag",
    price: 199.99,
    stock: 12,
    shop: ["local"],
    isActive: true,
  },
  {
    id: 5,
    name: "Naim Balance 990v5",
    brand: "New Balance",
    category: "Alltag",
    price: 199.99,
    stock: 12,
    shop: ["local"],
    isActive: true,
  },
];
