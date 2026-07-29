import {
  Box,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import { useEffect } from 'react';

import { useSetAttribute } from 'vwo-fme-react-sdk';

import type { CheckoutStep } from '../types/checkout';
import { useCheckoutConfig } from '../hooks/useCheckoutConfig';

const stepLabels: Record<CheckoutStep, string> = {
  shipping_address: 'Shipping Address',
  shipping_method: 'Shipping Method',
  payment: 'Payment',
  review: 'Review Order',
};

const stepIcons: Record<CheckoutStep, React.ReactElement> = {
  shipping_address: <HomeOutlinedIcon />,
  shipping_method: <LocalShippingOutlinedIcon />,
  payment: <PaymentOutlinedIcon />,
  review: <RateReviewOutlinedIcon />,
};

interface CheckoutStepperProps {
  steps: CheckoutStep[];
  activeStep: number;
}

export default function CheckoutStepper({
  steps,
  activeStep,
}: CheckoutStepperProps) {
  const { config } = useCheckoutConfig();

  const attributeHook = useSetAttribute();

  console.log('✅ useSetAttribute Hook:', attributeHook);

  const { isReady, setAttribute } = attributeHook;

  useEffect(() => {
    console.group('🚀 VWO Attribute Test');

    console.log('SDK Ready:', isReady);
    console.log('setAttribute:', setAttribute);
    console.log('typeof setAttribute:', typeof setAttribute);

    if (!isReady) {
      console.warn('⏳ SDK not ready');
      console.groupEnd();
      return;
    }

    const attributes = {
      adults: Math.floor(Math.random() * 5) + 1,
      children: Math.floor(Math.random() * 3),
      infants: Math.floor(Math.random() * 2),
      pets: Math.floor(Math.random() * 2),
      roomType: 'Deluxe',
      loyaltyTier: 'Gold',
    };

    console.log('📤 Sending Attributes');
    console.table(attributes);

    try {
      const response = setAttribute(attributes);

      console.log('✅ setAttribute executed');
      console.log('Response:', response);
    } catch (err) {
      console.error('❌ setAttribute failed', err);
    }

    console.groupEnd();
  }, [isReady, setAttribute]);

  if (!config.show_progress_bar) {
    return null;
  }

  return (
    <Box sx={{ mb: 4 }}>
      <Stepper
        activeStep={activeStep}
        alternativeLabel
        sx={{
          '& .MuiStepLabel-label': { mt: 1 },
          display: { xs: 'none', sm: 'flex' },
        }}
      >
        {steps.map((step) => (
          <Step key={step}>
            <StepLabel
              StepIconComponent={() => (
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor:
                      steps.indexOf(step) <= activeStep
                        ? 'primary.main'
                        : 'grey.200',
                    color:
                      steps.indexOf(step) <= activeStep
                        ? 'white'
                        : 'text.secondary',
                  }}
                >
                  {stepIcons[step]}
                </Box>
              )}
            >
              {stepLabels[step]}
            </StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box
        sx={{
          display: { xs: 'block', sm: 'none' },
          textAlign: 'center',
        }}
      >
        <Typography variant="caption" color="text.secondary">
          Step {activeStep + 1} of {steps.length}
        </Typography>

        <Typography variant="subtitle1" fontWeight={600}>
          {stepLabels[steps[activeStep]]}
        </Typography>
      </Box>
    </Box>
  );
}