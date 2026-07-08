import {
  Box,
  Button,
  Container,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function Hero() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        color: 'white',
        py: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(233,69,96,0.15) 0%, transparent 70%)',
        }}
      />
      <Container maxWidth="xl">
        <Box sx={{ maxWidth: 640, position: 'relative', zIndex: 1 }}>
          <Typography
            variant="overline"
            sx={{ color: 'secondary.main', fontWeight: 700, letterSpacing: 2 }}
          >
            New Arrivals 2026
          </Typography>
          <Typography
            variant={isMobile ? 'h3' : 'h2'}
            component="h1"
            sx={{ mt: 1, mb: 2, fontWeight: 800, lineHeight: 1.15 }}
          >
            Premium Electronics,{' '}
            <Box component="span" sx={{ color: 'secondary.main' }}>
              Delivered Fast
            </Box>
          </Typography>
          <Typography
            variant="h6"
            sx={{ opacity: 0.85, fontWeight: 400, mb: 4, lineHeight: 1.6 }}
          >
            Discover the latest laptops, smartphones, wearables, and accessories
            from top brands — curated for tech enthusiasts who demand the best.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Button
              component={RouterLink}
              to="/products"
              variant="contained"
              color="secondary"
              size="large"
              endIcon={<ArrowForwardIcon />}
            >
              Shop Now
            </Button>
            <Button
              component={RouterLink}
              to="/products?category=Laptop"
              variant="outlined"
              size="large"
              sx={{
                color: 'white',
                borderColor: 'rgba(255,255,255,0.4)',
                '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.08)' },
              }}
            >
              Browse Laptops
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
