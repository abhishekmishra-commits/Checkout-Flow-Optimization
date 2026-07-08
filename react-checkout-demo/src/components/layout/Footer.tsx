import {
  Box,
  Container,
  Divider,
  Link,
  Typography,
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import { Link as RouterLink } from 'react-router-dom';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import YouTubeIcon from '@mui/icons-material/YouTube';

const footerLinks = {
  Shop: [
    { label: 'All Products', to: '/products' },
    { label: 'Laptops', to: '/products?category=Laptop' },
    { label: 'iPhones', to: '/products?category=iPhone' },
    { label: 'Headphones', to: '/products?category=Headphones' },
  ],
  Support: [
    { label: 'Help Center', to: '#' },
    { label: 'Shipping Info', to: '#' },
    { label: 'Returns', to: '#' },
    { label: 'Contact Us', to: '#' },
  ],
  Company: [
    { label: 'About ShopEase', to: '#' },
    { label: 'Careers', to: '#' },
    { label: 'Press', to: '#' },
    { label: 'Blog', to: '#' },
  ],
};

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        pt: 6,
        pb: 3,
        mt: 'auto',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h5" fontWeight={800} gutterBottom>
              Shop<span style={{ color: '#e94560' }}>Ease</span>
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, mb: 2, maxWidth: 320 }}>
              Your premium destination for cutting-edge electronics. Quality products,
              exceptional service, delivered to your door.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[FacebookIcon, TwitterIcon, InstagramIcon, YouTubeIcon].map(
                (Icon, i) => (
                  <Link key={i} href="#" color="inherit" sx={{ opacity: 0.7, '&:hover': { opacity: 1 } }}>
                    <Icon />
                  </Link>
                ),
              )}
            </Box>
          </Grid>

          {Object.entries(footerLinks).map(([title, links]) => (
            <Grid key={title} size={{ xs: 6, sm: 4, md: 2.67 }}>
              <Typography variant="subtitle2" fontWeight={700} gutterBottom>
                {title}
              </Typography>
              {links.map((link) => (
                <Link
                  key={link.label}
                  component={RouterLink}
                  to={link.to}
                  display="block"
                  color="inherit"
                  underline="hover"
                  variant="body2"
                  sx={{ opacity: 0.7, mb: 1, '&:hover': { opacity: 1 } }}
                >
                  {link.label}
                </Link>
              ))}
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.15)' }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Typography variant="body2" sx={{ opacity: 0.6 }}>
            © {new Date().getFullYear()} ShopEase. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link href="#" color="inherit" variant="body2" sx={{ opacity: 0.6 }}>
              Privacy Policy
            </Link>
            <Link href="#" color="inherit" variant="body2" sx={{ opacity: 0.6 }}>
              Terms of Service
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
