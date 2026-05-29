import type { PaymentType, OrderStatus, SearchType } from "../enums";

export interface LineItem {
  name: string;
  qty: number;
  price: number;
}

export interface PaymentSummary {
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
}

export interface TimelineEvent {
  status: string;
  time: string;
}

export interface Order {
  orderId: string;
  customerName: string;
  email: string;
  phone: string;
  paymentType: PaymentType;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
  awbNumber: string;
  lineItems: LineItem[];
  shippingAddress: string;
  paymentSummary: PaymentSummary;
  orderTimeline: TimelineEvent[];
}

export interface FilterState {
  paymentType: PaymentType | 'All';
  searchType: SearchType;
  searchQuery: string;
  dateFrom: string;
  dateTo: string;
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalItems: number;
}

export interface StatusBadgeProps {
  status: OrderStatus;
  className?: string;
}

export interface PaymentBadgeProps {
  type: PaymentType;
  className?: string;
}
