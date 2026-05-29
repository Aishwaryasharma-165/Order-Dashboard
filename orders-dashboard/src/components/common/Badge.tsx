
import { ORDER_STATUS_STYLES, PAYMENT_TYPE_STYLES } from '../../constants';
import type { StatusBadgeProps, PaymentBadgeProps } from '../../types';
import { clsx } from '../../utils';


export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium tracking-wide',
        ORDER_STATUS_STYLES[status],
        className
      )}
    >
      {status}
    </span>
  );
}

export function PaymentBadge({ type, className }: PaymentBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium tracking-wide',
        PAYMENT_TYPE_STYLES[type],
        className
      )}
    >
      {type}
    </span>
  );
}
