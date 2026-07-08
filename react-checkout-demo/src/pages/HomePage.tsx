import { Box, Card, CardActionArea, Container, Typography } from '@mui/material';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import WatchIcon from '@mui/icons-material/Watch';
import MouseIcon from '@mui/icons-material/Mouse';
import KeyboardIcon from '@mui/icons-material/Keyboard';
import HeadphonesIcon from '@mui/icons-material/Headphones';
import { Link as RouterLink } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import {
  categories,
  getFeaturedProducts,
  getTrendingProducts,
} from '../data/products';
import type { ProductCategory } from '../types/product';

const categoryIcons: Record<ProductCategory, React.ReactElement> = {
  Laptop: <LaptopMacIcon sx={{ fontSize: 36 }} />,
  iPhone: <PhoneIphoneIcon sx={{ fontSize: 36 }} />,
  'Smart Watch': <WatchIcon sx={{ fontSize: 36 }} />,
  'Gaming Mouse': <MouseIcon sx={{ fontSize: 36 }} />,
  'Mechanical Keyboard': <KeyboardIcon sx={{ fontSize: 36 }} />,
  Headphones: <HeadphonesIcon sx={{ fontSize: 36 }} />,
};

export default function HomePage() {
  const featured = getFeaturedProducts();
  const trending = getTrendingProducts();

  return (
    <>
      <Hero />

      <Container maxWidth="xl" sx={{ py: 6 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Shop by Category
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Find exactly what you're looking for
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(3, 1fr)',
              md: 'repeat(6, 1fr)',
            },
            gap: 2,
            mb: 8,
          }}
        >
          {categories.map((category) => (
            <Card
              key={category}
              sx={{
                textAlign: 'center',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-4px)' },
              }}
            >
              <CardActionArea
                component={RouterLink}
                to={`/products?category=${encodeURIComponent(category)}`}
                sx={{ p: 3 }}
              >
                <Box sx={{ color: 'secondary.main', mb: 1 }}>
                  {categoryIcons[category]}
                </Box>
                <Typography variant="body2" fontWeight={600}>
                  {category}
                </Typography>
              </CardActionArea>
            </Card>
          ))}
        </Box>

        <Box sx={{ mb: 8 }}>
          <ProductGrid
            products={featured}
            title="Featured Products"
            subtitle="Hand-picked premium electronics for you"
          />
        </Box>

        <ProductGrid
          products={trending}
          title="Trending Now"
          subtitle="What everyone's buying this week"
        />
      </Container>
    </>
  );
}
