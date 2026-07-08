import type {
  CheckoutLayout,
  PaymentProvider,
  ShippingAddress,
  ShippingMethodType,
} from './checkout';

export interface CompletedOrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CompletedOrder {
  orderId: string;
  orderNumber: string;
  placedAt: string;
  purchaseDate: string;
  estimatedDelivery: string;
  items: CompletedOrderItem[];
  subtotal: number;
  shippingCost: number;
  totalAmount: number;
  currency: string;
  paymentProvider: PaymentProvider;
  paymentMethodLabel: string;
  maskedCard: string;
  cardHolder: string;
  shippingAddress: ShippingAddress;
  shippingMethod: ShippingMethodType | null;
  shippingMethodName: string | null;
  shippingEnabled: boolean;
  checkoutType: string;
  checkoutLayout: CheckoutLayout;
  eventTracked: boolean;
}

/** @deprecated Use CompletedOrder */
export type OrderSummary = Pick<
  CompletedOrder,
  'orderNumber' | 'estimatedDelivery' | 'placedAt'
>;

export interface PurchaseEventProperties {
  orderId: string;
  totalAmount: number;
  currency: string;
  paymentProvider: PaymentProvider;
  checkoutType: string;
  checkoutLayout: CheckoutLayout;
  itemCount: number;
  shippingEnabled: boolean;
  recommendedProductsShown: boolean;
}
