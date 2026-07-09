import { gql } from '@apollo/client';

// Fragments prevent field lists from drifting between list, detail, and mutation operations.
export const USER_FIELDS = gql`
  fragment UserFields on User {
    id
    name
    email
  }
`;

export const PRODUCT_FIELDS = gql`
  fragment ProductFields on Product {
    id
    name
    price
  }
`;

export const ORDER_FIELDS = gql`
  fragment OrderFields on Order {
    id
    status
    total
    user {
      ...UserFields
    }
    items {
      quantity
      product {
        ...ProductFields
      }
    }
  }
  ${USER_FIELDS}
  ${PRODUCT_FIELDS}
`;

export const GET_USERS = gql`
  query GetUsers {
    users {
      ...UserFields
    }
  }
  ${USER_FIELDS}
`;

export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      ...ProductFields
    }
  }
  ${PRODUCT_FIELDS}
`;

export const GET_ORDERS = gql`
  query GetOrders {
    orders {
      ...OrderFields
    }
  }
  ${ORDER_FIELDS}
`;

export const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      ...UserFields
      orders {
        id
        status
        total
      }
    }
  }
  ${USER_FIELDS}
`;

export const CREATE_USER = gql`
  mutation CreateUser($input: CreateUserInput!) {
    createUser(input: $input) {
      ...UserFields
    }
  }
  ${USER_FIELDS}
`;

export const CREATE_PRODUCT = gql`
  mutation CreateProduct($input: CreateProductInput!) {
    createProduct(input: $input) {
      ...ProductFields
    }
  }
  ${PRODUCT_FIELDS}
`;

export const CREATE_ORDER = gql`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      ...OrderFields
    }
  }
  ${ORDER_FIELDS}
`;
