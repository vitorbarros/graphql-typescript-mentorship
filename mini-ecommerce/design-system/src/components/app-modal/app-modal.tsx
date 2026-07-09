import { Component, h, Method, Prop, State } from '@stencil/core';

@Component({ tag: 'app-modal', shadow: true })
export class AppModal {
  @Prop() modalTitle = 'Modal';
  @State() isOpen = false;

  @Method()
  async open() {
    this.isOpen = true;
  }

  @Method()
  async close() {
    this.isOpen = false;
  }

  render() {
    return this.isOpen ? (
      <dialog open>
        <h2>{this.modalTitle}</h2>
        <slot />
        <button onClick={() => this.close()}>Close</button>
      </dialog>
    ) : null;
  }
}
