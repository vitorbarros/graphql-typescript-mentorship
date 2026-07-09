export type User = {
  id: string;
  name: string;
  email: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
};

export type Order = {
  id: string;
  status: string;
  total: number;
  user: User;
  items: Array<{
    quantity: number;
    product: Product;
  }>;
};
