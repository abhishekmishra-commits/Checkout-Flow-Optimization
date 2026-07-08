import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  CheckoutStep,
  OrderSummary,
  PaymentInfo,
  ShippingAddress,
  ShippingMethodType,
} from '../types/checkout';
import { createOrderSummary } from '../services/orderService';
import { shippingOptions } from '../data/shippingOptions';
import { useCheckoutConfig } from '../hooks/useCheckoutConfig';
import { buildCheckoutSteps } from '../utils/checkoutSteps';

export { shippingOptions };

const emptyAddress: ShippingAddress = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  country: 'United States',
};

const emptyPayment: PaymentInfo = {
  cardHolder: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
};

interface CheckoutContextValue {
  currentStep: CheckoutStep;
  shippingAddress: ShippingAddress;
  shippingMethod: ShippingMethodType;
  paymentInfo: PaymentInfo;
  orderSummary: OrderSummary | null;
  shippingCost: number;
  setShippingAddress: (address: ShippingAddress) => void;
  setShippingMethod: (method: ShippingMethodType) => void;
  setPaymentInfo: (payment: PaymentInfo) => void;
  goToStep: (step: CheckoutStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  placeOrder: () => OrderSummary;
  resetCheckout: () => void;
  steps: CheckoutStep[];
  currentStepIndex: number;
}

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const { config } = useCheckoutConfig();
  const steps = useMemo(() => buildCheckoutSteps(config), [config]);

  const [currentStep, setCurrentStep] = useState<CheckoutStep>(steps[0]);
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>(emptyAddress);
  const [shippingMethod, setShippingMethod] = useState<ShippingMethodType>('standard');
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>(emptyPayment);
  const [orderSummary, setOrderSummary] = useState<OrderSummary | null>(null);

  useEffect(() => {
    setCurrentStep(steps[0]);
  }, [steps]);

  const shippingCost = useMemo(() => {
    if (!config.shipping_step_enabled) return 0;
    const option = shippingOptions.find((o) => o.id === shippingMethod);
    return option?.price ?? 0;
  }, [shippingMethod, config.shipping_step_enabled]);

  const currentStepIndex = steps.indexOf(currentStep);

  const goToStep = useCallback((step: CheckoutStep) => {
    setCurrentStep(step);
  }, []);

  const nextStep = useCallback(() => {
    const idx = steps.indexOf(currentStep);
    if (idx < steps.length - 1) {
      setCurrentStep(steps[idx + 1]);
    }
  }, [currentStep, steps]);

  const prevStep = useCallback(() => {
    const idx = steps.indexOf(currentStep);
    if (idx > 0) {
      setCurrentStep(steps[idx - 1]);
    }
  }, [currentStep, steps]);

  const placeOrder = useCallback((): OrderSummary => {
    const summary = createOrderSummary(
      config.shipping_step_enabled ? shippingMethod : 'standard',
    );
    setOrderSummary(summary);
    return summary;
  }, [shippingMethod, config.shipping_step_enabled]);

  const resetCheckout = useCallback(() => {
    setCurrentStep(steps[0]);
    setShippingAddress(emptyAddress);
    setShippingMethod('standard');
    setPaymentInfo(emptyPayment);
    setOrderSummary(null);
  }, [steps]);

  const value = useMemo(
    () => ({
      currentStep,
      shippingAddress,
      shippingMethod,
      paymentInfo,
      orderSummary,
      shippingCost,
      setShippingAddress,
      setShippingMethod,
      setPaymentInfo,
      goToStep,
      nextStep,
      prevStep,
      placeOrder,
      resetCheckout,
      steps,
      currentStepIndex,
    }),
    [
      currentStep,
      shippingAddress,
      shippingMethod,
      paymentInfo,
      orderSummary,
      shippingCost,
      goToStep,
      nextStep,
      prevStep,
      placeOrder,
      resetCheckout,
      steps,
      currentStepIndex,
    ],
  );

  return (
    <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>
  );
}

export function useCheckout(): CheckoutContextValue {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error('useCheckout must be used within a CheckoutProvider');
  }
  return context;
}
