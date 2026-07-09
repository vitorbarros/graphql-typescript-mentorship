// Task 2: generic ApiResponse<T> with success and error states.
// The `success` property is a discriminant: TypeScript uses it to narrow the union.
type ApiSuccess<T> = {
    success: true;
    data: T;
};

type ApiFailure = {
    success: false;
    error: {
        code: string;
        message: string;
    };
};

type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

type ProductSummary = {
    id: string;
    description: string;
    price: number;
};

function success<T>(data: T): ApiResponse<T> {
    return { success: true, data };
}

function failure(code: string, message: string): ApiResponse<never> {
    return {
        success: false,
        error: { code, message },
    };
}

function findProduct(id: string): ApiResponse<ProductSummary> {
    const products: ProductSummary[] = [
        { id: 'p-1', description: 'Keyboard', price: 89.9 },
        { id: 'p-2', description: 'Mouse', price: 39.9 },
    ];

    const product = products.find((item) => item.id === id);

    if (!product) {
        return failure('PRODUCT_NOT_FOUND', `Product ${id} was not found`);
    }

    return success(product);
}

function printProductLookup(response: ApiResponse<ProductSummary>): void {
    if (response.success) {
        // Inside this branch, response is ApiSuccess<ProductSummary>.
        console.log(`${response.data.description}: $${response.data.price.toFixed(2)}`);
        return;
    }

    // Here TypeScript knows response is ApiFailure.
    console.log(`${response.error.code}: ${response.error.message}`);
}

printProductLookup(findProduct('p-1'));
printProductLookup(findProduct('missing-product'));
