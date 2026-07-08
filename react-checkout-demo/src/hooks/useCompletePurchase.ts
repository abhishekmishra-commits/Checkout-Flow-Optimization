import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTrackEvent } from 'vwo-fme-react-sdk';
import { useCart } from '../context/CartContext';
import { useCheckout } from '../context/CheckoutContext';
import { useCheckoutConfig } from '../hooks/useCheckoutConfig';
import {
  buildPurchaseEventProperties,
  createCompletedOrder,
  logEventPayload,
  logPurchaseCompleted,
  logPurchaseStarted,
  logVwoEventTriggered,
  simulatePurchase,
} from '../services/purchaseService';
import {
  storeCompletedOrder,
} from '../services/orderStorage';
import { VWO_PURCHASE_EVENT } from '../services/vwo';
import type { CompletedOrder } from '../types/order';

export function useCompletePurchase() {
  const navigate = useNavigate();
  const { items, subtotal, clearCart } = useCart();
  const {
    shippingAddress,
    shippingMethod,
    paymentInfo,
    shippingCost,
    resetCheckout,
  } = useCheckout();
  const { config, variables } = useCheckoutConfig();
  const { trackEvent, isReady: trackEventReady } = useTrackEvent();

  const [isProcessing, setIsProcessing] = useState(false);
  const processingRef = useRef(false);

  const completePurchase = useCallback(async (): Promise<CompletedOrder | null> => {
    if (processingRef.current || items.length === 0) {
      return null;
    }

    processingRef.current = true;
    setIsProcessing(true);
    logPurchaseStarted();

    try {
      await simulatePurchase();

      const order = createCompletedOrder({
        items,
        subtotal,
        shippingCost,
        shippingAddress,
        shippingMethod,
        paymentInfo,
        paymentProvider: config.payment_provider,
        shippingEnabled: config.shipping_step_enabled,
        expressCheckoutEnabled: config.express_checkout_enabled,
        checkoutLayout: config.checkout_layout,
      });

      logPurchaseCompleted(order.orderId);

      const eventProperties = buildPurchaseEventProperties(
        order,
        items.length,
        variables.shipping_step_enabled,
        variables.recommended_products,
      );

      logEventPayload(eventProperties);

      storeCompletedOrder(order);

      try {
        if (trackEventReady) {
          await trackEvent(VWO_PURCHASE_EVENT, eventProperties);
          logVwoEventTriggered();
          order.eventTracked = true;
          storeCompletedOrder(order);
        }
      } catch (vwoError) {
        console.warn('[Purchase] VWO event failed, continuing to confirmation:', vwoError);
      }

      // Navigate BEFORE clearing cart to avoid checkout empty-cart redirect race
      navigate('/success', { replace: true, state: { order } });
      clearCart();
      resetCheckout();
      return order;
    } catch (error) {
      console.error('[Purchase] Purchase failed:', error);
      return null;
    } finally {
      processingRef.current = false;
      setIsProcessing(false);
    }
  }, [
    items,
    subtotal,
    shippingCost,
    shippingAddress,
    shippingMethod,
    paymentInfo,
    config,
    variables,
    trackEvent,
    trackEventReady,
    clearCart,
    resetCheckout,
    navigate,
  ]);

  return { completePurchase, isProcessing };
}
