import type { CheckoutLayout, PaymentProvider } from './checkout';

export interface VwoCheckoutVariables {
  express_checkout_enabled: boolean;
  checkout_layout: CheckoutLayout;
  show_progress_bar: boolean;
  enable_guest_checkout: boolean;
  payment_provider: PaymentProvider;
  recommended_products: boolean;
  shipping_step_enabled: boolean;
}

export interface ResolvedCheckoutConfig extends VwoCheckoutVariables {
  isFallback: boolean;
}

export type SdkStatus = 'initializing' | 'ready' | 'error';
