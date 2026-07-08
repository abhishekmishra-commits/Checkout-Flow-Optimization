import {
  Box,
  Card,
  CardMedia,
  Divider,
  Typography,
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import type { CartItem } from '../types/cart';
import type { PaymentInfo, ShippingAddress, ShippingMethodType } from '../types/checkout';
import { shippingOptions } from '../data/shippingOptions';
import { formatCurrency } from '../utils/formatCurrency';
import { useCheckoutConfig } from '../hooks/useCheckoutConfig';
import { getPaymentProviderLabel } from '../services/vwo';

interface ReviewOrderProps {
  items: CartItem[];
  shippingAddress: ShippingAddress;
  shippingMethod: ShippingMethodType;
  paymentInfo: PaymentInfo;
  subtotal: number;
  shippingCost: number;
}

export default function ReviewOrder({
  items,
  shippingAddress,
  shippingMethod,
  paymentInfo,
  subtotal,
  shippingCost,
}: ReviewOrderProps) {
  const { config } = useCheckoutConfig();
  const shippingOption = shippingOptions.find((o) => o.id === shippingMethod);
  const total = subtotal + shippingCost;
  const maskedCard = paymentInfo.cardNumber
    ? `•••• •••• •••• ${paymentInfo.cardNumber.replace(/\s/g, '').slice(-4)}`
    : '—';

  const providerLabel = getPaymentProviderLabel(config.payment_provider);

  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Review Your Order
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Please review your order details before placing your order.
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: config.checkout_layout === 'minimal' ? 12 : 7 }}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            Products ({items.length})
          </Typography>
          {items.map((item) => (
            <Card key={item.productId} sx={{ display: 'flex', p: 2, mb: 1.5, gap: 2 }}>
              <CardMedia
                component="img"
                image={item.image}
                alt={item.name}
                sx={{ width: 72, height: 72, borderRadius: 1, objectFit: 'cover' }}
              />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="body2" fontWeight={600}>
                  {item.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Qty: {item.quantity}
                </Typography>
              </Box>
              <Typography variant="body2" fontWeight={600}>
                {formatCurrency(item.price * item.quantity)}
              </Typography>
            </Card>
          ))}

          {config.shipping_step_enabled && (
            <>
              <Divider sx={{ my: 3 }} />

              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Shipping Address
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {shippingAddress.fullName}
                <br />
                {shippingAddress.address}
                <br />
                {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}
                <br />
                {shippingAddress.country}
                <br />
                {shippingAddress.email} · {shippingAddress.phone}
              </Typography>

              <Divider sx={{ my: 3 }} />
              <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                Shipping Method
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {shippingOption?.name} — {shippingOption?.estimatedDays}
              </Typography>
            </>
          )}

          <Divider sx={{ my: 3 }} />

          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            Payment Method
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {providerLabel} — {maskedCard}
            <br />
            {paymentInfo.cardHolder}
          </Typography>
        </Grid>

        {config.checkout_layout !== 'minimal' && (
          <Grid size={{ xs: 12, md: 5 }}>
            <Card sx={{ p: 3, bgcolor: 'background.default' }}>
              <Typography variant="subtitle1" fontWeight={700} gutterBottom>
                Order Summary
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Subtotal</Typography>
                <Typography variant="body2">{formatCurrency(subtotal)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Shipping</Typography>
                <Typography variant="body2">
                  {shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}
                </Typography>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6" fontWeight={700}>
                  Total
                </Typography>
                <Typography variant="h6" fontWeight={700} color="secondary">
                  {formatCurrency(total)}
                </Typography>
              </Box>
            </Card>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}
