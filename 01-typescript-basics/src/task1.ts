// User type
type User = {
    id: string;
    name: string;
    email?: string;
    role: 'admin' | 'customer' | 'manager';
};

function getUserDisplayName(user: User): string {
    return user.email ? `${user.name} <${user.email}>` : user.name;
}

// Product type
type Product = {
    id: string;
    description: string;
    price: number;
};

function getProductDisplayName(product: Product): string {
    return `${product.id} - ${product.description}`;
}

// Order Detail (Single item in the order)
type OrderDetail = {
    product: Product;
    quantity: number;
    perUnitPrice: number;
    discount?: number;
    total: number;
};

function getOrderDetailDisplayName(orderDetail: OrderDetail): string {
    return `${getProductDisplayName(orderDetail.product)} x${orderDetail.quantity} ($${orderDetail.perUnitPrice.toFixed(2)} each) ${orderDetail.discount ? `- $${orderDetail.discount.toFixed(2)} discount` : ''} - Total: $${orderDetail.total.toFixed(2)}`;
}

// Order type
type Order = {
    id: string;
    user: User;
    details: OrderDetail[];
    total: number;
};

function getOrderDisplayName(order: Order): string {
    // give me a function to display the user, the list of details, and the grand total:
    let orderSummary = `Order #${order.id} for ${getUserDisplayName(order.user)}\n`;
    order.details.forEach((orderDetail) => {
        orderSummary += `${getOrderDetailDisplayName(orderDetail)}\n`;
    });
    orderSummary += `Grand Total: $${order.total.toFixed(2)}`;
    return orderSummary;
}

function addDetailToOrder(order: Order, orderDetail: OrderDetail): void {
    order.details.push(orderDetail);
    order.total += orderDetail.total;
}


// Testing out code - create a full order and output steps with logs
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

const order: Order = {
    id: "00001",
    user: customer,
    details: [],
    total: 0,
}
console.log('Created empty cart for order: ', getOrderDisplayName(order));

const orderDetail1: OrderDetail = {
    product: product1,
    quantity: 2,
    perUnitPrice: product1.price,
    discount: 1,
    total: 2 * product1.price - 1
};
console.log('Created order detail: ', getOrderDetailDisplayName(orderDetail1));

addDetailToOrder(order, orderDetail1);
console.log('Added element to cart. Updated order: ', getOrderDisplayName(order));

const orderDetail2: OrderDetail = {
    product: product2,
    quantity: 1,
    perUnitPrice: product2.price,
    total: 1 * product2.price
};
console.log('Created order detail: ', getOrderDetailDisplayName(orderDetail2));

addDetailToOrder(order, orderDetail2);
console.log('Added element to cart. Updated order: ', getOrderDisplayName(order));

