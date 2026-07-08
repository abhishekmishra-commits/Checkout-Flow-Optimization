import type { CheckoutStep } from '../types/checkout';
import type { ResolvedCheckoutConfig } from '../types/vwo';

export function buildCheckoutSteps(config: ResolvedCheckoutConfig): CheckoutStep[] {
  if (config.express_checkout_enabled) {
    return ['payment'];
  }

  const steps: CheckoutStep[] = [];

  if (config.shipping_step_enabled) {
    steps.push('shipping_address', 'shipping_method');
  }

  steps.push('payment', 'review');
  return steps;
}
