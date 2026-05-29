import { useEffect } from 'react';
import type { Order } from '../../types/order';
import { OrderDetailPanel } from './OrderDetailPanel';

interface MobileDetailDrawerProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDetailDrawer({
  order,
  isOpen,
  onClose,
}: MobileDetailDrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 z-30 bg-black/40 backdrop-blur-sm transition-opacity duration-200
          lg:hidden
          ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Order details"
        className={`
          fixed inset-y-0 right-0 z-40 w-full max-w-md bg-white shadow-2xl
          flex flex-col
          transition-transform duration-300 ease-out
          lg:hidden
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <OrderDetailPanel
          order={order}
          state={order ? 'ready' : 'idle'}
          onClose={onClose}
        />
      </div>
    </>
  );
}
