import { Component, Prop, h } from '@stencil/core';

@Component({ tag: 'app-button', shadow: true })
export class AppButton {
  @Prop() label = 'Button';
  @Prop() variant: 'primary' | 'secondary' = 'primary';
  @Prop() disabled = false;
  @Prop() type: 'button' | 'submit' = 'button';

  render() {
    const background = this.variant === 'primary' ? '#24324a' : '#ffffff';
    const color = this.variant === 'primary' ? '#ffffff' : '#24324a';

    return (
      <button disabled={this.disabled} style={{ background, color }} type={this.type}>
        {this.label}
      </button>
    );
  }
}
