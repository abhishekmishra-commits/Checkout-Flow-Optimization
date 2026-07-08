export type CheckoutLayout = 'classic' | 'modern' | 'minimal';
export type PaymentProvider = 'stripe' | 'paypal' | 'razorpay';

export type ShippingMethodType = 'standard' | 'express' | 'next_day';

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaymentInfo {
  cardHolder: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

export interface ShippingOption {
  id: ShippingMethodType;
  name: string;
  description: string;
  price: number;
  estimatedDays: string;
}

export type CheckoutStep =
  | 'shipping_address'
  | 'shipping_method'
  | 'payment'
  | 'review';

export interface OrderSummary {
  orderNumber: string;
  estimatedDelivery: string;
  placedAt: string;
}
