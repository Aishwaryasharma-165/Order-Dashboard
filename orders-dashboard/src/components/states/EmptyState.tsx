import { PackageSearch, AlertCircle } from 'lucide-react';
import { Button } from '../common/Button';

interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset?: () => void;
}

export function EmptyState({
  title = 'No orders found',
  description = 'Try adjusting your filters or search query.',
  onReset,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="h-14 w-14 rounded-2xl bg-zinc-100 flex items-center justify-center mb-4">
        <PackageSearch className="h-7 w-7 text-zinc-400" strokeWidth={1.5} />
      </div>
      <h3 className="text-sm font-semibold text-zinc-700 mb-1">{title}</h3>
      <p className="text-xs text-zinc-400 max-w-xs">{description}</p>
      {onReset && (
        <Button
          variant="secondary"
          size="sm"
          onClick={onReset}
          className="mt-5"
        >
          Reset filters
        </Button>
      )}
    </div>
  );
}

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message = 'Something went wrong while loading orders.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="h-14 w-14 rounded-2xl bg-red-50 flex items-center justify-center mb-4">
        <AlertCircle className="h-7 w-7 text-red-400" strokeWidth={1.5} />
      </div>
      <h3 className="text-sm font-semibold text-zinc-700 mb-1">
        Failed to load
      </h3>
      <p className="text-xs text-zinc-400 max-w-xs">{message}</p>
      {onRetry && (
        <Button
          variant="secondary"
          size="sm"
          onClick={onRetry}
          className="mt-5"
        >
          Try again
        </Button>
      )}
    </div>
  );
}

export function NoSelectionState() {
  return (
    <div className="flex flex-col items-center justify-center h-full py-20 px-6 text-center">
      <div className="h-14 w-14 rounded-2xl bg-zinc-100 flex items-center justify-center mb-4">
        <PackageSearch className="h-7 w-7 text-zinc-300" strokeWidth={1.5} />
      </div>
      <h3 className="text-sm font-semibold text-zinc-400 mb-1">
        Select an order
      </h3>
      <p className="text-xs text-zinc-300 max-w-xs">
        Click any order from the list to view its details here.
      </p>
    </div>
  );
}

export function DetailErrorState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-3 px-6 text-center">
      <p className="text-sm font-medium text-zinc-700">Failed to load order</p>
      <p className="text-xs text-zinc-400">
        Select the order again to retry.
      </p>
    </div>
  );
}
