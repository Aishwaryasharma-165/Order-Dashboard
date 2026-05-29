import { OrderStatus, PaymentType, SearchType } from "../enums";
import type { ButtonVariant, ButtonSize } from "../types";


export const ORDER_STATUS_STYLES: Record<OrderStatus, string> = {
  [OrderStatus.Pending]:
    'bg-amber-50 text-amber-700 border border-amber-200',
  [OrderStatus.Processing]:
    'bg-blue-50 text-blue-700 border border-blue-200',
  [OrderStatus.Shipped]:
    'bg-indigo-50 text-indigo-700 border border-indigo-200',
  [OrderStatus.Delivered]:
    'bg-emerald-50 text-emerald-700 border border-emerald-200',
  [OrderStatus.Cancelled]:
    'bg-red-50 text-red-700 border border-red-200',
};

export const PAYMENT_TYPE_STYLES: Record<PaymentType, string> = {
  [PaymentType.COD]: 'bg-orange-50 text-orange-700 border border-orange-200',
  [PaymentType.Prepaid]: 'bg-violet-50 text-violet-700 border border-violet-200',
};

export const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'bg-zinc-900 text-white hover:bg-zinc-700 focus-visible:ring-zinc-900',
  secondary:
    'bg-white text-zinc-700 border border-zinc-300 hover:bg-zinc-50 focus-visible:ring-zinc-400',
  ghost:
    'bg-transparent text-zinc-600 hover:bg-zinc-100 focus-visible:ring-zinc-400',
  danger:
    'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500',
};

 export const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-5 py-2.5 text-sm',
};

export const PAYMENT_FILTER_OPTIONS: Array<PaymentType | 'All'> = [
  'All',
  PaymentType.COD,
  PaymentType.Prepaid,
];

export const SEARCH_TYPE_OPTIONS: SearchType[] = [
  SearchType.OrderId,
  SearchType.Phone,
  SearchType.Email,
  SearchType.AWB,
];

export const PAGE_SIZE = 8;
