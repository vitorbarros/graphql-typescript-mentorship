import { Component, Event, EventEmitter, h, Prop } from '@stencil/core';

@Component({
  tag: 'app-input',
  styleUrl: 'app-input.css',
  shadow: true,
})
export class AppInput {
  @Prop() label = '';
  @Prop({ mutable: true }) value = '';
  @Prop() placeholder = '';

  // Events are the Web Component way to tell the outside world something changed.
  @Event() valueChanged!: EventEmitter<string>;

  private handleInput = (event: Event) => {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.valueChanged.emit(this.value);
  };

  render() {
    return (
      <label>
        <span>{this.label}</span>
        <input value={this.value} placeholder={this.placeholder} onInput={this.handleInput} />
      </label>
    );
  }
}
