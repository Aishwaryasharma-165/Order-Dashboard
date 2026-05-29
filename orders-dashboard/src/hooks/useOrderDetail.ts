import { useState, useEffect, useRef } from 'react';
import type { Order } from '../types/order';
import { toApiError } from '../services/errors';
import { fetchOrderById } from '../services/orders';

export type DetailStatus = 'idle' | 'loading' | 'ready' | 'error';

interface DetailState {
  status: DetailStatus;
  order: Order | null;
  error: string | null;
  isNotFound: boolean;
}

export type UseOrderDetailResult = DetailState;

export function useOrderDetail(orderId: string | null): UseOrderDetailResult {
  const [resolvedOrderId, setResolvedOrderId] = useState<string | null>(null);
  const [state, setState] = useState<DetailState>({
    status: 'idle',
    order: null,
    error: null,
    isNotFound: false,
  });

  const abortRef = useRef<AbortController | null>(null);

  const displayState: DetailState = (() => {
    if (!orderId) {
      return { status: 'idle', order: null, error: null, isNotFound: false };
    }
    if (orderId !== resolvedOrderId) {
      return { status: 'loading', order: null, error: null, isNotFound: false };
    }
    return state;
  })();

  useEffect(() => {
    if (!orderId) {
      abortRef.current?.abort();
      abortRef.current = null;
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    fetchOrderById(orderId)
      .then((order: Order) => {
        if (controller.signal.aborted) return;
        setResolvedOrderId(orderId);
        setState({ status: 'ready', order, error: null, isNotFound: false });
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const apiErr = toApiError(err);
        setResolvedOrderId(orderId);
        setState({
          status: 'error',
          order: null,
          error: apiErr.message,
          isNotFound: apiErr.status === 404,
        });
      });

    return () => {
      controller.abort();
    };
  }, [orderId]);

  return displayState;
}