import type { CartItem } from '../types/cart';
import type {
  CheckoutLayout,
  PaymentInfo,
  PaymentProvider,
  ShippingAddress,
  ShippingMethodType,
} from '../types/checkout';
import type { CompletedOrder } from '../types/order';
import { shippingOptions } from '../data/shippingOptions';
import { getPaymentProviderLabel } from './vwo';

export function generateOrderId(): string {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `ORD-${digits}`;
}

export function getEstimatedDelivery(method: ShippingMethodType): string {
  const option = shippingOptions.find((o) => o.id === method);
  const days = option?.id === 'next_day' ? 1 : option?.id === 'express' ? 3 : 7;
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatPurchaseDate(date: Date = new Date()): string {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function maskCardNumber(cardNumber: string): string {
  const digits = cardNumber.replace(/\s/g, '');
  if (digits.length < 4) return '•••• •••• •••• ••••';
  return `•••• •••• •••• ${digits.slice(-4)}`;
}

export async function simulatePurchase(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 700));
}

interface CreateOrderParams {
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  shippingAddress: ShippingAddress;
  shippingMethod: ShippingMethodType;
  paymentInfo: PaymentInfo;
  paymentProvider: PaymentProvider;
  shippingEnabled: boolean;
  expressCheckoutEnabled: boolean;
  checkoutLayout: CheckoutLayout;
}

export function createCompletedOrder(params: CreateOrderParams): CompletedOrder {
  const orderId = generateOrderId();
  const placedAt = new Date().toISOString();
  const method = params.shippingEnabled ? params.shippingMethod : 'standard';
  const shippingOption = shippingOptions.find((o) => o.id === method);

  return {
    orderId,
    orderNumber: orderId,
    placedAt,
    purchaseDate: formatPurchaseDate(new Date(placedAt)),
    estimatedDelivery: getEstimatedDelivery(method),
    items: params.items.map((item) => ({
      productId: item.productId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    })),
    subtotal: params.subtotal,
    shippingCost: params.shippingEnabled ? params.shippingCost : 0,
    totalAmount: params.subtotal + (params.shippingEnabled ? params.shippingCost : 0),
    currency: 'USD',
    paymentProvider: params.paymentProvider,
    paymentMethodLabel: getPaymentProviderLabel(params.paymentProvider),
    maskedCard: maskCardNumber(params.paymentInfo.cardNumber),
    cardHolder: params.paymentInfo.cardHolder,
    shippingAddress: params.shippingAddress,
    shippingMethod: params.shippingEnabled ? params.shippingMethod : null,
    shippingMethodName: params.shippingEnabled ? (shippingOption?.name ?? null) : null,
    shippingEnabled: params.shippingEnabled,
    checkoutType: params.expressCheckoutEnabled ? 'Express Checkout' : 'Classic Checkout',
    checkoutLayout: params.checkoutLayout,
    eventTracked: false,
  };
}

export function buildPurchaseEventProperties(
  order: CompletedOrder,
  itemCount: number,
  shippingEnabled: boolean,
  recommendedProductsShown: boolean,
): Record<string, string | number | boolean> {
  return {
    orderId: order.orderId,
    totalAmount: order.totalAmount,
    currency: order.currency,
    paymentProvider: order.paymentProvider,
    checkoutType: order.checkoutType,
    checkoutLayout: order.checkoutLayout,
    itemCount,
    shippingEnabled,
    recommendedProductsShown,
  };
}

export function logPurchaseStarted(): void {
  console.log('[Purchase] Purchase Started');
}

export function logPurchaseCompleted(orderId: string): void {
  console.log('[Purchase] Purchase Completed');
  console.log('[Purchase] Generated Order ID:', orderId);
}

export function logEventPayload(payload: Record<string, string | number | boolean>): void {
  console.log('[Purchase] Event Payload:', payload);
}

export function logVwoEventTriggered(): void {
  console.log('[Purchase] VWO Purchase Event Triggered Successfully');
}
