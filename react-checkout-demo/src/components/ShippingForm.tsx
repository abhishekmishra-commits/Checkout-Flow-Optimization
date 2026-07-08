import {
  Box,
  TextField,
  Typography,
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import type { ShippingAddress } from '../types/checkout';
import { useCheckoutConfig } from '../hooks/useCheckoutConfig';

interface ShippingFormProps {
  address: ShippingAddress;
  onChange: (address: ShippingAddress) => void;
  errors: Partial<Record<keyof ShippingAddress, string>>;
}

export default function ShippingForm({ address, onChange, errors }: ShippingFormProps) {
  const { config } = useCheckoutConfig();

  const handleChange =
    (field: keyof ShippingAddress) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange({ ...address, [field]: e.target.value });
    };

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Shipping Address
      </Typography>

      {config.enable_guest_checkout && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Checking out as a guest — no account required.
        </Typography>
      )}

      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Full Name"
            value={address.fullName}
            onChange={handleChange('fullName')}
            error={!!errors.fullName}
            helperText={errors.fullName}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            value={address.email}
            onChange={handleChange('email')}
            error={!!errors.email}
            helperText={errors.email}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Phone"
            type="tel"
            value={address.phone}
            onChange={handleChange('phone')}
            error={!!errors.phone}
            helperText={errors.phone}
            required
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Address"
            value={address.address}
            onChange={handleChange('address')}
            error={!!errors.address}
            helperText={errors.address}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="City"
            value={address.city}
            onChange={handleChange('city')}
            error={!!errors.city}
            helperText={errors.city}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 3 }}>
          <TextField
            fullWidth
            label="State"
            value={address.state}
            onChange={handleChange('state')}
            error={!!errors.state}
            helperText={errors.state}
            required
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 3 }}>
          <TextField
            fullWidth
            label="Zip Code"
            value={address.zipCode}
            onChange={handleChange('zipCode')}
            error={!!errors.zipCode}
            helperText={errors.zipCode}
            required
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Country"
            value={address.country}
            onChange={handleChange('country')}
            error={!!errors.country}
            helperText={errors.country}
            required
          />
        </Grid>
      </Grid>
    </Box>
  );
}
