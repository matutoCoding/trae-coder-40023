import { create } from 'zustand';
import { STAGE_ORDER } from '@/types';
import type { ProductionOrder, ProcessRecord, SubProcess, ProcessModule, InspectionResult } from '@/types';
import { mockOrders, mockRecords } from '@/data/mockData';

interface AppState {
  orders: ProductionOrder[];
  records: ProcessRecord[];
  selectedOrderId: string | null;
  sidebarCollapsed: boolean;

  setSelectedOrder: (orderId: string) => void;
  toggleSidebar: () => void;
  addRecord: (record: Omit<ProcessRecord, 'recordId' | 'timestamp'>) => void;
  updateRecordResult: (recordId: string, result: InspectionResult) => void;
  advanceStage: (orderId: string) => void;
  getRecordsByOrder: (orderId: string) => ProcessRecord[];
  getRecordsBySubProcess: (orderId: string, subProcess: SubProcess) => ProcessRecord[];
  getOrderById: (orderId: string) => ProductionOrder | undefined;
  getModuleProgress: (orderId: string, module: ProcessModule) => number;
}

const STORAGE_KEY = 'transformer-mgmt-data';

function loadFromStorage(): { orders: ProductionOrder[]; records: ProcessRecord[] } | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // ignore
  }
  return null;
}

function saveToStorage(orders: ProductionOrder[], records: ProcessRecord[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ orders, records }));
  } catch {
    // ignore
  }
}

const initialData = loadFromStorage();
const initialOrders = initialData?.orders ?? mockOrders;
const initialRecords = initialData?.records ?? mockRecords;

export const useStore = create<AppState>((set, get) => ({
  orders: initialOrders,
  records: initialRecords,
  selectedOrderId: initialOrders[0]?.orderId ?? null,
  sidebarCollapsed: false,

  setSelectedOrder: (orderId) => set({ selectedOrderId: orderId }),

  toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

  addRecord: (record) => {
    const newRecord: ProcessRecord = {
      ...record,
      recordId: `REC-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    set((state) => {
      const newRecords = [...state.records, newRecord];
      saveToStorage(state.orders, newRecords);
      return { records: newRecords };
    });
  },

  updateRecordResult: (recordId, result) => {
    set((state) => {
      const newRecords = state.records.map((r) =>
        r.recordId === recordId ? { ...r, result } : r
      );
      saveToStorage(state.orders, newRecords);
      return { records: newRecords };
    });
  },

  advanceStage: (orderId) => {
    set((state) => {
      const order = state.orders.find((o) => o.orderId === orderId);
      if (!order) return state;

      const currentIdx = STAGE_ORDER.indexOf(order.currentStage);
      if (currentIdx >= STAGE_ORDER.length - 1) {
        const newOrders = state.orders.map((o) =>
          o.orderId === orderId
            ? { ...o, status: 'completed' as const, completedStages: [...o.completedStages, o.currentStage] }
            : o
        );
        saveToStorage(newOrders, state.records);
        return { orders: newOrders };
      }

      const nextStage = STAGE_ORDER[currentIdx + 1];
      const newOrders = state.orders.map((o) =>
        o.orderId === orderId
          ? {
              ...o,
              currentStage: nextStage,
              completedStages: [...o.completedStages, o.currentStage],
            }
          : o
      );
      saveToStorage(newOrders, state.records);
      return { orders: newOrders };
    });
  },

  getRecordsByOrder: (orderId) => get().records.filter((r) => r.orderId === orderId),

  getRecordsBySubProcess: (orderId, subProcess) =>
    get().records.filter((r) => r.orderId === orderId && r.subProcess === subProcess),

  getOrderById: (orderId) => get().orders.find((o) => o.orderId === orderId),

  getModuleProgress: (orderId, module) => {
    const order = get().getOrderById(orderId);
    if (!order) return 0;
    if (order.completedStages.includes(module)) return 100;
    if (order.currentStage === module) return 50;
    return 0;
  },
}));
