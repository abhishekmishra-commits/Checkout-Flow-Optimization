import type { OrderSummary, ShippingMethodType } from '../types/checkout';
import {
  createCompletedOrder,
  generateOrderId,
  getEstimatedDelivery,
} from './purchaseService';

/** @deprecated Use createCompletedOrder from purchaseService */
export function generateOrderNumber(): string {
  return generateOrderId();
}

export { getEstimatedDelivery };

/** @deprecated Use createCompletedOrder from purchaseService */
export function createOrderSummary(method: ShippingMethodType): OrderSummary {
  const placedAt = new Date().toISOString();
  const orderId = generateOrderId();
  return {
    orderNumber: orderId,
    estimatedDelivery: getEstimatedDelivery(method),
    placedAt,
  };
}

export { createCompletedOrder };
