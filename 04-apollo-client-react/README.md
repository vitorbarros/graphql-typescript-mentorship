# Apollo Client with React

This project consumes the local Apollo Server from `03-graphql-server`.

## Run locally

Terminal 1:

```bash
cd 03-graphql-server
npm install
npm run dev
```

The API runs on `http://127.0.0.1:4000/`.

Terminal 2:

```bash
cd 04-apollo-client-react
npm install
npm run dev
```

The React app runs on the Vite URL printed in the terminal, usually `http://localhost:5173/`.

## Verify locally

```bash
npm run typecheck
npm run build
```

## What to review

- `ApolloProvider` in `src/main.tsx` shares the client with the React tree.
- `src/graphql.ts` uses variables and fragments.
- `UsersPage`, `ProductsPage`, and `OrdersPage` use `useQuery`.
- Create forms use `useMutation`.
- Every query and mutation exposes loading/error states.
- `CreateUserPage` uses `refetchQueries`; `CreateProductPage` demonstrates a manual cache update.

## Checkpoint answers

- `ApolloProvider` puts the Apollo Client in React context. The cache stores normalized query results.
- `useQuery` reads data and tracks loading/errors. `useMutation` sends writes and returns a mutation function.
- Variables make operations reusable and safe. Fragments reuse repeated field selections.
- `refetchQueries` is simple and correct for learning. Manual cache updates avoid extra network requests but require care.
- GraphQL errors come from a successful HTTP response whose operation failed. Network errors happen when the request itself fails.
