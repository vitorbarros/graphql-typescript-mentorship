import { GraphQLError } from 'graphql';
import { getOrderTotal, orders, products, users, type Order, type OrderItem, type OrderStatus } from './data.js';

function requireText(value: string, fieldName: string): string {
  if (value.trim() === '') {
    throw new GraphQLError(`${fieldName} is required`, { extensions: { code: 'BAD_USER_INPUT' } });
  }

  return value;
}

function requireExistingUser(userId: string): void {
  if (!users.some((user) => user.id === userId)) {
    throw new GraphQLError('User not found', { extensions: { code: 'NOT_FOUND' } });
  }
}

function requireExistingProduct(productId: string): void {
  if (!products.some((product) => product.id === productId)) {
    throw new GraphQLError('Product not found', { extensions: { code: 'NOT_FOUND' } });
  }
}

export const resolvers = {
  Query: {
    users: () => users,
    products: () => products,
    orders: () => orders,
    user: (_parent: unknown, args: { id: string }) => users.find((user) => user.id === args.id) ?? null,
    product: (_parent: unknown, args: { id: string }) => products.find((product) => product.id === args.id) ?? null,
    order: (_parent: unknown, args: { id: string }) => orders.find((order) => order.id === args.id) ?? null,
  },

  Mutation: {
    createUser: (_parent: unknown, args: { input: { name: string; email: string } }) => {
      const user = {
        id: `u-${users.length + 1}`,
        name: requireText(args.input.name, 'Name'),
        email: requireText(args.input.email, 'Email'),
      };
      users.push(user);
      return user;
    },

    createProduct: (_parent: unknown, args: { input: { name: string; price: number; stock: number } }) => {
      if (args.input.price <= 0) {
        throw new GraphQLError('Price must be greater than zero', { extensions: { code: 'BAD_USER_INPUT' } });
      }

      const product = {
        id: `p-${products.length + 1}`,
        name: requireText(args.input.name, 'Name'),
        price: args.input.price,
        stock: args.input.stock,
      };
      products.push(product);
      return product;
    },

    createOrder: (_parent: unknown, args: { input: { userId: string; items: OrderItem[] } }) => {
      requireExistingUser(args.input.userId);
      args.input.items.forEach((item) => requireExistingProduct(item.productId));

      const order: Order = {
        id: `o-${orders.length + 1}`,
        userId: args.input.userId,
        status: 'PENDING',
        items: args.input.items,
      };
      orders.push(order);
      return order;
    },

    updateOrderStatus: (_parent: unknown, args: { id: string; status: OrderStatus }) => {
      const order = orders.find((candidate) => candidate.id === args.id);

      if (!order) {
        throw new GraphQLError('Order not found', { extensions: { code: 'NOT_FOUND' } });
      }

      order.status = args.status;
      return order;
    },
  },

  User: {
    orders: (user: { id: string }) => orders.filter((order) => order.userId === user.id),
  },

  Order: {
    user: (order: Order) => users.find((user) => user.id === order.userId),
    items: (order: Order) => order.items,
    total: (order: Order) => getOrderTotal(order),
  },

  OrderItem: {
    product: (item: OrderItem) => products.find((product) => product.id === item.productId),
  },
};
