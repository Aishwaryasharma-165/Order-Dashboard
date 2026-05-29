export const PaymentType = {
  COD: 'COD',
  Prepaid: 'Prepaid',
} as const;

export type PaymentType =
  (typeof PaymentType)[keyof typeof PaymentType];

export const OrderStatus = {
  Pending: 'Pending',
  Processing: 'Processing',
  Shipped: 'Shipped',
  Delivered: 'Delivered',
  Cancelled: 'Cancelled',
} as const;

export type OrderStatus =
  (typeof OrderStatus)[keyof typeof OrderStatus];

export const SearchType = {
  OrderId: 'Order ID',
  Phone: 'Phone',
  Email: 'Email',
  AWB: 'AWB Number',
} as const;

export type SearchType =
  (typeof SearchType)[keyof typeof SearchType];