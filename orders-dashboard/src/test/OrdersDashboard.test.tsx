import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { OrdersDashboard } from '../pages/OrdersDashboard';
import { MOCK_ORDERS } from '../data/orders';
import { PaymentType } from '../enums';

vi.mock('../services/orders', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/orders')>();
  return {
    ...actual,
    fetchOrders: async (params: Parameters<typeof actual.fetchOrders>[0]) => {
      return actual.fetchOrders({ ...params });
    },
    fetchOrderById: async (id: string) => {
      return actual.fetchOrderById(id);
    },
  };
});

vi.mock('../hooks/useDebounce', () => ({
  useDebounce: <T,>(value: T) => value,
}));

function renderDashboard(initialUrl = '/') {
  return render(
    <MemoryRouter initialEntries={[initialUrl]}>
      <OrdersDashboard />
    </MemoryRouter>,
  );
}

async function waitForListReady() {
  await waitFor(() => {
    expect(screen.queryByLabelText('Loading orders')).not.toBeInTheDocument();
  });
}

test('searching by order ID shows only the matching order', async () => {
  const user = userEvent.setup();
  renderDashboard();
  await waitForListReady();

  const target = MOCK_ORDERS[0]; // ORD1001

  const searchInput = screen.getByRole('textbox', { name: /search by order id/i });
  await user.type(searchInput, target.orderId);

  await waitForListReady();

  expect(screen.getByText(target.orderId)).toBeInTheDocument();

  const otherOrder = MOCK_ORDERS.find((o) => o.orderId === 'ORD1005')!;
  expect(screen.queryByText(otherOrder.orderId, { exact: true })).not.toBeInTheDocument();
});

test('filtering by COD shows only COD orders and hides Prepaid orders', async () => {
  const user = userEvent.setup();
  renderDashboard();
  await waitForListReady();

  await user.click(screen.getByRole('button', { name: /^cod$/i }));
  await waitForListReady();

  const codOrders = MOCK_ORDERS.filter((o) => o.paymentType === PaymentType.COD);
  const prepaidOrders = MOCK_ORDERS.filter((o) => o.paymentType === PaymentType.Prepaid);

  expect(screen.getByText(codOrders[0].orderId)).toBeInTheDocument();

  for (const order of prepaidOrders) {
    expect(screen.queryByText(order.orderId, { exact: true })).not.toBeInTheDocument();
  }
});

test('reset after COD filter shows loading state then restores all orders', async () => {
  const user = userEvent.setup();
  renderDashboard();
  await waitForListReady();

  await user.click(screen.getByRole('button', { name: /^cod$/i }));
  await waitForListReady();

  await user.click(screen.getByRole('button', { name: /reset all filters/i }));

  expect(screen.getByLabelText('Loading orders')).toBeInTheDocument();
  expect(screen.queryByText('No orders found')).not.toBeInTheDocument();

  await waitForListReady();
  expect(screen.getByText(MOCK_ORDERS[0].orderId)).toBeInTheDocument();
});

test('searching for a non-existent order ID shows the empty state', async () => {
  const user = userEvent.setup();
  renderDashboard();
  await waitForListReady();

  const searchInput = screen.getByRole('textbox', { name: /search by order id/i });
  await user.type(searchInput, 'ORD9999');

  await waitFor(() => {
    expect(screen.getByText('No orders found')).toBeInTheDocument();
  });

  expect(screen.queryByText(/^ORD1/)).not.toBeInTheDocument();
});