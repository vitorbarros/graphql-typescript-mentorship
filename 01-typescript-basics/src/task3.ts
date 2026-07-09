// Task 3: strict TypeScript version of a cart total calculator.
// Avoid `any`: each item has the exact fields the function needs.
type CartItem = {
    productId: string;
    unitPrice: number;
    quantity: number;
    discount?: number;
};

function calculateLineTotal(item: CartItem): number {
    if (item.quantity <= 0) {
        throw new Error(`Quantity must be greater than zero for ${item.productId}`);
    }

    if (item.unitPrice < 0) {
        throw new Error(`Unit price cannot be negative for ${item.productId}`);
    }

    const discount = item.discount ?? 0;

    if (discount < 0) {
        throw new Error(`Discount cannot be negative for ${item.productId}`);
    }

    const lineTotal = item.unitPrice * item.quantity - discount;

    if (lineTotal < 0) {
        throw new Error(`Discount cannot exceed line total for ${item.productId}`);
    }

    return lineTotal;
}

function calculateCartTotal(items: CartItem[]): number {
    return items.reduce((total, item) => total + calculateLineTotal(item), 0);
}

const cart: CartItem[] = [
    { productId: 'p-1', unitPrice: 89.9, quantity: 1 },
    { productId: 'p-2', unitPrice: 39.9, quantity: 2, discount: 10 },
];

console.log(`Cart total: $${calculateCartTotal(cart).toFixed(2)}`);
