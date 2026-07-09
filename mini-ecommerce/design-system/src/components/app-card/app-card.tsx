import { Component, h } from '@stencil/core';

@Component({ tag: 'app-card', shadow: true })
export class AppCard {
  render() {
    return (
      <article>
        <header>
          <slot name="header" />
        </header>
        <section>
          <slot />
        </section>
        <footer>
          <slot name="footer" />
        </footer>
      </article>
    );
  }
}
