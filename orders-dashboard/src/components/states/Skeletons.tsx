import { clsx } from '../../utils';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={clsx(
        'animate-pulse rounded bg-zinc-100',
        className
      )}
      aria-hidden="true"
    />
  );
}

export function OrderRowSkeleton() {
  return (
    <div className="flex items-center gap-4 px-4 lg:px-6 py-4 border-b border-zinc-100">
      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center gap-3">
          <Skeleton className="h-3.5 w-20" />
          <Skeleton className="h-5 w-16 rounded" />
        </div>
        <Skeleton className="h-3 w-32" />
      </div>
      <div className="hidden sm:flex flex-col items-end gap-2">
        <Skeleton className="h-3.5 w-16" />
        <Skeleton className="h-5 w-14 rounded" />
      </div>
      <Skeleton className="h-3 w-20 hidden md:block" />
    </div>
  );
}

/**
 * Displays a loading skeleton for the orders list.
 * Shows multiple placeholder rows while orders are being fetched.
 */
export function OrderListSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div aria-busy="true" aria-label="Loading orders">
      {Array.from({ length: count }).map((_, index) => (
        <OrderRowSkeleton key={index} />
      ))}
    </div>
  );
}

export function OrderDetailSkeleton() {
  return (
    <div className="p-5 space-y-6" aria-busy="true" aria-label="Loading order details">
      {/* Header */}
      <div className="space-y-2">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-3 w-40" />
      </div>

      {/* Customer */}
      <div className="space-y-2.5">
        <Skeleton className="h-3 w-20" />
        <div className="space-y-1.5">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/4" />
          <Skeleton className="h-3 w-2/3" />
        </div>
      </div>

      {/* Items */}
      <div className="space-y-2.5">
        <Skeleton className="h-3 w-16" />
        {[1, 2].map((i) => (
          <div key={i} className="flex gap-3">
            <Skeleton className="h-12 w-12 rounded-md shrink-0" />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="space-y-2">
        <Skeleton className="h-3 w-24" />
        <div className="space-y-1.5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex justify-between">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-3 w-12" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
