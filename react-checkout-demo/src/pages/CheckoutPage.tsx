import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CircularProgress,
  Container,
  Divider,
  Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import CheckoutStepper from '../components/CheckoutStepper';
import ShippingForm from '../components/ShippingForm';
import ShippingMethod from '../components/ShippingMethod';
import PaymentForm from '../components/PaymentForm';
import ReviewOrder from '../components/ReviewOrder';
import RecommendedProducts from '../components/RecommendedProducts';
import { useCart } from '../context/CartContext';
import { useCheckout } from '../context/CheckoutContext';
import { useCheckoutConfig } from '../hooks/useCheckoutConfig';
import { useCompletePurchase } from '../hooks/useCompletePurchase';
import type { PaymentInfo, ShippingAddress } from '../types/checkout';
import { formatCurrency } from '../utils/formatCurrency';
import { getCheckoutLayoutStyles } from '../utils/checkoutLayoutStyles';

function validateAddress(address: ShippingAddress): Partial<Record<keyof ShippingAddress, string>> {
  const errors: Partial<Record<keyof ShippingAddress, string>> = {};
  if (!address.fullName.trim()) errors.fullName = 'Full name is required';
  if (!address.email.trim() || !/\S+@\S+\.\S+/.test(address.email))
    errors.email = 'Valid email is required';
  if (!address.phone.trim()) errors.phone = 'Phone is required';
  if (!address.address.trim()) errors.address = 'Address is required';
  if (!address.city.trim()) errors.city = 'City is required';
  if (!address.state.trim()) errors.state = 'State is required';
  if (!address.zipCode.trim()) errors.zipCode = 'Zip code is required';
  if (!address.country.trim()) errors.country = 'Country is required';
  return errors;
}

function validatePayment(payment: PaymentInfo): Partial<Record<keyof PaymentInfo, string>> {
  const errors: Partial<Record<keyof PaymentInfo, string>> = {};
  if (!payment.cardHolder.trim()) errors.cardHolder = 'Card holder name is required';
  const cardDigits = payment.cardNumber.replace(/\s/g, '');
  if (cardDigits.length < 16) errors.cardNumber = 'Valid card number is required';
  if (!/^\d{2}\/\d{2}$/.test(payment.expiry)) errors.expiry = 'Use MM/YY format';
  if (payment.cvv.length < 3) errors.cvv = 'Valid CVV is required';
  return errors;
}

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal } = useCart();
  const { config } = useCheckoutConfig();
  const { completePurchase, isProcessing } = useCompletePurchase();
  const layoutStyles = getCheckoutLayoutStyles(config.checkout_layout);
  const {
    currentStep,
    currentStepIndex,
    steps,
    shippingAddress,
    shippingMethod,
    paymentInfo,
    shippingCost,
    setShippingAddress,
    setShippingMethod,
    setPaymentInfo,
    nextStep,
    prevStep,
  } = useCheckout();

  const [addressErrors, setAddressErrors] = useState<
    Partial<Record<keyof ShippingAddress, string>>
  >({});
  const [paymentErrors, setPaymentErrors] = useState<
    Partial<Record<keyof PaymentInfo, string>>
  >({});

  useEffect(() => {
    // Only redirect when the user lands on checkout with an empty cart,
    // not after a completed purchase (cart is cleared after navigation).
    if (items.length === 0 && !isProcessing) {
      navigate('/cart', { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const total = subtotal + shippingCost;
  const isExpress = config.express_checkout_enabled;
  const isLastStep = isExpress ? currentStep === 'payment' : currentStep === 'review';

  const handlePlaceOrder = async () => {
    if (isExpress) {
      const errors = validatePayment(paymentInfo);
      setPaymentErrors(errors);
      if (Object.keys(errors).length > 0) return;
    }
    await completePurchase();
  };

  const handleContinue = async () => {
    if (currentStep === 'shipping_address') {
      const errors = validateAddress(shippingAddress);
      setAddressErrors(errors);
      if (Object.keys(errors).length > 0) return;
      nextStep();
    } else if (currentStep === 'shipping_method') {
      nextStep();
    } else if (currentStep === 'payment') {
      const errors = validatePayment(paymentInfo);
      setPaymentErrors(errors);
      if (Object.keys(errors).length > 0) return;

      if (isExpress) {
        await handlePlaceOrder();
        return;
      }
      nextStep();
    } else if (currentStep === 'review') {
      await handlePlaceOrder();
    }
  };

  const checkoutTitle = isExpress ? 'Express Checkout' : 'Checkout';

  return (
    <Container maxWidth="lg" sx={layoutStyles.pageSx}>
      <Typography variant="h4" sx={layoutStyles.titleSx}>
        {checkoutTitle}
      </Typography>

      {isExpress && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Fast checkout — enter payment details to complete your order.
        </Typography>
      )}

      <CheckoutStepper steps={steps} activeStep={currentStepIndex} />

      <Box sx={layoutStyles.gridSx}>
        <Card sx={layoutStyles.cardSx}>
          {currentStep === 'shipping_address' && (
            <ShippingForm
              address={shippingAddress}
              onChange={setShippingAddress}
              errors={addressErrors}
            />
          )}
          {currentStep === 'shipping_method' && (
            <ShippingMethod selected={shippingMethod} onChange={setShippingMethod} />
          )}
          {currentStep === 'payment' && (
            <PaymentForm
              payment={paymentInfo}
              onChange={setPaymentInfo}
              errors={paymentErrors}
            />
          )}
          {currentStep === 'review' && (
            <ReviewOrder
              items={items}
              shippingAddress={shippingAddress}
              shippingMethod={shippingMethod}
              paymentInfo={paymentInfo}
              subtotal={subtotal}
              shippingCost={shippingCost}
            />
          )}

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              mt: 4,
              gap: 2,
            }}
          >
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={currentStepIndex === 0 ? () => navigate('/cart') : prevStep}
              sx={layoutStyles.buttonSx}
              disabled={isProcessing}
            >
              {currentStepIndex === 0 ? 'Back to Cart' : 'Back'}
            </Button>
            <Button
              variant="contained"
              color="secondary"
              endIcon={
                isProcessing ? (
                  <CircularProgress size={20} color="inherit" />
                ) : !isLastStep ? (
                  <ArrowForwardIcon />
                ) : undefined
              }
              onClick={handleContinue}
              sx={layoutStyles.buttonSx}
              disabled={isProcessing}
            >
              {isProcessing
                ? 'Processing...'
                : isLastStep
                  ? 'Place Order'
                  : 'Continue'}
            </Button>
          </Box>
        </Card>

        {config.checkout_layout !== 'minimal' && (
          <Card
            sx={{
              p: 3,
              position: { md: 'sticky' },
              top: 88,
              ...layoutStyles.cardSx,
            }}
          >
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Order Total
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2">Subtotal ({items.length} items)</Typography>
              <Typography variant="body2">{formatCurrency(subtotal)}</Typography>
            </Box>
            {config.shipping_step_enabled && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body2">Shipping</Typography>
                <Typography variant="body2">
                  {shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}
                </Typography>
              </Box>
            )}
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6" fontWeight={700}>
                Total
              </Typography>
              <Typography variant="h6" fontWeight={700} color="secondary">
                {formatCurrency(total)}
              </Typography>
            </Box>

            {config.recommended_products && (
              <RecommendedProducts cartItems={items} />
            )}
          </Card>
        )}
      </Box>
    </Container>
  );
}
