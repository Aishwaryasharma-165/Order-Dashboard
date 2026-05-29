import { useState, useEffect, useRef } from 'react';
import type { Order } from '../types/order';
import { toApiError } from '../services/errors';
import { type FetchOrdersParams, fetchOrders, type OrdersPage } from '../services/orders';

export type OrdersStatus = 'loading' | 'error' | 'empty' | 'ready';

interface OrdersState {
  status: OrdersStatus;
  orders: Order[];
  totalItems: number;
  error: string | null;
}

interface UseOrdersResult extends OrdersState {
  retry: () => void;
}

function buildFetchKey(params: FetchOrdersParams, retryCount: number): string {
  return [
    params.page,
    params.pageSize,
    params.paymentType,
    params.searchType,
    params.searchQuery,
    params.dateFrom,
    params.dateTo,
    retryCount,
  ].join('|');
}

export function useOrders(params: FetchOrdersParams): UseOrdersResult {
  const [retryCount, setRetryCount] = useState(0);
  const fetchKey = buildFetchKey(params, retryCount);

  const [fetchKeyInState, setFetchKeyInState] = useState(fetchKey);
  const [state, setState] = useState<OrdersState>({
    status: 'loading',
    orders: [],
    totalItems: 0,
    error: null,
  });

  const isNewFetch = fetchKey !== fetchKeyInState;
  const displayState: OrdersState = isNewFetch
    ? { status: 'loading', orders: [], totalItems: 0, error: null }
    : state;

const paramsRef = useRef(params);

useEffect(() => {
  paramsRef.current = params;
});

  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    fetchOrders(paramsRef.current)
      .then((result: OrdersPage) => {
        if (controller.signal.aborted) return;
        setFetchKeyInState(fetchKey);
        setState({
          status: result.orders.length === 0 ? 'empty' : 'ready',
          orders: result.orders,
          totalItems: result.totalItems,
          error: null,
        });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setFetchKeyInState(fetchKey);
        setState({
          status: 'error',
          orders: [],
          totalItems: 0,
          error: toApiError(err).message,
        });
      });

    return () => {
      controller.abort();
    };
  }, [fetchKey]);

  return {
    ...displayState,
    retry: () => setRetryCount((c) => c + 1),
  };
}