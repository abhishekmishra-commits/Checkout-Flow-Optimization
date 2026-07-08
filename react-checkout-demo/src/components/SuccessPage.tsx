import {
  Box,
  Button,
  Card,
  CardMedia,
  Divider,
  Typography,
  keyframes,
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import PaymentOutlinedIcon from '@mui/icons-material/PaymentOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import { Link as RouterLink } from 'react-router-dom';
import type { CompletedOrder } from '../types/order';
import { formatCurrency } from '../utils/formatCurrency';

const scaleIn = keyframes`
  0% { transform: scale(0); opacity: 0; }
  60% { transform: scale(1.15); }
  100% { transform: scale(1); opacity: 1; }
`;

const fadeUp = keyframes`
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`;

interface SuccessPageProps {
  order: CompletedOrder;
}

export default function SuccessPage({ order }: SuccessPageProps) {
  return (
    <Box sx={{ py: { xs: 4, md: 6 } }}>
      <Box
        sx={{
          textAlign: 'center',
          mb: 5,
          animation: `${fadeUp} 0.5s ease-out`,
        }}
      >
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 96,
            height: 96,
            borderRadius: '50%',
            bgcolor: 'success.light',
            color: 'success.dark',
            mb: 3,
            animation: `${scaleIn} 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)`,
          }}
        >
          <CheckCircleOutlineIcon sx={{ fontSize: 56 }} />
        </Box>

        <Typography variant="h3" fontWeight={800} gutterBottom>
          Thank You for Your Purchase!
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 520, mx: 'auto' }}>
          Your order has been confirmed. A confirmation email will be sent to{' '}
          <strong>{order.shippingAddress.email || 'your email'}</strong>.
        </Typography>
      </Box>

      <Card
        sx={{
          p: { xs: 2.5, sm: 4 },
          mb: 3,
          borderRadius: 3,
          animation: `${fadeUp} 0.5s ease-out 0.15s both`,
        }}
      >
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <InfoBlock
              icon={<ReceiptLongOutlinedIcon color="secondary" />}
              label="Order ID"
              value={order.orderId}
              highlight
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <InfoBlock
              icon={<CalendarTodayOutlinedIcon color="secondary" />}
              label="Purchase Date"
              value={order.purchaseDate}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 4 }}>
            <InfoBlock
              icon={<LocalShippingOutlinedIcon color="secondary" />}
              label="Estimated Delivery"
              value={order.estimatedDelivery}
            />
          </Grid>
        </Grid>
      </Card>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card
            sx={{
              p: { xs: 2.5, sm: 3 },
              borderRadius: 3,
              height: '100%',
              animation: `${fadeUp} 0.5s ease-out 0.25s both`,
            }}
          >
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Order Summary
            </Typography>
            <Divider sx={{ mb: 2 }} />

            {order.items.map((item) => (
              <Box
                key={item.productId}
                sx={{ display: 'flex', gap: 2, mb: 2, alignItems: 'center' }}
              >
                <CardMedia
                  component="img"
                  image={item.image}
                  alt={item.name}
                  sx={{ width: 64, height: 64, borderRadius: 2, objectFit: 'cover' }}
                />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="body2" fontWeight={600}>
                    {item.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Qty: {item.quantity} × {formatCurrency(item.price)}
                  </Typography>
                </Box>
                <Typography variant="body2" fontWeight={600}>
                  {formatCurrency(item.price * item.quantity)}
                </Typography>
              </Box>
            ))}

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Subtotal
              </Typography>
              <Typography variant="body2">{formatCurrency(order.subtotal)}</Typography>
            </Box>
            {order.shippingEnabled && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  Shipping{order.shippingMethodName ? ` (${order.shippingMethodName})` : ''}
                </Typography>
                <Typography variant="body2">
                  {order.shippingCost === 0 ? 'Free' : formatCurrency(order.shippingCost)}
                </Typography>
              </Box>
            )}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
              <Typography variant="subtitle1" fontWeight={700}>
                Total
              </Typography>
              <Typography variant="subtitle1" fontWeight={700} color="secondary">
                {formatCurrency(order.totalAmount)}
              </Typography>
            </Box>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, height: '100%' }}>
            <Card
              sx={{
                p: { xs: 2.5, sm: 3 },
                borderRadius: 3,
                animation: `${fadeUp} 0.5s ease-out 0.35s both`,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <PaymentOutlinedIcon color="secondary" />
                <Typography variant="h6" fontWeight={700}>
                  Payment Method
                </Typography>
              </Box>
              <Typography variant="body2" fontWeight={600} gutterBottom>
                {order.paymentMethodLabel}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {order.maskedCard}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {order.cardHolder}
              </Typography>
            </Card>

            {order.shippingEnabled && order.shippingAddress.fullName && (
              <Card
                sx={{
                  p: { xs: 2.5, sm: 3 },
                  borderRadius: 3,
                  animation: `${fadeUp} 0.5s ease-out 0.45s both`,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <LocalShippingOutlinedIcon color="secondary" />
                  <Typography variant="h6" fontWeight={700}>
                    Shipping Address
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" lineHeight={1.8}>
                  {order.shippingAddress.fullName}
                  <br />
                  {order.shippingAddress.address}
                  <br />
                  {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                  {order.shippingAddress.zipCode}
                  <br />
                  {order.shippingAddress.country}
                </Typography>
              </Card>
            )}
          </Box>
        </Grid>
      </Grid>

      <Box
        sx={{
          textAlign: 'center',
          mt: 5,
          animation: `${fadeUp} 0.5s ease-out 0.55s both`,
        }}
      >
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          color="secondary"
          size="large"
          startIcon={<ShoppingBagOutlinedIcon />}
          sx={{ px: 5, py: 1.5, borderRadius: 3 }}
        >
          Continue Shopping
        </Button>
      </Box>
    </Box>
  );
}

function InfoBlock({
  icon,
  label,
  value,
  highlight = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, justifyContent: { xs: 'center', sm: 'flex-start' } }}>
        {icon}
        <Typography variant="overline" color="text.secondary" lineHeight={1}>
          {label}
        </Typography>
      </Box>
      <Typography
        variant={highlight ? 'h6' : 'body1'}
        fontWeight={highlight ? 700 : 600}
        color={highlight ? 'primary' : 'text.primary'}
      >
        {value}
      </Typography>
    </Box>
  );
}
