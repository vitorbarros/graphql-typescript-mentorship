import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { buildSubgraphSchema } from '@apollo/subgraph';
import { gql } from 'graphql-tag';
import { users } from '../../shared/data.js';

const typeDefs = gql`
  type User @key(fields: "id") {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
  }
`;

const resolvers = {
  Query: {
    users: () => users,
    user: (_parent: unknown, args: { id: string }) => users.find((user) => user.id === args.id) ?? null,
  },
  User: {
    // The router calls this when another subgraph returns { __typename: "User", id }.
    __resolveReference: (reference: { id: string }) => users.find((user) => user.id === reference.id),
  },
};

const server = new ApolloServer({
  schema: buildSubgraphSchema({ typeDefs, resolvers }),
});

const { url } = await startStandaloneServer(server, { listen: { host: '127.0.0.1', port: 4011 } });
console.log(`Users subgraph ready at ${url}`);
