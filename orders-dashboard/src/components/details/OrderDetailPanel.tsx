import { X, MapPin, User, Phone, Mail } from 'lucide-react';
import type { Order } from '../../types/order';
import { StatusBadge, PaymentBadge } from '../common/Badge';
import { SectionHeader, Divider } from '../common/Section';
import { LineItems } from './LineItems';
import { PaymentSummary } from './PaymentSummary';
import { OrderTimeline } from './OrderTimeline';
import { OrderDetailSkeleton } from '../states/Skeletons';
import { DetailErrorState, NoSelectionState } from '../states/EmptyState';
import { formatDate } from '../../utils';

type DetailState = 'idle' | 'loading' | 'ready' | 'error';

interface OrderDetailPanelProps {
  order: Order | null;
  state: DetailState;
  onClose?: () => void;
}

export function OrderDetailPanel({
  order,
  state,
  onClose,
}: OrderDetailPanelProps) {
  if (state === 'loading') return <OrderDetailSkeleton />;
  if (state === 'error')   return <DetailErrorState />;
  if (state === 'idle' || !order) return <NoSelectionState />;

  return (
    <div className="flex flex-col h-full">
      {/* Panel header */}
      <div className="px-5 py-4 border-b border-zinc-100 flex items-start justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-sm font-bold text-zinc-900 font-mono">
              {order.orderId}
            </h2>
            <StatusBadge status={order.status} />
            <PaymentBadge type={order.paymentType} />
          </div>
          <p className="text-xs text-zinc-400 mt-0.5">
            Placed on {formatDate(order.createdAt)} · AWB:{' '}
            <span className="font-mono">{order.awbNumber}</span>
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order details"
            className="shrink-0 p-1.5 rounded-md text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto min-h-0 px-5 py-4 space-y-5">
        {/* Customer Details */}
        <section aria-labelledby="customer-heading">
          <SectionHeader title="Customer" id="customer-heading" />
          <div className="space-y-2">
            <InfoRow icon={<User className="h-3.5 w-3.5" />} value={order.customerName} />
            <InfoRow icon={<Phone className="h-3.5 w-3.5" />} value={order.phone} />
            <InfoRow icon={<Mail className="h-3.5 w-3.5" />} value={order.email} isEmail />
          </div>
        </section>

        <Divider />

        {/* Shipping Address */}
        <section aria-labelledby="shipping-heading">
          <SectionHeader title="Shipping Address" id="shipping-heading" />
          <div className="flex gap-2">
            <MapPin className="h-3.5 w-3.5 text-zinc-400 shrink-0 mt-0.5" />
            <p className="text-xs text-zinc-700 leading-relaxed">
              {order.shippingAddress}
            </p>
          </div>
        </section>

        <Divider />

        {/* Line Items */}
        <section aria-labelledby="items-heading">
          <SectionHeader
            title="Items"
            subtitle={`${order.lineItems.length} item${order.lineItems.length !== 1 ? 's' : ''}`}
            id="items-heading"
          />
          <LineItems items={order.lineItems} />
        </section>

        <Divider />

        {/* Payment Summary */}
        <section aria-labelledby="payment-heading">
          <SectionHeader title="Payment Summary" id="payment-heading" />
          <PaymentSummary summary={order.paymentSummary} />
        </section>

        <Divider />

        {/* Timeline */}
        <section aria-labelledby="timeline-heading">
          <SectionHeader title="Order Timeline" id="timeline-heading" />
          <OrderTimeline events={order.orderTimeline} />
        </section>
      </div>
    </div>
  );
}

interface InfoRowProps {
  icon: React.ReactNode;
  value: string;
  isEmail?: boolean;
}

function InfoRow({ icon, value, isEmail }: InfoRowProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-zinc-400">{icon}</span>
      {isEmail ? (
        <a
          href={`mailto:${value}`}
          className="text-xs text-zinc-700 hover:text-zinc-900 underline underline-offset-2 truncate"
        >
          {value}
        </a>
      ) : (
        <span className="text-xs text-zinc-700 truncate">{value}</span>
      )}
    </div>
  );
}
