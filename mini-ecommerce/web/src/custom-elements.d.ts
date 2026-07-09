import type React from 'react';

type CustomElementProps<T extends HTMLElement> = React.DetailedHTMLProps<React.HTMLAttributes<T>, T>;

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'app-button': CustomElementProps<HTMLElement> & {
        label?: string;
        variant?: 'primary' | 'secondary';
        disabled?: boolean;
        type?: 'button' | 'submit';
      };
      'app-card': CustomElementProps<HTMLElement>;
      'app-input': CustomElementProps<HTMLElement> & {
        label?: string;
        value?: string;
        placeholder?: string;
        type?: 'text' | 'email' | 'number';
      };
      'app-modal': CustomElementProps<HTMLElement> & {
        modalTitle?: string;
      };
      'app-table': CustomElementProps<HTMLElement> & {
        columns?: string;
        rows?: string;
      };
    }
  }
}
