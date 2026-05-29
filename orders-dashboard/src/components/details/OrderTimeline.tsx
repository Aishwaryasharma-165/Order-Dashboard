import { OrderStatus } from '../../enums';
import { type TimelineEvent } from '../../types/order';
import { formatDateTime } from '../../utils';
import { CheckCircle2, Clock, Truck, XCircle, Loader2 } from 'lucide-react';

interface OrderTimelineProps {
  events: TimelineEvent[];
}

function getEventIcon(status: string) {
  switch (status as OrderStatus) {
    case OrderStatus.Delivered:
      return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
    case OrderStatus.Shipped:
      return <Truck className="h-4 w-4 text-indigo-500" />;
    case OrderStatus.Processing:
      return <Loader2 className="h-4 w-4 text-blue-500" />;
    case OrderStatus.Cancelled:
      return <XCircle className="h-4 w-4 text-red-400" />;
    case OrderStatus.Pending:
    default:
      return <Clock className="h-4 w-4 text-amber-500" />;
  }
}

export function OrderTimeline({ events }: OrderTimelineProps) {
  const reversed = [...events].reverse();

  return (
    <ol className="relative space-y-0" aria-label="Order timeline">
      {reversed.map((event, idx) => {
        const isLast = idx === reversed.length - 1;
        return (
          <li key={idx} className="relative flex gap-3 pb-4 last:pb-0">
            {!isLast && (
              <div
                className="absolute left-[15px] top-6 bottom-0 w-px bg-zinc-100"
                aria-hidden="true"
              />
            )}

            <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-zinc-100">
              {getEventIcon(event.status)}
            </div>

            <div className="flex flex-col justify-center min-w-0">
              <p className="text-xs font-semibold text-zinc-700">
                {event.status}
              </p>
              <time
                className="text-[10px] text-zinc-400 mt-0.5"
                dateTime={event.time}
              >
                {formatDateTime(event.time)}
              </time>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
