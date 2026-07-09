# Stencil Components

This project implements the Stencil.js tasks from the learning plan.

## Run locally

```bash
cd 02-stencil-components
npm install
npm start
```

The Stencil dev server prints the local URL in the terminal, usually `http://localhost:3333/`.

## Verify locally

```bash
npm run build
```

The build creates generated Stencil output under ignored folders such as `dist`, `www`, and `loader`.

## What to review

- `app-button`: `@Prop()` inputs for `label`, `variant`, and `disabled`.
- `app-input`: `@Event()` emits `valueChanged` whenever the input changes.
- `app-card`: named slots for `header` and `footer`, plus a default slot.
- `app-modal`: `@State()` controls visibility and `@Method()` exposes `open()` and `close()`.

The `src/index.html` page consumes the components from plain HTML. React and Angular can consume
the same custom elements because Stencil compiles them to standards-based Web Components.

## Checkpoint answers

- Web Components are browser-native custom elements. Shadow DOM gives each component isolated DOM and CSS.
- `@Prop` defines public inputs, `@State` defines private reactive data, `@Event` emits custom DOM events, `@Method` exposes public methods, and slots let consumers pass markup into a component.
- Stencil produces Web Components, while React renders a React component tree. Stencil components can be reused outside Stencil.
- React, Angular, and plain HTML consume Stencil components by importing the generated custom element bundle and using the component tag names.
