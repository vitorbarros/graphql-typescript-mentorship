import { Component, h, Prop } from '@stencil/core';

@Component({ tag: 'app-table', shadow: true })
export class AppTable {
  // Simple string props make this easy to demo from plain HTML.
  @Prop() columns = '';
  @Prop() rows = '';

  render() {
    const columns = this.columns.split(',').filter(Boolean);
    const rows = this.rows.split('|').filter(Boolean).map((row) => row.split(','));

    return (
      <table>
        <thead>
          <tr>{columns.map((column) => <th>{column}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr>{row.map((cell) => <td>{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    );
  }
}
