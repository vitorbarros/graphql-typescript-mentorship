# Mini E-commerce Admin

This is the final reference project. It combines the whole learning path into one practical app:

- `design-system`: Stencil components (`app-button`, `app-input`, `app-card`, `app-modal`, `app-table`).
- `api`: Apollo Server with `User`, `Product`, and `Order`.
- `web`: React + Apollo Client admin UI.
- `federation`: notes for how the API could be split into subgraphs.

## Run locally

Install once from the capstone root:

```bash
cd mini-ecommerce
npm install
```

Terminal 1:

```bash
npm run api
```

Terminal 2:

```bash
cd mini-ecommerce
npm run web
```

The API runs on `http://127.0.0.1:4100/` and the web app runs on `http://localhost:5174/`.

`npm run web` automatically builds the Stencil design system first so the React app can register
the custom elements from `design-system`.

## Verify locally

```bash
npm run typecheck
npm --workspace design-system run build
npm --workspace web run build
```

## Definition of done mapping

- Stencil components are implemented in `design-system/src/components`.
- GraphQL entities are implemented in `api/src/schema.ts` and `api/src/data.ts`.
- Queries and mutations are implemented in `api/src/resolvers.ts`.
- React pages are implemented in `web/src/App.tsx`.
- Apollo Client uses queries, mutations, variables, fragments, loading states, error states, `refetchQueries`, and manual cache update.
- TypeScript is strict and uses typed props, typed GraphQL responses, union types, and reusable helpers.
