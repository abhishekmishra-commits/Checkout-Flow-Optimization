import type { CompletedOrder } from '../types/order';

const ORDER_STORAGE_KEY = 'shopease_completed_order';

export function storeCompletedOrder(order: CompletedOrder): void {
  try {
    sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
  } catch (error) {
    console.warn('[Purchase] Failed to store order in sessionStorage:', error);
  }
}

export function getStoredCompletedOrder(): CompletedOrder | null {
  try {
    const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CompletedOrder;
  } catch {
    return null;
  }
}

export function markOrderEventTracked(orderId: string): void {
  const order = getStoredCompletedOrder();
  if (order && order.orderId === orderId) {
    storeCompletedOrder({ ...order, eventTracked: true });
  }
}

export function clearStoredOrder(): void {
  try {
    sessionStorage.removeItem(ORDER_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function hasStoredOrder(): boolean {
  return getStoredCompletedOrder() !== null;
}
