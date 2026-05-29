import { useState, useMemo } from 'react';
import { PAGE_SIZE } from '../constants';
import { TopBar } from '../components/layout/TopBar';
import { FilterBar } from '../components/filters/FilterBar';
import { OrdersList } from '../components/orders/OrdersList';
import { OrderDetailPanel } from '../components/details/OrderDetailPanel';
import { MobileDetailDrawer } from '../components/details/MobileDetailDrawer';
import { PaymentType } from '../enums';
import { useOrders } from '../hooks/useOrders';
import { useOrderDetail } from '../hooks/useOrderDetail';
import { useDebounce } from '../hooks/useDebounce';
import { useUrlFilters } from '../hooks/useUrlFilters';

const SEARCH_DEBOUNCE_MS = 400;

export function OrdersDashboard() {
  const {
    filters,
    selectedOrderId,
    setFilter,
    setSelectedOrderId,
    resetFilters,
    activeFilterCount,
  } = useUrlFilters();

  const [currentPage, setCurrentPage] = useState(1);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const debouncedSearchQuery = useDebounce(filters.searchQuery, SEARCH_DEBOUNCE_MS);

  const { orders, totalItems, status: listStatus, retry: retryList } = useOrders({
    page: currentPage,
    pageSize: PAGE_SIZE,
    paymentType: filters.paymentType,
    searchType: filters.searchType,
    searchQuery: debouncedSearchQuery,
    dateFrom: filters.dateFrom,
    dateTo: filters.dateTo,
  });


  const effectiveSelectedOrderId = useMemo(() => {
    if (!selectedOrderId) {
      return null;
    }

    const orderExists = orders.some((order) => order.orderId === selectedOrderId);
    return orderExists ? selectedOrderId : null;
  }, [orders, selectedOrderId]);

  const { order: selectedOrder, status: detailStatus } = useOrderDetail(effectiveSelectedOrderId);

  function handleOrderSelect(orderId: string) {
    setSelectedOrderId(orderId);
    setIsDrawerOpen(true);
  }

  function handleDrawerClose() {
    setIsDrawerOpen(false);
  }

  function handleReset() {
    resetFilters(); 
    setCurrentPage(1);
  }

  function handlePageChange(page: number) {
    setCurrentPage(page);
  }

  return (
    <div className="flex flex-col h-screen bg-zinc-50 overflow-hidden">
      <TopBar />

      <FilterBar
        filters={filters}
        onPaymentTypeChange={(val) => {
          setFilter('paymentType', val as PaymentType | 'All');
          setCurrentPage(1);
        }}
        onSearchTypeChange={(val) => {
          setFilter('searchType', val);
        }}
        onSearchQueryChange={(val) => {
          setFilter('searchQuery', val);
          setCurrentPage(1);
        }}
        onDateFromChange={(val) => {
          setFilter('dateFrom', val);
          setCurrentPage(1);
        }}
        onDateToChange={(val) => {
          setFilter('dateTo', val);
          setCurrentPage(1);
        }}
        onReset={handleReset}
        activeFilterCount={activeFilterCount}
      />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <main
          className="flex flex-col flex-1 min-w-0 bg-white border-r border-zinc-200 lg:max-w-[480px] xl:max-w-[520px]"
          aria-label="Orders list"
        >
          <OrdersList
            orders={orders}
            selectedOrderId={effectiveSelectedOrderId}
            onOrderSelect={(order) => handleOrderSelect(order.orderId)}
            currentPage={currentPage}
            totalItems={totalItems}
            onPageChange={handlePageChange}
            state={listStatus}
            onRetry={retryList}
            onResetFilters={handleReset}
          />
        </main>

        <aside
          className="hidden lg:flex flex-col flex-1 min-w-0 bg-white"
          aria-label="Order details"
        >
          <OrderDetailPanel order={selectedOrder} state={detailStatus} />
        </aside>
      </div>

      <MobileDetailDrawer
        order={selectedOrder}
        isOpen={isDrawerOpen}
        onClose={handleDrawerClose}
      />
    </div>
  );
}