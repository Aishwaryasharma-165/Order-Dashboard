import type { Order } from '../../types/order';
import { StatusBadge, PaymentBadge } from '../common/Badge';
import { formatCurrency, formatDate, clsx } from '../../utils';

interface OrderRowProps {
  order: Order;
  isSelected: boolean;
  onClick: (order: Order) => void;
}

export function OrderRow({ order, isSelected, onClick }: OrderRowProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(order)}
      aria-pressed={isSelected}
      aria-label={`Order ${order.orderId} by ${order.customerName}`}
      className={clsx(
        'w-full text-left px-4 lg:px-6 py-3.5 border-b border-zinc-100',
        'transition-colors duration-100',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-900',
        isSelected
          ? 'bg-zinc-950 border-l-2 border-l-zinc-900'
          : 'hover:bg-zinc-50 border-l-2 border-l-transparent'
      )}
    >
      <div className="flex items-start justify-between gap-3 min-w-0">
        {/* Left: ID + Name + Payment */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={clsx(
                'text-xs font-mono font-semibold',
                isSelected ? 'text-zinc-200' : 'text-zinc-500'
              )}
            >
              {order.orderId}
            </span>
            <PaymentBadge type={order.paymentType} />
          </div>
          <p
            className={clsx(
              'text-sm font-semibold mt-0.5 truncate',
              isSelected ? 'text-white' : 'text-zinc-800'
            )}
          >
            {order.customerName}
          </p>
          <p
            className={clsx(
              'text-xs mt-0.5 truncate hidden sm:block',
              isSelected ? 'text-zinc-400' : 'text-zinc-400'
            )}
          >
            {order.email}
          </p>
        </div>

        {/* Right: Amount + Status + Date */}
        <div className="flex flex-col items-end gap-1 shrink-0">
          <span
            className={clsx(
              'text-sm font-semibold tabular-nums',
              isSelected ? 'text-white' : 'text-zinc-900'
            )}
          >
            {formatCurrency(order.totalAmount)}
          </span>
          <StatusBadge status={order.status} />
          <span
            className={clsx(
              'text-[10px] hidden md:block',
              isSelected ? 'text-zinc-500' : 'text-zinc-400'
            )}
          >
            {formatDate(order.createdAt)}
          </span>
        </div>
      </div>
    </button>
  );
}
