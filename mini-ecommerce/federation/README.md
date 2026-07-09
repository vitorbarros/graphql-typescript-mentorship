# Optional Federated Version

The capstone API can be split the same way as `05-apollo-federation`:

- `users-subgraph` owns `User`.
- `products-subgraph` owns `Product`.
- `orders-subgraph` owns `Order` and references `User` and `Product` with entity keys.

Recommended learning exercise:

1. Copy the subgraph structure from `05-apollo-federation`.
2. Add the `stock` field to the products subgraph.
3. Move `updateOrderStatus` into the orders subgraph.
4. Compose with Apollo Router once the developer is comfortable with subgraph ownership.
