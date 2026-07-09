import { Component, h, Method, Prop, State } from '@stencil/core';

@Component({
  tag: 'app-modal',
  styleUrl: 'app-modal.css',
  shadow: true,
})
export class AppModal {
  @Prop() modalTitle = 'Modal';

  // State is private reactive data. Changing it triggers a re-render.
  @State() isOpen = false;

  // Methods expose an imperative API to plain HTML, React, Angular, or tests.
  @Method()
  async open(): Promise<void> {
    this.isOpen = true;
  }

  @Method()
  async close(): Promise<void> {
    this.isOpen = false;
  }

  render() {
    if (!this.isOpen) {
      return null;
    }

    return (
      <div class="backdrop" role="presentation">
        <dialog open aria-modal="true">
          <header>
            <h2>{this.modalTitle}</h2>
            <button aria-label="Close modal" onClick={() => this.close()} type="button">
              x
            </button>
          </header>
          <section>
            <slot />
          </section>
        </dialog>
      </div>
    );
  }
}
