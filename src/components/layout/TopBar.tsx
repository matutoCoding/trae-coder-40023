import { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, ChevronDown, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useStore } from '@/store/useStore';
import { PROCESS_MODULES, MODULE_LABELS } from '@/types';
import type { ProcessModule } from '@/types';

function getPageTitle(pathname: string): string {
  for (const mod of PROCESS_MODULES) {
    for (const sub of mod.subProcesses) {
      if (pathname === sub.path || pathname.startsWith(sub.path + '/')) {
        return `${MODULE_LABELS[mod.key]} - ${sub.label}`;
      }
    }
    if (pathname.startsWith(`/${mod.key}`)) {
      return MODULE_LABELS[mod.key];
    }
  }
  return '变压器制造管理';
}

export default function TopBar() {
  const location = useLocation();
  const { orders, selectedOrderId, setSelectedOrder } = useStore();
  const [orderOpen, setOrderOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOrder = orders.find((o) => o.orderId === selectedOrderId);
  const pageTitle = getPageTitle(location.pathname);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOrderOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header className="flex items-center h-14 px-4 bg-steel-800 border-b border-steel-600 shrink-0">
      <h1 className="text-steel-100 font-semibold text-base flex-1 truncate">
        {pageTitle}
      </h1>

      <div ref={dropdownRef} className="relative mr-4">
        <button
          onClick={() => setOrderOpen(!orderOpen)}
          className="flex items-center gap-2 px-3 py-1.5 rounded bg-steel-700 text-steel-200 text-sm hover:bg-steel-600 transition-colors"
        >
          <span className="max-w-[160px] truncate">
            {selectedOrder
              ? `${selectedOrder.orderId} - ${selectedOrder.transformerModel}`
              : '选择订单'}
          </span>
          <ChevronDown className={cn('w-4 h-4 transition-transform', orderOpen && 'rotate-180')} />
        </button>

        {orderOpen && (
          <div className="absolute right-0 top-full mt-1 w-72 bg-steel-700 border border-steel-600 rounded shadow-lg z-50 max-h-64 overflow-y-auto">
            {orders.map((order) => (
              <button
                key={order.orderId}
                onClick={() => {
                  setSelectedOrder(order.orderId);
                  setOrderOpen(false);
                }}
                className={cn(
                  'w-full text-left px-3 py-2 text-sm transition-colors',
                  order.orderId === selectedOrderId
                    ? 'text-amber-500 bg-steel-600'
                    : 'text-steel-200 hover:bg-steel-600/60'
                )}
              >
                <div className="font-medium">{order.orderId}</div>
                <div className="text-xs text-steel-300">
                  {order.transformerModel} · {order.customer}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <button className="relative mr-4 p-1.5 text-steel-300 hover:text-amber-400 transition-colors">
        <Bell className="w-5 h-5" />
        <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-status-error text-white text-[10px] rounded-full flex items-center justify-center">
          3
        </span>
      </button>

      <div className="flex items-center gap-2 text-steel-200">
        <div className="w-8 h-8 rounded-full bg-steel-600 flex items-center justify-center">
          <User className="w-4 h-4" />
        </div>
        <span className="text-sm hidden sm:inline">生产管理员</span>
      </div>
    </header>
  );
}
