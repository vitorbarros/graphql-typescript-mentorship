import { GraphQLError } from 'graphql';
import { getOrderTotal, orders, products, users, type Order, type OrderItem, type OrderStatus } from './data.js';

export type GraphQLContext = {
  currentUser: { id: string; role: 'admin' | 'user' } | null;
};

type CreateUserInput = {
  input: {
    name: string;
    email: string;
  };
};

type CreateProductInput = {
  input: {
    name: string;
    price: number;
  };
};

type CreateOrderInput = {
  input: {
    userId: string;
    items: Array<{ productId: string; quantity: number }>;
  };
};

function requireAdmin(context: GraphQLContext): void {
  if (context.currentUser?.role !== 'admin') {
    throw new GraphQLError('Unauthorized', {
      extensions: { code: 'UNAUTHORIZED' },
    });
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
    createUser: (_parent: unknown, args: CreateUserInput) => {
      const user = {
        id: `u-${users.length + 1}`,
        name: args.input.name,
        email: args.input.email,
      };
      users.push(user);
      return user;
    },

    createProduct: (_parent: unknown, args: CreateProductInput, context: GraphQLContext) => {
      // This resolver is protected so the developer can see context-based authorization.
      requireAdmin(context);

      const product = {
        id: `p-${products.length + 1}`,
        name: args.input.name,
        price: args.input.price,
      };
      products.push(product);
      return product;
    },

    createOrder: (_parent: unknown, args: CreateOrderInput) => {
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
        throw new GraphQLError('Order not found', {
          extensions: { code: 'NOT_FOUND' },
        });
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
