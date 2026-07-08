import {
  Box,
  Button,
  Card,
  Container,
  Divider,
  Typography,
} from '@mui/material';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link as RouterLink } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatCurrency';

export default function CartPage() {
  const { items, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <ShoppingBagOutlinedIcon sx={{ fontSize: 80, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h5" fontWeight={600} gutterBottom>
          Your cart is empty
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Looks like you haven't added anything yet.
        </Typography>
        <Button
          component={RouterLink}
          to="/products"
          variant="contained"
          color="secondary"
          size="large"
        >
          Start Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Shopping Cart
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        {items.length} item{items.length !== 1 ? 's' : ''} in your cart
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 360px' },
          gap: 4,
          alignItems: 'start',
        }}
      >
        <Box>
          {items.map((item) => (
            <CartItem key={item.productId} item={item} />
          ))}
        </Box>

        <Card sx={{ p: 3, position: { md: 'sticky' }, top: 88 }}>
          <Typography variant="h6" fontWeight={700} gutterBottom>
            Order Summary
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2">Subtotal</Typography>
            <Typography variant="body2">{formatCurrency(subtotal)}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="body2">Shipping</Typography>
            <Typography variant="body2" color="text.secondary">
              Calculated at checkout
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6" fontWeight={700}>
              Total
            </Typography>
            <Typography variant="h6" fontWeight={700}>
              {formatCurrency(subtotal)}
            </Typography>
          </Box>

          <Button
            component={RouterLink}
            to="/checkout"
            variant="contained"
            color="secondary"
            fullWidth
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{ mb: 2 }}
          >
            Proceed to Checkout
          </Button>
          <Button
            component={RouterLink}
            to="/products"
            variant="outlined"
            fullWidth
            size="large"
          >
            Continue Shopping
          </Button>
        </Card>
      </Box>
    </Container>
  );
}
