import {
  Box,
  Card,
  CardMedia,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import type { CartItem as CartItemType } from '../types/cart';
import { formatCurrency } from '../utils/formatCurrency';
import { useCart } from '../context/CartContext';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const subtotal = item.price * item.quantity;

  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        p: 2,
        gap: 2,
        mb: 2,
      }}
    >
      <CardMedia
        component="img"
        image={item.image}
        alt={item.name}
        sx={{
          width: { xs: '100%', sm: 120 },
          height: { xs: 200, sm: 120 },
          borderRadius: 2,
          objectFit: 'cover',
          flexShrink: 0,
        }}
      />

      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>
          {item.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {formatCurrency(item.price)} each
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
          <IconButton
            size="small"
            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
            disabled={item.quantity <= 1}
            aria-label="Decrease quantity"
          >
            <RemoveIcon fontSize="small" />
          </IconButton>
          <TextField
            size="small"
            value={item.quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (!isNaN(val) && val >= 1) {
                updateQuantity(item.productId, val);
              }
            }}
            inputProps={{ min: 1, style: { textAlign: 'center', width: 40 } }}
            sx={{ width: 70 }}
          />
          <IconButton
            size="small"
            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
            aria-label="Increase quantity"
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'row', sm: 'column' },
          alignItems: { xs: 'center', sm: 'flex-end' },
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Typography variant="h6" fontWeight={700}>
          {formatCurrency(subtotal)}
        </Typography>
        <IconButton
          onClick={() => removeFromCart(item.productId)}
          color="error"
          aria-label="Remove item"
        >
          <DeleteOutlineIcon />
        </IconButton>
      </Box>
    </Card>
  );
}
