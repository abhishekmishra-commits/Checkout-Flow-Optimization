import {
  Alert,
  Box,
  TextField,
  Typography,
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import type { PaymentInfo } from '../types/checkout';
import { useCheckoutConfig } from '../hooks/useCheckoutConfig';
import { getPaymentProviderLabel } from '../services/vwo';

interface PaymentFormProps {
  payment: PaymentInfo;
  onChange: (payment: PaymentInfo) => void;
  errors: Partial<Record<keyof PaymentInfo, string>>;
}

export default function PaymentForm({ payment, onChange, errors }: PaymentFormProps) {
  const { config } = useCheckoutConfig();

  const handleChange =
    (field: keyof PaymentInfo) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      let value = e.target.value;

      if (field === 'cardNumber') {
        value = value.replace(/\D/g, '').slice(0, 16);
        value = value.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
      } else if (field === 'expiry') {
        value = value.replace(/\D/g, '').slice(0, 4);
        if (value.length >= 2) {
          value = `${value.slice(0, 2)}/${value.slice(2)}`;
        }
      } else if (field === 'cvv') {
        value = value.replace(/\D/g, '').slice(0, 4);
      }

      onChange({ ...payment, [field]: value });
    };

  const providerLabel = getPaymentProviderLabel(config.payment_provider);

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Payment
      </Typography>

      <Alert
        severity="info"
        icon={<LockOutlinedIcon />}
        sx={{ mb: 3, borderRadius: 2 }}
      >
        {providerLabel}
      </Alert>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Card Holder Name"
            value={payment.cardHolder}
            onChange={handleChange('cardHolder')}
            error={!!errors.cardHolder}
            helperText={errors.cardHolder}
            required
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Card Number"
            value={payment.cardNumber}
            onChange={handleChange('cardNumber')}
            error={!!errors.cardNumber}
            helperText={errors.cardNumber}
            placeholder="1234 5678 9012 3456"
            required
            inputProps={{ inputMode: 'numeric' }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Expiry Date"
            value={payment.expiry}
            onChange={handleChange('expiry')}
            error={!!errors.expiry}
            helperText={errors.expiry}
            placeholder="MM/YY"
            required
            inputProps={{ inputMode: 'numeric' }}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="CVV"
            value={payment.cvv}
            onChange={handleChange('cvv')}
            error={!!errors.cvv}
            helperText={errors.cvv}
            placeholder="123"
            required
            inputProps={{ inputMode: 'numeric' }}
            type="password"
          />
        </Grid>
      </Grid>

      <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
        This is a demo checkout. No real payment will be processed.
      </Typography>
    </Box>
  );
}
