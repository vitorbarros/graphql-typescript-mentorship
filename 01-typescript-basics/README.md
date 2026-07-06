## How to run the code

To execute and validate your TypeScript code locally, follow these steps based on the **local setup** provided in the learning plan:

1.  **Install Dependencies:** Ensure you have installed the necessary packages by running `npm install typescript ts-node @types/node --save-dev` in your project folder (`01-typescript-basics`).
2.  **Execute via ts-node (Fastest):** To run your code directly in the terminal and see `console.log` outputs without generating extra files, use the command:
    `npx ts-node src/task1.ts`
3. Validate the output in the terminal to ensure your code behaves as expected.

***

## Checkpoint questions

### 1. Explain type vs. interface
- **Interfaces** are specifically designed to describe object shapes and their associated names
- **Types**, or **Type Aliases** act as a **name for any type**, including object shapes, but also primitives (like string), union types (like string | number).  

Both **Types** and **Interfaces** have unique capabilities:  
- **Interfaces**:
  - **Interface Merging**: interfaces can be **extended** and **merged** (If you declare two interfaces with the exact same name in the same scope, TypeScript will automatically merge them into a single interface containing fields from both)
  - **Class Implementation**: You can use the `implements` keyword to ensure a class adheres to the structure of an interface (not possible with types).
  - Interfaces are generally **more performant** and have **better tooling** built around them in TypeScript.
- **Types**:
  - can use **Union** and **Intersection** types (Composing Types). Examples:
    - `type Status = 'success' | 'error'` (Union type)
    - `type AdminUser = User & Permissions` (Intersection type)

### 2. Explain optional properties and union types
**Optional properties** are marked with a `?` and indicate a field that does not need to be provided.  
**Union types**, represented by the `|` pipe, allow a value to be one of several different types (example in point 1. above).

### 3. Explain why any should be avoided
Using the **`any`** type is generally discouraged because it acts as a "top type" that bypasses TypeScript's type checking, essentially turning off the safety features the language provides.

### 4. Explain how generics work using ApiResponse<T>
**Generics** allow you to create reusable code that works with a variety of types by using a "type parameter" (like `<T>`). For an `ApiResponse<T>`, the specific data shape in the response is defined at the time the type is used, allowing the same response structure to be safely reused for different data models.)