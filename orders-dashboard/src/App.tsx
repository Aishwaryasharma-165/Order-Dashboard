import { BrowserRouter } from 'react-router-dom';
import { OrdersDashboard } from './pages/OrdersDashboard';
import { ErrorBoundary } from './components/states/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <OrdersDashboard />
      </BrowserRouter>
    </ErrorBoundary>
  );
}