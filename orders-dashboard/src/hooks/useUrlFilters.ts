import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { type FilterState } from '../types/order';
import { PaymentType, SearchType } from '../enums';

const DEFAULT_FILTERS: FilterState = {
  paymentType: 'All',
  searchType: SearchType.OrderId,
  searchQuery: '',
  dateFrom: '',
  dateTo: '',
};

const VALID_PAYMENT_TYPES = new Set<string>(['All', ...Object.values(PaymentType)]);
const VALID_SEARCH_TYPES = new Set<string>(Object.values(SearchType));

/**
 * Parses URL search parameters into a FilterState object.
 * Validates payment type and search type against allowed values, falling back to defaults.
 * Returns all filter values with defaults applied for missing parameters.
 */
function parseFilters(params: URLSearchParams): FilterState {
  const paymentTypeParam = params.get('paymentType') ?? '';
  const searchTypeParam = params.get('searchType') ?? '';

  return {
    paymentType: VALID_PAYMENT_TYPES.has(paymentTypeParam)
      ? (paymentTypeParam as FilterState['paymentType'])
      : DEFAULT_FILTERS.paymentType,

    searchType: VALID_SEARCH_TYPES.has(searchTypeParam)
      ? (searchTypeParam as SearchType)
      : DEFAULT_FILTERS.searchType,

    searchQuery: params.get('search') ?? DEFAULT_FILTERS.searchQuery,
    dateFrom: params.get('dateFrom') ?? DEFAULT_FILTERS.dateFrom,
    dateTo: params.get('dateTo') ?? DEFAULT_FILTERS.dateTo,
  };
}

/**
 * Converts filter state to URL search parameters.
 * Only includes filters that differ from defaults to keep URLs clean and readable.
 * Skips empty searches, default payment types, and unset dates.
 */
function toParams(
  filters: FilterState,
  selectedOrderId: string | null,
): Record<string, string> {
  const urlParams: Record<string, string> = {};

  if (filters.paymentType !== 'All') {
    urlParams.paymentType = filters.paymentType;
  }

  if (filters.searchType !== SearchType.OrderId) {
    urlParams.searchType = filters.searchType;
  }

  if (filters.searchQuery.trim()) {
    urlParams.search = filters.searchQuery.trim();
  }

  if (filters.dateFrom) {
    urlParams.dateFrom = filters.dateFrom;
  }

  if (filters.dateTo) {
    urlParams.dateTo = filters.dateTo;
  }

  if (selectedOrderId) {
    urlParams.selected = selectedOrderId;
  }

  return urlParams;
}

interface UseUrlFiltersResult {
  filters: FilterState;
  selectedOrderId: string | null;
  setFilter: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  setSelectedOrderId: (id: string | null) => void;
  resetFilters: () => void;
  activeFilterCount: number;
}

export function useUrlFilters(): UseUrlFiltersResult {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = parseFilters(searchParams);
  const selectedOrderId = searchParams.get('selected');

  const setFilter = useCallback(
    <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
      setSearchParams((previousParams) => {
        const currentFilters = parseFilters(previousParams);
        const currentSelected = previousParams.get('selected');
        const updatedFilters = { ...currentFilters, [key]: value };
        return toParams(updatedFilters, currentSelected);
      }, { replace: true });
    },
    [setSearchParams],
  );

  const setSelectedOrderId = useCallback(
    (id: string | null) => {
      setSearchParams((previousParams) => {
        const currentFilters = parseFilters(previousParams);
        return toParams(currentFilters, id);
      }, { replace: true });
    },
    [setSearchParams],
  );

  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const activeFilterCount = [
    filters.paymentType !== 'All',
    filters.searchQuery.trim() !== '',
    filters.dateFrom !== '',
    filters.dateTo !== '',
  ].filter(Boolean).length;

  return {
    filters,
    selectedOrderId,
    setFilter,
    setSelectedOrderId,
    resetFilters,
    activeFilterCount,
  };
}