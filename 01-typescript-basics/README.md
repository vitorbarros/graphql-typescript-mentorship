# TypeScript Basics

This folder is the reference implementation for the TypeScript phase of the learning plan.
Each task is intentionally small and heavily commented so the developer can read it as a guide.

## How to run the code

```bash
cd 01-typescript-basics
npm install
npm run typecheck
npm run task1
npm run task2
npm run task3
npm run task4
```

## Verify locally

```bash
npm test
```

`npm test` runs `tsc --noEmit`, which checks all TypeScript files without creating build output.

`task4` performs a real network request to demonstrate a typed fetch helper. If you are offline,
the helper should return a typed `NETWORK_ERROR` instead of throwing.

## Tasks implemented

- Task 1: `User`, `Product`, and `Order` types, formatting helpers, and validation.
- Task 2: Generic `ApiResponse<T>` with success/error states and type narrowing.
- Task 3: Strict TypeScript cart-total calculator without `any`.
- Task 4: Reusable typed fetch helper returning `Promise<ApiResponse<T>>`.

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
