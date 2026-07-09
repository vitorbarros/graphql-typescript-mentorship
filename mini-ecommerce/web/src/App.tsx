import { useMutation, useQuery } from '@apollo/client';
import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { CREATE_ORDER, CREATE_PRODUCT, CREATE_USER, GET_DASHBOARD, UPDATE_ORDER_STATUS } from './graphql';
import type { DashboardData, Order, Product, User } from './types';

type AppInputElement = HTMLElement & {
  value: string;
};

function StateMessage({ loading, error }: { loading: boolean; error?: Error }) {
  if (loading) return <p className="muted">Loading...</p>;
  if (error) return <p className="error">{error.message}</p>;
  return null;
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <app-card>
      <span slot="header">{title}</span>
      {children}
    </app-card>
  );
}

function DesignInput({
  label,
  value,
  onValueChange,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'email' | 'number';
}) {
  const ref = useRef<AppInputElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const listener = (event: Event) => {
      onValueChange((event as CustomEvent<string>).detail);
    };

    // React renders the custom element, but the Stencil event is still a DOM event.
    element.addEventListener('valueChanged', listener);
    return () => element.removeEventListener('valueChanged', listener);
  }, [onValueChange]);

  return <app-input ref={ref} label={label} placeholder={placeholder} type={type} value={value} />;
}

function Users({ users }: { users: User[] }) {
  const rows = users.map((user) => `${user.name},${user.email}`).join('|');

  return (
    <Card title="Users">
      <app-table columns="Name,Email" rows={rows} />
    </Card>
  );
}

function Products({ products }: { products: Product[] }) {
  const rows = products.map((product) => `${product.name},$${product.price.toFixed(2)},${product.stock}`).join('|');

  return (
    <Card title="Products">
      <app-table columns="Name,Price,Stock" rows={rows} />
    </Card>
  );
}

function Orders({ orders }: { orders: Order[] }) {
  const [updateOrderStatus] = useMutation(UPDATE_ORDER_STATUS);

  return (
    <Card title="Orders">
      {orders.map((order) => (
        <div className="panel" key={order.id}>
          <span>
            <strong>{order.id}</strong> for {order.user.name} - ${order.total.toFixed(2)}
          </span>
          <select
            value={order.status}
            onChange={(event) => updateOrderStatus({ variables: { id: order.id, status: event.target.value } })}
          >
            <option>PENDING</option>
            <option>PAID</option>
            <option>SHIPPED</option>
            <option>CANCELLED</option>
          </select>
        </div>
      ))}
    </Card>
  );
}

function CreateUser() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [createUser, state] = useMutation(CREATE_USER, { refetchQueries: [{ query: GET_DASHBOARD }] });

  async function submit() {
    await createUser({ variables: { input: { name, email } } });
    setName('');
    setEmail('');
  }

  return (
    <Card title="Create User">
      <div className="form">
        <DesignInput label="Name" onValueChange={setName} placeholder="Name" value={name} />
        <DesignInput label="Email" onValueChange={setEmail} placeholder="Email" type="email" value={email} />
        <app-button disabled={state.loading || !name || !email} label="Create" onClick={() => void submit()} />
      </div>
      <StateMessage loading={state.loading} error={state.error} />
    </Card>
  );
}

function CreateProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [createProduct, state] = useMutation(CREATE_PRODUCT, {
    update(cache, { data }) {
      const product = data?.createProduct as Product | undefined;
      const current = cache.readQuery<DashboardData>({ query: GET_DASHBOARD });
      if (!product || !current) return;
      cache.writeQuery({ query: GET_DASHBOARD, data: { ...current, products: [...current.products, product] } });
    },
  });

  async function submit() {
    await createProduct({
      variables: {
        input: { name, price: Number(price), stock: Number(stock) },
      },
    });
    setName('');
    setPrice('');
    setStock('');
  }

  return (
    <Card title="Create Product">
      <div className="form">
        <DesignInput label="Name" onValueChange={setName} placeholder="Name" value={name} />
        <DesignInput label="Price" onValueChange={setPrice} placeholder="Price" type="number" value={price} />
        <DesignInput label="Stock" onValueChange={setStock} placeholder="Stock" type="number" value={stock} />
        <app-button disabled={state.loading || !name || !price || !stock} label="Create" onClick={() => void submit()} />
      </div>
      <StateMessage loading={state.loading} error={state.error} />
    </Card>
  );
}

function CreateOrder() {
  const [userId, setUserId] = useState('');
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [createOrder, state] = useMutation(CREATE_ORDER, { refetchQueries: [{ query: GET_DASHBOARD }] });

  async function submit() {
    await createOrder({
      variables: {
        input: {
          userId,
          items: [{ productId, quantity: Number(quantity) }],
        },
      },
    });
    setUserId('');
    setProductId('');
    setQuantity('');
  }

  return (
    <Card title="Create Order">
      <div className="form">
        <DesignInput label="User id" onValueChange={setUserId} placeholder="u-1" value={userId} />
        <DesignInput label="Product id" onValueChange={setProductId} placeholder="p-1" value={productId} />
        <DesignInput label="Qty" onValueChange={setQuantity} placeholder="1" type="number" value={quantity} />
        <app-button
          disabled={state.loading || !userId || !productId || !quantity}
          label="Create"
          onClick={() => void submit()}
        />
      </div>
      <StateMessage loading={state.loading} error={state.error} />
    </Card>
  );
}

export function App() {
  const { data, loading, error } = useQuery<DashboardData>(GET_DASHBOARD);
  const totals = useMemo(() => {
    if (!data) {
      return 'Users,Products,Orders|0,0,0';
    }

    return `Users,${data.users.length}|Products,${data.products.length}|Orders,${data.orders.length}`;
  }, [data]);

  return (
    <main>
      <h1>Mini E-commerce Admin</h1>
      <StateMessage loading={loading} error={error} />
      <Card title="Dashboard">
        <app-table columns="Metric,Value" rows={totals} />
      </Card>
      {data && (
        <>
          <Users users={data.users} />
          <Products products={data.products} />
          <Orders orders={data.orders} />
        </>
      )}
      <CreateUser />
      <CreateProduct />
      <CreateOrder />
    </main>
  );
}
