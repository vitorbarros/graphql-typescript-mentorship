export const typeDefs = `#graphql
  enum OrderStatus {
    PENDING
    PAID
    SHIPPED
    CANCELLED
  }

  type User {
    id: ID!
    name: String!
    email: String!
    orders: [Order!]!
  }

  type Product {
    id: ID!
    name: String!
    price: Float!
    stock: Int!
  }

  type OrderItem {
    product: Product!
    quantity: Int!
  }

  type Order {
    id: ID!
    user: User!
    items: [OrderItem!]!
    total: Float!
    status: OrderStatus!
  }

  input CreateUserInput {
    name: String!
    email: String!
  }

  input CreateProductInput {
    name: String!
    price: Float!
    stock: Int!
  }

  input CreateOrderItemInput {
    productId: ID!
    quantity: Int!
  }

  input CreateOrderInput {
    userId: ID!
    items: [CreateOrderItemInput!]!
  }

  type Query {
    users: [User!]!
    products: [Product!]!
    orders: [Order!]!
    user(id: ID!): User
    product(id: ID!): Product
    order(id: ID!): Order
  }

  type Mutation {
    createUser(input: CreateUserInput!): User!
    createProduct(input: CreateProductInput!): Product!
    createOrder(input: CreateOrderInput!): Order!
    updateOrderStatus(id: ID!, status: OrderStatus!): Order!
  }
`;
