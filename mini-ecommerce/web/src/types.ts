export type User = {
  id: string;
  name: string;
  email: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

export type Order = {
  id: string;
  status: 'PENDING' | 'PAID' | 'SHIPPED' | 'CANCELLED';
  total: number;
  user: User;
  items: Array<{ quantity: number; product: Product }>;
};

export type DashboardData = {
  users: User[];
  products: Product[];
  orders: Order[];
};
