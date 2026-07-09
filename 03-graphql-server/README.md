# GraphQL Fundamentals and Apollo Server

This folder combines the GraphQL fundamentals task and the Apollo Server task.

## Run locally

```bash
cd 03-graphql-server
npm install
npm run dev
```

The server starts on `http://127.0.0.1:4000/`.

Open that URL in the browser to use Apollo Sandbox.

## Verify locally

```bash
npm run typecheck
```

## Sample queries before coding

```graphql
query GetUsers {
  users {
    id
    name
    email
    orders {
      id
      total
      status
    }
  }
}
```

```graphql
query GetProduct($id: ID!) {
  product(id: $id) {
    id
    name
    price
  }
}
```

```graphql
mutation CreateOrder($input: CreateOrderInput!) {
  createOrder(input: $input) {
    id
    status
    total
  }
}
```

```graphql
mutation CreateProduct($input: CreateProductInput!) {
  createProduct(input: $input) {
    id
    name
    price
  }
}
```

`createProduct` is protected. Send this header in Apollo Sandbox:

```text
Authorization: Bearer admin
```

## Checkpoint answers

- GraphQL lets clients request a typed selection of fields from one endpoint. REST usually exposes multiple resource endpoints with fixed response shapes.
- Query reads data. Mutation changes data.
- Nullable fields may return `null`; non-null fields use `!` and must always resolve to a value.
- GraphQL describes data access, but apps still need authentication, authorization, validation, rate limiting, and business rules.
- `typeDefs` define the schema contract. Resolvers provide the functions that fulfill that contract.
- Resolver arguments are `parent`, `args`, `context`, and `info`. In this project, `context` carries fake auth data.
- Nested resolvers connect `User.orders`, `Order.user`, and `OrderItem.product`.
- Large systems should move business logic into services so resolvers stay thin and testable.
