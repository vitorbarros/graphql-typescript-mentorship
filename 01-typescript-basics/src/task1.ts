// Task 1: typed domain models, formatting helpers, and validation.
// Keep domain types small and explicit. Later GraphQL schemas will mirror these shapes.
type User = {
    id: string;
    name: string;
    email?: string;
    role: 'admin' | 'customer' | 'manager';
};

function getUserDisplayName(user: User): string {
    return user.email ? `${user.name} <${user.email}>` : user.name;
}

type Product = {
    id: string;
    description: string;
    price: number;
};

function getProductDisplayName(product: Product): string {
    return `${product.id} - ${product.description}`;
}

type OrderDetail = {
    product: Product;
    quantity: number;
    perUnitPrice: number;
    discount?: number;
    total: number;
};

function getOrderDetailDisplayName(orderDetail: OrderDetail): string {
    const discountText = orderDetail.discount ? ` - $${orderDetail.discount.toFixed(2)} discount` : '';
    return `${getProductDisplayName(orderDetail.product)} x${orderDetail.quantity} ($${orderDetail.perUnitPrice.toFixed(2)} each)${discountText} - Total: $${orderDetail.total.toFixed(2)}`;
}

type Order = {
    id: string;
    user: User;
    details: OrderDetail[];
    total: number;
};

function getOrderDisplayName(order: Order): string {
    let orderSummary = `Order #${order.id} for ${getUserDisplayName(order.user)}\n`;
    order.details.forEach((orderDetail) => {
        orderSummary += `${getOrderDetailDisplayName(orderDetail)}\n`;
    });
    orderSummary += `Grand Total: $${order.total.toFixed(2)}`;
    return orderSummary;
}

function requireText(value: string, fieldName: string): string {
    if (value.trim().length === 0) {
        throw new Error(`${fieldName} is required`);
    }

    return value;
}

function validateUser(user: User): void {
    requireText(user.id, 'User id');
    requireText(user.name, 'User name');
}

function validateProduct(product: Product): void {
    requireText(product.id, 'Product id');
    requireText(product.description, 'Product description');

    if (product.price <= 0) {
        throw new Error('Product price must be greater than zero');
    }
}

function createOrderDetail(product: Product, quantity: number, discount = 0): OrderDetail {
    validateProduct(product);

    if (quantity <= 0) {
        throw new Error('Quantity must be greater than zero');
    }

    if (discount < 0) {
        throw new Error('Discount cannot be negative');
    }

    const total = quantity * product.price - discount;

    if (total < 0) {
        throw new Error('Discount cannot be greater than the item total');
    }

    const detail: OrderDetail = {
        product,
        quantity,
        perUnitPrice: product.price,
        total,
    };

    if (discount > 0) {
        detail.discount = discount;
    }

    return detail;
}

function createOrder(id: string, user: User): Order {
    validateUser(user);

    return {
        id: requireText(id, 'Order id'),
        user,
        details: [],
        total: 0,
    };
}

function addDetailToOrder(order: Order, orderDetail: OrderDetail): void {
    order.details.push(orderDetail);
    order.total += orderDetail.total;
}


// Small runnable example. Mentors can ask the developer to change values and predict the output.
const customer: User = {
    id: "00001",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "customer"
};
console.log('Created user: ', getUserDisplayName(customer));

const product1: Product = {
    id: "00001",
    description: "Coca Cola - 600ml",
    price: 1.99
};
console.log('Created product: ', getProductDisplayName(product1));

const product2: Product = {
    id: "00002",
    description: "Pringles (Sour Cream & Onion) - 158g",
    price: 3.99
};
console.log('Created product: ', getProductDisplayName(product2));

const order = createOrder("00001", customer);
console.log('Created empty cart for order: ', getOrderDisplayName(order));

const orderDetail1 = createOrderDetail(product1, 2, 1);
console.log('Created order detail: ', getOrderDetailDisplayName(orderDetail1));

addDetailToOrder(order, orderDetail1);
console.log('Added element to cart. Updated order: ', getOrderDisplayName(order));

const orderDetail2 = createOrderDetail(product2, 1);
console.log('Created order detail: ', getOrderDetailDisplayName(orderDetail2));

addDetailToOrder(order, orderDetail2);
console.log('Added element to cart. Updated order: ', getOrderDisplayName(order));
