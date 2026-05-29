import type { PaymentSummary as PaymentSummaryType } from '../../types/order';
import { formatCurrency } from '../../utils';
import { Divider } from '../common/Section';

interface PaymentSummaryProps {
  summary: PaymentSummaryType;
}

export function PaymentSummary({ summary }: PaymentSummaryProps) {
  return (
    <div className="space-y-1">
      <SummaryRow label="Subtotal" value={formatCurrency(summary.subtotal)} />
      <SummaryRow label="Shipping" value={summary.shipping === 0 ? 'Free' : formatCurrency(summary.shipping)} />
      <SummaryRow label="Tax" value={summary.tax === 0 ? '—' : formatCurrency(summary.tax)} />
      <Divider className="my-2" />
      <div className="flex items-center justify-between py-1">
        <span className="text-sm font-semibold text-zinc-800">Total</span>
        <span className="text-sm font-bold text-zinc-900 tabular-nums">
          {formatCurrency(summary.total)}
        </span>
      </div>
    </div>
  );
}

interface SummaryRowProps {
  label: string;
  value: string;
}

function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-xs text-zinc-500">{label}</span>
      <span className="text-xs text-zinc-700 font-medium tabular-nums">{value}</span>
    </div>
  );
}
