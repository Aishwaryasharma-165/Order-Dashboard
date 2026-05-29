import { ShoppingBag } from 'lucide-react';

export function TopBar() {
  return (
    <header className="h-14 border-b border-zinc-200 bg-white flex items-center px-4 lg:px-6 shrink-0 z-20">
      <div className="flex items-center gap-2.5">
        <div className="h-7 w-7 rounded-lg bg-zinc-900 flex items-center justify-center">
          <ShoppingBag className="h-4 w-4 text-white" strokeWidth={2} />
        </div>
        <span className="text-sm font-semibold text-zinc-900 tracking-tight">
          OrderOps
        </span>
        <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-zinc-100 text-zinc-500 ml-1">
          Internal
        </span>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <span className="hidden md:block text-xs text-zinc-400">
          Merchant Dashboard
        </span>
        <div className="h-7 w-7 rounded-full bg-zinc-200 flex items-center justify-center">
          <span className="text-[10px] font-semibold text-zinc-600">OP</span>
        </div>
      </div>
    </header>
  );
}
