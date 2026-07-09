import { Component, Event, EventEmitter, h, Prop } from '@stencil/core';

@Component({ tag: 'app-input', shadow: true })
export class AppInput {
  @Prop() label = '';
  @Prop({ mutable: true }) value = '';
  @Prop() placeholder = '';
  @Prop() type: 'text' | 'email' | 'number' = 'text';
  @Event() valueChanged!: EventEmitter<string>;

  render() {
    return (
      <label>
        {this.label}
        <input
          placeholder={this.placeholder}
          type={this.type}
          value={this.value}
          onInput={(event) => {
            this.value = (event.target as HTMLInputElement).value;
            this.valueChanged.emit(this.value);
          }}
        />
      </label>
    );
  }
}
