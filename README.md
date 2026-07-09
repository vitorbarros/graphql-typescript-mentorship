# GraphQL + Stencil Learning Reference

This repository is a guided implementation of the TypeScript, Stencil.js, GraphQL, Apollo Client,
Apollo Server, and Apollo Federation learning plan.

Each folder is intentionally isolated so the developer can study one concept at a time.

## Prerequisites

- Node.js 20 or newer
- npm
- Git

Check your local versions:

```bash
node -v
npm -v
git --version
```

## Folder map

| Folder | Purpose | Main command |
| --- | --- | --- |
| `01-typescript-basics` | TypeScript fundamentals | `npm run typecheck` |
| `02-stencil-components` | Stencil Web Components | `npm start` |
| `03-graphql-server` | GraphQL schema and Apollo Server | `npm run dev` |
| `04-apollo-client-react` | React app consuming Apollo Server | `npm run dev` |
| `05-apollo-federation` | Apollo Federation subgraph examples | `npm run users` / `products` / `orders` |
| `mini-ecommerce` | Final capstone project | `npm run api` and `npm run web` |

## Recommended study order

1. `01-typescript-basics`
2. `02-stencil-components`
3. `03-graphql-server`
4. `04-apollo-client-react`
5. `05-apollo-federation`
6. `mini-ecommerce`

Each folder has its own README with local setup, run commands, and verification commands.

## Git hygiene

Generated files are ignored at the root level:

- `node_modules`
- `dist`, `build`, `www`, `loader`
- `.stencil`, `.vite`, `.cache`
- logs and local `.env` files
