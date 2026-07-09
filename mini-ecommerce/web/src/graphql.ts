import { gql } from '@apollo/client';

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
    stock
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

export const GET_DASHBOARD = gql`
  query GetDashboard {
    users {
      ...UserFields
    }
    products {
      ...ProductFields
    }
    orders {
      ...OrderFields
    }
  }
  ${USER_FIELDS}
  ${PRODUCT_FIELDS}
  ${ORDER_FIELDS}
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

export const UPDATE_ORDER_STATUS = gql`
  mutation UpdateOrderStatus($id: ID!, $status: OrderStatus!) {
    updateOrderStatus(id: $id, status: $status) {
      ...OrderFields
    }
  }
  ${ORDER_FIELDS}
`;
