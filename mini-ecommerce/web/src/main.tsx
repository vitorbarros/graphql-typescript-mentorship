import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import { defineCustomElements } from 'design-system/loader';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

// Register the Stencil Web Components once before React renders them.
defineCustomElements();

const client = new ApolloClient({
  uri: 'http://localhost:4100/',
  cache: new InMemoryCache(),
});

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>,
);
