import { Component, Prop, h } from '@stencil/core';

@Component({
  tag: 'app-button',
  styleUrl: 'app-button.css',
  shadow: true,
})
export class AppButton {
  // Props are public inputs. Consumers set them as HTML attributes or JS properties.
  @Prop() label = 'Button';
  @Prop() variant: 'primary' | 'secondary' = 'primary';
  @Prop() disabled = false;

  render() {
    return (
      <button class={this.variant} disabled={this.disabled} type="button">
        {this.label}
      </button>
    );
  }
}
