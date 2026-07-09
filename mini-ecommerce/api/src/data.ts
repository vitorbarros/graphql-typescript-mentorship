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

export type OrderStatus = 'PENDING' | 'PAID' | 'SHIPPED' | 'CANCELLED';

export type OrderItem = {
  productId: string;
  quantity: number;
};

export type Order = {
  id: string;
  userId: string;
  status: OrderStatus;
  items: OrderItem[];
};

export const users: User[] = [
  { id: 'u-1', name: 'Ana Silva', email: 'ana@example.com' },
  { id: 'u-2', name: 'John Doe', email: 'john@example.com' },
];

export const products: Product[] = [
  { id: 'p-1', name: 'Keyboard', price: 89.9, stock: 12 },
  { id: 'p-2', name: 'Mouse', price: 39.9, stock: 30 },
  { id: 'p-3', name: 'USB-C Hub', price: 59.9, stock: 8 },
];

export const orders: Order[] = [
  {
    id: 'o-1',
    userId: 'u-1',
    status: 'PENDING',
    items: [
      { productId: 'p-1', quantity: 1 },
      { productId: 'p-2', quantity: 2 },
    ],
  },
];

export function getOrderTotal(order: Order): number {
  return order.items.reduce((total, item) => {
    const product = products.find((candidate) => candidate.id === item.productId);
    return total + (product?.price ?? 0) * item.quantity;
  }, 0);
}
