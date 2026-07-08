import { Box, Card, CardMedia, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { products } from '../data/products';
import { formatCurrency } from '../utils/formatCurrency';
import type { CartItem } from '../types/cart';

interface RecommendedProductsProps {
  cartItems: CartItem[];
}

export default function RecommendedProducts({ cartItems }: RecommendedProductsProps) {
  const cartProductIds = new Set(cartItems.map((item) => item.productId));
  const recommended = products.filter((p) => !cartProductIds.has(p.id)).slice(0, 3);

  if (recommended.length === 0) {
    return null;
  }

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="subtitle2" fontWeight={600} gutterBottom>
        You may also like
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {recommended.map((product) => (
          <Card
            key={product.id}
            component={RouterLink}
            to={`/product/${product.id}`}
            sx={{
              display: 'flex',
              p: 1,
              gap: 1.5,
              textDecoration: 'none',
              color: 'inherit',
              '&:hover': { bgcolor: 'action.hover' },
            }}
          >
            <CardMedia
              component="img"
              image={product.image}
              alt={product.name}
              sx={{ width: 56, height: 56, borderRadius: 1, objectFit: 'cover' }}
            />
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Typography
                variant="body2"
                fontWeight={600}
                noWrap
              >
                {product.name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {formatCurrency(product.price)}
              </Typography>
            </Box>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
