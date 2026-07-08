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

export default function CheckoutStepper({ steps, activeStep }: CheckoutStepperProps) {
  const { config } = useCheckoutConfig();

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
                      steps.indexOf(step) <= activeStep ? 'primary.main' : 'grey.200',
                    color:
                      steps.indexOf(step) <= activeStep ? 'white' : 'text.secondary',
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

      <Box sx={{ display: { xs: 'block', sm: 'none' }, textAlign: 'center' }}>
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
