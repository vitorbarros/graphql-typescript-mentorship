# Apollo Federation

This folder shows three subgraphs:

- `users-subgraph`: owns `User`.
- `products-subgraph`: owns `Product`.
- `orders-subgraph`: owns `Order` and references `User` and `Product`.

## Run locally

Open three terminals:

Terminal 1:

```bash
cd 05-apollo-federation
npm install
npm run users
```

Terminal 2:

```bash
cd 05-apollo-federation
npm run products
```

Terminal 3:

```bash
cd 05-apollo-federation
npm run orders
```

The subgraphs run on:

- Users: `http://127.0.0.1:4011/`
- Products: `http://127.0.0.1:4012/`
- Orders: `http://127.0.0.1:4013/`

## Verify locally

```bash
npm run typecheck
```

In a production setup, Apollo Router composes these subgraphs into a supergraph. This reference keeps
the focus on the core concepts: ownership, entity keys, references, and `__resolveReference`.

## Ownership map

| Type | Owning subgraph | Owned fields |
| --- | --- | --- |
| `User` | users | `id`, `name`, `email` |
| `Product` | products | `id`, `name`, `price` |
| `Order` | orders | `id`, `total`, `user`, `products` |

## Checkpoint answers

- A subgraph is one GraphQL service. A supergraph is the composed graph. A router receives client requests and delegates work to subgraphs.
- An entity is a type that can be referenced across subgraphs.
- `@key(fields: "id")` tells federation how to identify the same entity across services.
- One subgraph references another owned entity by returning `{ __typename, id }`.
- Federation helps teams own separate schema areas while still exposing one graph.
- Common composition problems include two subgraphs claiming the same field, missing keys, incompatible field types, and broken entity resolution.
