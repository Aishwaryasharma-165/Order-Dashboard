import type { LineItem } from '../../types/order';
import { formatCurrency } from '../../utils';
import { Package } from 'lucide-react';

interface LineItemsProps {
  items: LineItem[];
}

export function LineItems({ items }: LineItemsProps) {
  return (
    <div className="space-y-2" role="list" aria-label="Order items">
      {items.map((item, idx) => (
        <div
          key={idx}
          role="listitem"
          className="flex items-center gap-3 py-2 border-b border-zinc-50 last:border-0"
        >

          <div className="h-11 w-11 rounded-lg bg-zinc-100 flex items-center justify-center shrink-0">
            <Package className="h-5 w-5 text-zinc-300" strokeWidth={1.5} />
          </div>

  
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-zinc-800 truncate">
              {item.name}
            </p>
            <p className="text-xs text-zinc-400 mt-0.5">
              Qty: {item.qty} × {formatCurrency(item.price)}
            </p>
          </div>

          <span className="text-sm font-semibold text-zinc-800 tabular-nums shrink-0">
            {formatCurrency(item.qty * item.price)}
          </span>
        </div>
      ))}
    </div>
  );
}
