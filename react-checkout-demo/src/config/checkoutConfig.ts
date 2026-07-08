import type { CheckoutLayout, PaymentProvider } from '../types/checkout';
import type { VwoCheckoutVariables } from '../types/vwo';

/**
 * Fallback checkout configuration used when VWO SDK initialization
 * or feature evaluation fails.
 */
export const fallbackCheckoutVariables: VwoCheckoutVariables = {
  express_checkout_enabled: false,
  checkout_layout: 'classic' as CheckoutLayout,
  show_progress_bar: true,
  enable_guest_checkout: true,
  payment_provider: 'stripe' as PaymentProvider,
  recommended_products: false,
  shipping_step_enabled: true,
};
