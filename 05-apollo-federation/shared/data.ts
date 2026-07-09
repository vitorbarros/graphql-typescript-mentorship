export const users = [
  { id: 'u-1', name: 'Ana Silva', email: 'ana@example.com' },
  { id: 'u-2', name: 'John Doe', email: 'john@example.com' },
];

export const products = [
  { id: 'p-1', name: 'Keyboard', price: 89.9 },
  { id: 'p-2', name: 'Mouse', price: 39.9 },
];

export const orders = [
  {
    id: 'o-1',
    userId: 'u-1',
    productIds: ['p-1', 'p-2'],
    total: 169.7,
  },
];
