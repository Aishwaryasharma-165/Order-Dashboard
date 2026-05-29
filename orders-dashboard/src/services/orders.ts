import { MOCK_ORDERS } from '../data/orders';
import type { FilterState, Order } from '../types/order';
import { SearchType } from '../enums';
import type { ApiError } from './errors';

const SIMULATED_DELAY_MS = 800;
const SIMULATE_ERROR = false;

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export interface OrdersPage {
  orders: Order[];
  totalItems: number;
}

export interface FetchOrdersParams {
  page: number;
  pageSize: number;
  paymentType: FilterState['paymentType'];
  searchType: FilterState['searchType'];
  searchQuery: FilterState['searchQuery'];
  dateFrom: FilterState['dateFrom'];
  dateTo: FilterState['dateTo'];
}

/**
 * Fetches a paginated list of orders with applied filters.
 * Filters by payment type, searches by specified field, and date range.
 * Returns paginated results with total count.
 */
export async function fetchOrders(params: FetchOrdersParams): Promise<OrdersPage> {
  await delay(SIMULATED_DELAY_MS);

  if (SIMULATE_ERROR) {
    throw { message: 'Failed to fetch orders. Please try again.' } satisfies ApiError;
  }

  let filteredOrders = [...MOCK_ORDERS];

  if (params.paymentType !== 'All') {
    filteredOrders = filteredOrders.filter(
      (order) => order.paymentType === params.paymentType
    );
  }

  const searchQueryLowercase = params.searchQuery.trim().toLowerCase();
  if (searchQueryLowercase) {
    filteredOrders = filteredOrders.filter((order) => {
      switch (params.searchType) {
        case SearchType.OrderId:
          return order.orderId.toLowerCase().includes(searchQueryLowercase);
        case SearchType.Phone:
          return order.phone.toLowerCase().includes(searchQueryLowercase);
        case SearchType.Email:
          return order.email.toLowerCase().includes(searchQueryLowercase);
        case SearchType.AWB:
          return order.awbNumber.toLowerCase().includes(searchQueryLowercase);
        default:
          return true;
      }
    });
  }

  if (params.dateFrom) {
    const startDateTimestamp = new Date(params.dateFrom).getTime();
    filteredOrders = filteredOrders.filter(
      (order) => new Date(order.createdAt).getTime() >= startDateTimestamp
    );
  }

  if (params.dateTo) {
    const MS_PER_DAY = 86_400_000;
    const endDateTimestamp = new Date(params.dateTo).getTime() + MS_PER_DAY - 1;
    filteredOrders = filteredOrders.filter(
      (order) => new Date(order.createdAt).getTime() <= endDateTimestamp
    );
  }

  const totalItems = filteredOrders.length;
  const paginationStartIndex = (params.page - 1) * params.pageSize;
  const paginationEndIndex = paginationStartIndex + params.pageSize;

  return {
    orders: filteredOrders.slice(paginationStartIndex, paginationEndIndex),
    totalItems,
  };
}

/**
 * Fetches a single order by its ID.
 * Returns the full order details or throws a 404 error if not found.
 */
export async function fetchOrderById(orderId: string): Promise<Order> {
  await delay(SIMULATED_DELAY_MS);

  if (SIMULATE_ERROR) {
    throw { message: 'Failed to fetch order details. Please try again.' } satisfies ApiError;
  }

  const order = MOCK_ORDERS.find((mockOrder) => mockOrder.orderId === orderId);

  if (!order) {
    throw {
      message: `Order ${orderId} not found.`,
      status: 404,
    } satisfies ApiError;
  }

  return order;
}