import { RotateCcw } from 'lucide-react';
import type { FilterState } from '../../types/order';
import { PaymentFilter } from './PaymentFilter';
import { SearchBar } from './SearchBar';
import { DateRangeFilter } from './DateRangeFilter';
import { Button } from '../common/Button';
import type { PaymentType, SearchType } from '../../enums';

interface FilterBarProps {
  filters: FilterState;
  onPaymentTypeChange: (val: PaymentType | 'All') => void;
  onSearchTypeChange: (val: SearchType) => void;
  onSearchQueryChange: (val: string) => void;
  onDateFromChange: (val: string) => void;
  onDateToChange: (val: string) => void;
  onReset: () => void;
  activeFilterCount: number;
}

export function FilterBar({
  filters,
  onPaymentTypeChange,
  onSearchTypeChange,
  onSearchQueryChange,
  onDateFromChange,
  onDateToChange,
  onReset,
  activeFilterCount,
}: FilterBarProps) {
  return (
    <div className="border-b border-zinc-200 bg-white px-4 lg:px-6 py-4">
      {/* Row 1: Payment + Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="shrink-0">
          <PaymentFilter
            value={filters.paymentType}
            onChange={onPaymentTypeChange}
          />
        </div>

        <div className="flex-1 min-w-0">
          <SearchBar
            searchType={filters.searchType}
            searchQuery={filters.searchQuery}
            onSearchTypeChange={onSearchTypeChange}
            onSearchQueryChange={onSearchQueryChange}
            onClear={() => onSearchQueryChange('')}
          />
        </div>
      </div>

      {/* Row 2: Date + Reset */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end gap-3 mt-3">
        <div className="flex-1 min-w-0 max-w-sm">
          <DateRangeFilter
            dateFrom={filters.dateFrom}
            dateTo={filters.dateTo}
            onDateFromChange={onDateFromChange}
            onDateToChange={onDateToChange}
          />
        </div>

        {activeFilterCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="flex items-center gap-1.5 text-zinc-500 hover:text-zinc-800 self-end"
            aria-label="Reset all filters"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
            <span className="inline-flex items-center justify-center h-4 w-4 rounded-full bg-zinc-200 text-zinc-600 text-[10px] font-semibold">
              {activeFilterCount}
            </span>
          </Button>
        )}
      </div>
    </div>
  );
}
