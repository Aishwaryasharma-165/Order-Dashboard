import type { Order } from '../../types/order';
import { OrderRow } from './OrderRow';
import { Pagination } from './Pagination';
import { OrderListSkeleton } from '../states/Skeletons';
import { EmptyState, ErrorState } from '../states/EmptyState';
import { PAGE_SIZE } from '../../constants';

type ListState = 'loading' | 'error' | 'empty' | 'ready';

interface OrdersListProps {
  orders: Order[];
  selectedOrderId: string | null;
  onOrderSelect: (order: Order) => void;
  currentPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  state: ListState;
  onRetry?: () => void;
  onResetFilters?: () => void;
}

export function OrdersList({
  orders,
  selectedOrderId,
  onOrderSelect,
  currentPage,
  totalItems,
  onPageChange,
  state,
  onRetry,
  onResetFilters,
}: OrdersListProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE));

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* List header */}
      <div className="px-4 lg:px-6 py-3 border-b border-zinc-100 flex items-center justify-between shrink-0">
        <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">
          Orders
        </h2>
        {state === 'ready' && (
          <span className="text-xs text-zinc-400 tabular-nums">
            {totalItems} total
          </span>
        )}
      </div>

      {/* Content area */}
      <div className="flex-1 overflow-y-auto min-h-0">
        {state === 'loading' && <OrderListSkeleton count={8} />}
        {state === 'error' && (
          <ErrorState onRetry={onRetry} />
        )}
        {state === 'empty' && (
          <EmptyState onReset={onResetFilters} />
        )}
        {state === 'ready' && (
          <ul role="list" aria-label="Orders list">
            {orders.map((order) => (
              <li key={order.orderId} role="listitem">
                <OrderRow
                  order={order}
                  isSelected={order.orderId === selectedOrderId}
                  onClick={onOrderSelect}
                />
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Pagination */}
      {state === 'ready' && totalPages > 1 && (
        <div className="shrink-0">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageSize={PAGE_SIZE}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
}
