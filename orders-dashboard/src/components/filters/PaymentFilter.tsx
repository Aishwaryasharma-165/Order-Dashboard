
import { PAYMENT_FILTER_OPTIONS } from '../../constants';
import type { PaymentType } from '../../enums';
import { clsx } from '../../utils';

interface PaymentFilterProps {
  value: PaymentType | 'All';
  onChange: (value: PaymentType | 'All') => void;
}

export function PaymentFilter({ value, onChange }: PaymentFilterProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-xs font-medium text-zinc-500 uppercase tracking-wide">
        Payment
      </span>
      <div
        className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5"
        role="group"
        aria-label="Payment type filter"
      >
        {PAYMENT_FILTER_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={value === option}
            className={clsx(
              'px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-150',
              'focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-1',
              value === option
                ? 'bg-white text-zinc-900 shadow-sm border border-zinc-200'
                : 'text-zinc-500 hover:text-zinc-700'
            )}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
