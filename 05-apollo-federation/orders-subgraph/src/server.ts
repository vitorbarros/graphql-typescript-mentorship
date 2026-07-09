import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { buildSubgraphSchema } from '@apollo/subgraph';
import { gql } from 'graphql-tag';
import { orders } from '../../shared/data.js';

const typeDefs = gql`
  type User @key(fields: "id") {
    id: ID!
  }

  type Product @key(fields: "id") {
    id: ID!
  }

  type Order @key(fields: "id") {
    id: ID!
    total: Float!
    user: User!
    products: [Product!]!
  }

  type Query {
    orders: [Order!]!
    order(id: ID!): Order
  }
`;

const resolvers = {
  Query: {
    orders: () => orders,
    order: (_parent: unknown, args: { id: string }) => orders.find((order) => order.id === args.id) ?? null,
  },
  Order: {
    __resolveReference: (reference: { id: string }) => orders.find((order) => order.id === reference.id),
    // Return entity references. The router asks the owning subgraphs for the rest of the fields.
    user: (order: { userId: string }) => ({ __typename: 'User', id: order.userId }),
    products: (order: { productIds: string[] }) => order.productIds.map((id) => ({ __typename: 'Product', id })),
  },
};

const server = new ApolloServer({
  schema: buildSubgraphSchema({ typeDefs, resolvers }),
});

const { url } = await startStandaloneServer(server, { listen: { host: '127.0.0.1', port: 4013 } });
console.log(`Orders subgraph ready at ${url}`);
