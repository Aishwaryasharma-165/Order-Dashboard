# Orders Dashboard

A merchant-facing internal tool for searching, filtering, browsing, and inspecting orders. Built as a React assignment with a focus on clean architecture, correct async handling, and production-ready patterns.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| TypeScript | Type safety throughout |
| Vite | Dev server and build tool |
| React Router v7 | URL-based filter state |
| Tailwind CSS v4 | Styling |
| Lucide React | Icons |
| Vitest | Test runner |
| React Testing Library | Component testing |

---

## Setup Steps

### Prerequisites

- Node.js 18 or higher
- npm 9 or higher

### Install and run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

App runs at `http://localhost:5173`.

### Other commands

```bash
# Run tests
npm test

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Project Structure

```
src/
├── api/                  # Mock API layer (fetchOrders, fetchOrderById)
│   └── errors.ts         # Typed ApiError interface + toApiError helper
├── components/
│   ├── common/           # Shared UI: Button, Badge, Section
│   ├── details/          # OrderDetailPanel, MobileDetailDrawer, LineItems, etc.
│   ├── filters/          # FilterBar, SearchBar, PaymentFilter, DateRangeFilter
│   ├── layout/           # TopBar
│   ├── orders/           # OrdersList, OrderRow, Pagination
│   └── states/           # Skeletons, EmptyState, ErrorState, ErrorBoundary
├── hooks/
│   ├── useOrders.ts      # Paginated + filtered orders list with async states
│   ├── useOrderDetail.ts # Single order detail with async states
│   ├── useUrlFilters.ts  # Filter + selection state synced to URL
│   └── useDebounce.ts    # Debounce hook for search input
├── pages/
│   └── OrdersDashboard.tsx
├── services/             # Mock API functions with simulated delay
├── types/                # Order, FilterState TypeScript types
├── enums/                # OrderStatus, PaymentType, SearchType
├── data/                 # MOCK_ORDERS static data
├── constants/            # PAGE_SIZE, badge styles, search options
└── test/
    ├── index.ts           # Testing Library jest-dom setup
    └── OrdersDashboard.test.tsx
```

---

## Features

### Orders List
- Paginated list of orders (configurable page size via `PAGE_SIZE` constant)
- Each row shows: order ID, customer name, payment type, status, amount, date
- Skeleton loader while fetching
- Empty state when no results match
- Error state with retry action

### Filters
- Payment type filter: All / COD / Prepaid
- Search by: Order ID, Phone, Email, AWB Number
- Date range filter: from / to
- All filters sync to URL — shareable, bookmarkable, refresh-safe
- Active filter count badge on reset button
- Reset clears all filters and selection

### Order Details Panel
- Click any order row to open the detail panel (desktop: right panel, mobile: slide-in drawer)
- Shows: customer info, shipping address, line items, payment summary, order timeline
- Skeleton while loading, error state on failure
- Selected order persisted in URL (`?selected=ORD1001`)

### Async State Handling
- Four states per data operation: `loading`, `ready`, `empty`, `error`
- Loading state always takes priority — empty state never flashes during transitions
- Stale responses discarded via `AbortController`
- Retry support on error

---

## Assumptions Made

- **Single page app** — no server-side rendering required; all filtering happens client-side against mock data.
- **Mock API simulates real behavior** — `fetchOrders` and `fetchOrderById` include a configurable delay (`SIMULATED_DELAY_MS`) to replicate network latency. The filtering logic mirrors what a real backend would do.
- **Page resets to 1 on filter change** — changing any filter resets pagination to page 1, which is the standard expected behavior.
- **Selected order scoped to current page** — if an order is selected and the user navigates to a page where it doesn't appear, the detail panel goes idle. This matches the assignment's "no longer available" requirement.
- **Search is case-insensitive and trimmed** — handled in the mock API, would be handled server-side in production.
- **COD filter on reset clears selection** — a full reset is an explicit "start over" action, so clearing the selected order is intentional rather than surprising.
- **Mobile drawer is separate from desktop panel** — both render the same `OrderDetailPanel` content; the drawer is a presentation wrapper only.

---

## Tradeoffs

### URL state for filters instead of localStorage
Filters (payment type, search, date range, selected order) are stored in the URL rather than `localStorage`. This makes them shareable and bookmarkable, works correctly with browser back/forward, and requires no cleanup logic. The tradeoff is slightly more complex URL parsing code in `useUrlFilters`, but the behavior is more correct.

### Derived selection state instead of a correction effect
`effectiveSelectedOrderId` is computed during render by checking whether the stored order ID exists in the current results, rather than running a `useEffect` to clear stale selection. This avoids a cascading render and makes the logic easier to follow. The tradeoff is a `useMemo` that runs on every render, which is acceptable given the small array size.

### Mock API in services layer
The API delay and filtering logic live in `src/services/orders.ts` behind the same interface a real API client would use. This means swapping in a real HTTP client later requires changing only that file. The tradeoff is that the mock data is imported directly, so bundle size would increase slightly in dev — not a concern for an internal tool.

### No global state library
All state is managed with `useState`, `useMemo`, custom hooks, and URL params. For this scope this is cleaner than introducing Redux or Zustand. The tradeoff is that deeply nested components can't access order data without prop drilling, but the current component tree is shallow enough that this isn't a problem.

### Debounce at the dashboard level, not inside the hook
The `useDebounce` call lives in `OrdersDashboard` rather than inside `useOrders`. This makes `useOrders` a pure data hook that accepts whatever params it receives, which makes it easier to test in isolation and reuse elsewhere.

---

## What I Would Improve With More Time

- **Real API integration** — replace the mock service with an actual HTTP client (fetch/axios), add request/response type validation, and handle HTTP error codes properly.
- **Optimistic updates** — for status changes or order edits, update the UI immediately and reconcile with server response.
- **Virtualized list** — for large order volumes, replace the paginated list with a virtualized scrollable list using `@tanstack/virtual`.
- **More granular error handling** — distinguish between network errors, 404s, and 500s with different UI messages and recovery paths.
- **Accessibility audit** — verify keyboard navigation through the full filter + list + detail flow, ensure focus is managed correctly when the drawer opens/closes.
- **End-to-end tests** — add Playwright tests for the full filter → select → detail flow to complement the unit-level RTL tests.
- **Configurable page size** — let the user choose how many orders appear per page.

---

## Test Cases

Tests are in `src/test/OrdersDashboard.test.tsx` and run with Vitest + React Testing Library.

The API delay is mocked to zero and `useDebounce` is mocked to return values immediately, so tests run fast without fake timers.

### Test 1 — Search by Order ID shows only the matching order (positive)
Types a known order ID into the search input and verifies only that order appears. Confirms the search filter reaches the mock API and non-matching rows are removed from the list.

### Test 2 — Payment filter shows only COD orders (positive)
Clicks the COD filter button and verifies all visible order IDs belong to COD orders, and no Prepaid order IDs appear. Confirms the payment filter works end-to-end.

### Test 3 — Reset after filter shows skeleton then restores full list (positive + transition)
Applies COD filter, then clicks reset. Immediately after reset the skeleton must be visible and the empty state must not appear. After the fetch settles the full list is restored. This tests the fix for the empty state flash bug.

### Test 4 — Search with no match shows empty state (negative)
Types a non-existent order ID. Verifies the empty state appears after the fetch settles, and no real order IDs are visible. Also confirms the empty state does not appear during the loading window — testing correct state priority (loading → empty, never empty → loading).

---

## AI Usage Note

AI tooling (Claude) was used throughout this assignment for code generation, debugging lint errors, and test authoring. All generated code was reviewed, understood, and in several cases corrected — particularly around the `react-hooks/set-state-in-effect` lint rule, fake timer conflicts with `waitFor`, and the `eslint-disable` removals. The architectural decisions (URL state over localStorage, derived selection state, ref pattern for params) were reasoned through iteratively rather than accepted as-is.