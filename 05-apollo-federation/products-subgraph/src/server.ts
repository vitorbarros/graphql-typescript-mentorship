import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { buildSubgraphSchema } from '@apollo/subgraph';
import { gql } from 'graphql-tag';
import { products } from '../../shared/data.js';

const typeDefs = gql`
  type Product @key(fields: "id") {
    id: ID!
    name: String!
    price: Float!
  }

  type Query {
    products: [Product!]!
    product(id: ID!): Product
  }
`;

const resolvers = {
  Query: {
    products: () => products,
    product: (_parent: unknown, args: { id: string }) => products.find((product) => product.id === args.id) ?? null,
  },
  Product: {
    __resolveReference: (reference: { id: string }) => products.find((product) => product.id === reference.id),
  },
};

const server = new ApolloServer({
  schema: buildSubgraphSchema({ typeDefs, resolvers }),
});

const { url } = await startStandaloneServer(server, { listen: { host: '127.0.0.1', port: 4012 } });
console.log(`Products subgraph ready at ${url}`);
