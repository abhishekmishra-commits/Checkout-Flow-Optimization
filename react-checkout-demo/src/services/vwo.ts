import type { IVWOContextModel, IVWOOptions, Flag } from 'vwo-fme-react-sdk';
import { fallbackCheckoutVariables } from '../config/checkoutConfig';
import type { CheckoutLayout, PaymentProvider } from '../types/checkout';
import type { ResolvedCheckoutConfig, SdkStatus, VwoCheckoutVariables } from '../types/vwo';

export const VWO_ACCOUNT_ID = '995166';
export const VWO_SDK_KEY = '89534224fb2eba29d9a51c6a2a50c5b6';
export const VWO_FEATURE_FLAG_KEY = 'checkoutFlowOptimization';
export const VWO_PURCHASE_EVENT = 'purchaseVwo';

export function createVwoConfig(): IVWOOptions {
  return {
    sdkKey: VWO_SDK_KEY,
    accountId: String(VWO_ACCOUNT_ID),
    logger: {
      level: 'debug',
    },
  };
}

export function generateUserId(): string {
  return `customer-${Math.floor(Math.random() * 1_000_000)}`;
}

export function createUserContext(userId: string): IVWOContextModel {
  return {
    id: userId,
    customVariables: {
      membership: 'gold',
      country: 'US',
      device: 'desktop',
    },
  };
}

/**
 * Converts the array returned by flag.getVariables() into a key-value map.
 * Uses getVariables() output only — does not call getVariable().
 */
export function parseVariablesFromFlag(
  rawVariables: Record<string, unknown>[],
): Record<string, unknown> {
  const result: Record<string, unknown> = {};

  for (const variable of rawVariables) {
    const record = variable as Record<string, unknown> & {
      getKey?: () => string;
      getValue?: () => unknown;
      k?: string;
      key?: string;
      val?: unknown;
      value?: unknown;
    };

    const key =
      (typeof record.getKey === 'function' ? record.getKey() : undefined) ??
      record.k ??
      record.key;

    const value =
      (typeof record.getValue === 'function' ? record.getValue() : undefined) ??
      record.val ??
      record.value;

    if (key) {
      result[key] = value;
    }
  }

  return result;
}

function toBoolean(value: unknown, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value;
  if (value === 'true' || value === 1 || value === '1') return true;
  if (value === 'false' || value === 0 || value === '0') return false;
  return fallback;
}

function toCheckoutLayout(value: unknown, fallback: CheckoutLayout): CheckoutLayout {
  if (value === 'classic' || value === 'modern' || value === 'minimal') {
    return value;
  }
  return fallback;
}

function toPaymentProvider(value: unknown, fallback: PaymentProvider): PaymentProvider {
  if (value === 'stripe' || value === 'paypal' || value === 'razorpay') {
    return value;
  }
  return fallback;
}

export function resolveCheckoutConfig(
  variables: Record<string, unknown> | null,
  useFallback: boolean,
): ResolvedCheckoutConfig {
  if (useFallback || !variables || Object.keys(variables).length === 0) {
    console.log('[VWO] Fallback Activated — using default checkout configuration');
    return { ...fallbackCheckoutVariables, isFallback: true };
  }

  const fb = fallbackCheckoutVariables;

  return {
    express_checkout_enabled: toBoolean(
      variables.express_checkout_enabled,
      fb.express_checkout_enabled,
    ),
    checkout_layout: toCheckoutLayout(variables.checkout_layout, fb.checkout_layout),
    show_progress_bar: toBoolean(variables.show_progress_bar, fb.show_progress_bar),
    enable_guest_checkout: toBoolean(
      variables.enable_guest_checkout,
      fb.enable_guest_checkout,
    ),
    payment_provider: toPaymentProvider(variables.payment_provider, fb.payment_provider),
    recommended_products: toBoolean(variables.recommended_products, fb.recommended_products),
    shipping_step_enabled: toBoolean(
      variables.shipping_step_enabled,
      fb.shipping_step_enabled,
    ),
    isFallback: false,
  };
}

export function evaluateFlag(
  flag: Flag | null | undefined,
  sdkReady: boolean,
  sdkStatus: SdkStatus,
): {
  config: ResolvedCheckoutConfig;
  variables: VwoCheckoutVariables;
  rawVariables: Record<string, unknown>;
  isEnabled: boolean;
  variationName: string;
} {
  const useFallback = !sdkReady || sdkStatus === 'error' || !flag;

  if (useFallback) {
    return {
      config: resolveCheckoutConfig(null, true),
      variables: fallbackCheckoutVariables,
      rawVariables: { ...fallbackCheckoutVariables },
      isEnabled: false,
      variationName: 'Fallback',
    };
  }

  try {
    const rawArray = flag.getVariables();
    const rawVariables = parseVariablesFromFlag(rawArray);
    const config = resolveCheckoutConfig(rawVariables, false);
    const isEnabled = flag.isEnabled();
    const variationName = extractVariationName(flag, config.checkout_layout);

    console.log('[VWO] Feature Evaluated:', VWO_FEATURE_FLAG_KEY);
    console.log('[VWO] Feature Enabled:', isEnabled);
    console.log('[VWO] Variation Name:', variationName);
    console.log('[VWO] Variables Received:', rawVariables);

    return {
      config,
      variables: {
        express_checkout_enabled: config.express_checkout_enabled,
        checkout_layout: config.checkout_layout,
        show_progress_bar: config.show_progress_bar,
        enable_guest_checkout: config.enable_guest_checkout,
        payment_provider: config.payment_provider,
        recommended_products: config.recommended_products,
        shipping_step_enabled: config.shipping_step_enabled,
      },
      rawVariables,
      isEnabled,
      variationName,
    };
  } catch (error) {
    console.error('[VWO] Feature evaluation failed:', error);
    console.log('[VWO] Fallback Activated');
    return {
      config: resolveCheckoutConfig(null, true),
      variables: fallbackCheckoutVariables,
      rawVariables: { ...fallbackCheckoutVariables },
      isEnabled: false,
      variationName: 'Fallback',
    };
  }
}

function extractVariationName(flag: Flag, layout: CheckoutLayout): string {
  const variation = (
    flag as unknown as {
      variation?: {
        getKey?: () => string;
        key?: string;
        n?: string;
        name?: string;
      };
    }
  ).variation;

  if (variation) {
    if (typeof variation.getKey === 'function') {
      const key = variation.getKey();
      if (key) return key;
    }
    if (variation.name) return variation.name;
    if (variation.n) return variation.n;
    if (variation.key) return variation.key;
  }

  return `Layout: ${layout}`;
}

export function getPaymentProviderLabel(provider: PaymentProvider): string {
  switch (provider) {
    case 'stripe':
      return 'Secure Payment using Stripe';
    case 'paypal':
      return 'Secure Payment using PayPal';
    case 'razorpay':
      return 'Secure Payment using Razorpay';
    default:
      return 'Secure Payment using Stripe';
  }
}

export function logSdkInitialized(): void {
  console.log('[VWO] SDK Initialized');
}

export function logGeneratedUserId(userId: string): void {
  console.log('[VWO] Generated User ID:', userId);
}
