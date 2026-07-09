import { useMutation, useQuery } from '@apollo/client';
import { FormEvent, useState } from 'react';
import { CREATE_ORDER, CREATE_PRODUCT, CREATE_USER, GET_ORDERS, GET_PRODUCTS, GET_USER, GET_USERS } from './graphql';
import type { Order, Product, User } from './types';

function QueryState({ loading, error }: { loading: boolean; error?: Error }) {
  if (loading) {
    return <p className="status">Loading...</p>;
  }

  if (error) {
    return <p className="status error">GraphQL or network error: {error.message}</p>;
  }

  return null;
}

function UsersPage() {
  const { data, loading, error } = useQuery<{ users: User[] }>(GET_USERS);
  const [selectedUserId, setSelectedUserId] = useState('u-1');
  const detail = useQuery<{ user: User & { orders: Array<{ id: string; status: string; total: number }> } }>(GET_USER, {
    variables: { id: selectedUserId },
  });

  return (
    <section>
      <h2>Users</h2>
      <QueryState loading={loading} error={error} />
      <ul>
        {data?.users.map((user) => (
          <li key={user.id}>
            <button type="button" onClick={() => setSelectedUserId(user.id)}>
              {user.name}
            </button>{' '}
            {user.email}
          </li>
        ))}
      </ul>

      <h3>User detail query with variables</h3>
      <QueryState loading={detail.loading} error={detail.error} />
      {detail.data?.user && (
        <p>
          {detail.data.user.name} has {detail.data.user.orders.length} order(s).
        </p>
      )}
    </section>
  );
}

function ProductsPage() {
  const { data, loading, error } = useQuery<{ products: Product[] }>(GET_PRODUCTS);

  return (
    <section>
      <h2>Products</h2>
      <QueryState loading={loading} error={error} />
      <ul>
        {data?.products.map((product) => (
          <li key={product.id}>
            {product.name} - ${product.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </section>
  );
}

function OrdersPage() {
  const { data, loading, error } = useQuery<{ orders: Order[] }>(GET_ORDERS);

  return (
    <section>
      <h2>Orders</h2>
      <QueryState loading={loading} error={error} />
      {data?.orders.map((order) => (
        <article className="panel" key={order.id}>
          <strong>{order.id}</strong> for {order.user.name} - {order.status} - ${order.total.toFixed(2)}
          <ul>
            {order.items.map((item) => (
              <li key={`${order.id}-${item.product.id}`}>
                {item.quantity} x {item.product.name}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

function CreateUserPage() {
  const [createUser, result] = useMutation<{ createUser: User }>(CREATE_USER, {
    // First approach: simple and explicit. Great while learning.
    refetchQueries: [{ query: GET_USERS }],
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await createUser({
      variables: {
        input: {
          name: String(form.get('name')),
          email: String(form.get('email')),
        },
      },
    });
    event.currentTarget.reset();
  }

  return (
    <section>
      <h2>Create User</h2>
      <form onSubmit={onSubmit}>
        <input name="name" placeholder="Name" required />
        <input name="email" placeholder="Email" required type="email" />
        <button disabled={result.loading}>Create</button>
      </form>
      <QueryState loading={result.loading} error={result.error} />
    </section>
  );
}

function CreateProductPage() {
  const [createProduct, result] = useMutation<{ createProduct: Product }>(CREATE_PRODUCT, {
    update(cache, { data }) {
      // Second approach: manual cache update. Useful when refetching is too expensive.
      if (!data?.createProduct) {
        return;
      }

      const existing = cache.readQuery<{ products: Product[] }>({ query: GET_PRODUCTS });
      cache.writeQuery({
        query: GET_PRODUCTS,
        data: { products: [...(existing?.products ?? []), data.createProduct] },
      });
    },
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await createProduct({
      variables: {
        input: {
          name: String(form.get('name')),
          price: Number(form.get('price')),
        },
      },
    });
    event.currentTarget.reset();
  }

  return (
    <section>
      <h2>Create Product</h2>
      <form onSubmit={onSubmit}>
        <input name="name" placeholder="Name" required />
        <input name="price" min="0.01" placeholder="Price" required step="0.01" type="number" />
        <button disabled={result.loading}>Create</button>
      </form>
      <QueryState loading={result.loading} error={result.error} />
    </section>
  );
}

function CreateOrderPage() {
  const [createOrder, result] = useMutation<{ createOrder: Order }>(CREATE_ORDER, {
    refetchQueries: [{ query: GET_ORDERS }],
  });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await createOrder({
      variables: {
        input: {
          userId: String(form.get('userId')),
          items: [{ productId: String(form.get('productId')), quantity: Number(form.get('quantity')) }],
        },
      },
    });
    event.currentTarget.reset();
  }

  return (
    <section>
      <h2>Create Order</h2>
      <form onSubmit={onSubmit}>
        <input name="userId" placeholder="User id, e.g. u-1" required />
        <input name="productId" placeholder="Product id, e.g. p-1" required />
        <input name="quantity" min="1" placeholder="Quantity" required type="number" />
        <button disabled={result.loading}>Create</button>
      </form>
      <QueryState loading={result.loading} error={result.error} />
    </section>
  );
}

export function App() {
  return (
    <main>
      <h1>Apollo Client Reference</h1>
      <UsersPage />
      <ProductsPage />
      <OrdersPage />
      <CreateUserPage />
      <CreateProductPage />
      <CreateOrderPage />
    </main>
  );
}
