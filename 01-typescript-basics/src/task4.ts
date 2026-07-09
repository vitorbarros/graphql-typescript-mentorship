// Task 4: reusable typed fetch helper returning Promise<ApiResponse<T>>.
// This file repeats ApiResponse<T> to keep each exercise runnable on its own.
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

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

async function fetchJson<T>(url: string, init?: RequestInit): Promise<ApiResponse<T>> {
    try {
        const response = await fetch(url, init);

        if (!response.ok) {
            return {
                success: false,
                error: {
                    code: `HTTP_${response.status}`,
                    message: response.statusText || 'Request failed',
                },
            };
        }

        const data = (await response.json()) as T;
        return { success: true, data };
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown network error';
        return {
            success: false,
            error: {
                code: 'NETWORK_ERROR',
                message,
            },
        };
    }
}

type DemoTodo = {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
};

async function runDemo(): Promise<void> {
    // Public endpoint used only to demonstrate the helper shape.
    const result = await fetchJson<DemoTodo>('https://jsonplaceholder.typicode.com/todos/1');

    if (result.success) {
        console.log(`Todo ${result.data.id}: ${result.data.title}`);
        return;
    }

    console.log(`${result.error.code}: ${result.error.message}`);
}

const examplePayload: JsonValue = { learningGoal: 'Typed fetch helper', task: 4 };
console.log('Example JSON payload:', examplePayload);

void runDemo();
