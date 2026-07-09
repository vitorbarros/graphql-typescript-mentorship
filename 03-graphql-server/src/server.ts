import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { resolvers, type GraphQLContext } from './resolvers.js';
import { typeDefs } from './schema.js';

const server = new ApolloServer<GraphQLContext>({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: { host: '127.0.0.1', port: 4000 },
  context: async ({ req }): Promise<GraphQLContext> => {
    const authorization = req.headers.authorization ?? '';

    // Simple fake auth for learning: send "Authorization: Bearer admin" to become an admin.
    if (authorization === 'Bearer admin') {
      return { currentUser: { id: 'mentor-admin', role: 'admin' as const } };
    }

    if (authorization === 'Bearer user') {
      return { currentUser: { id: 'demo-user', role: 'user' as const } };
    }

    return { currentUser: null };
  },
});

console.log(`GraphQL server ready at ${url}`);
