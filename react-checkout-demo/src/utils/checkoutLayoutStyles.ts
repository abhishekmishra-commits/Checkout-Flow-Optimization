import type { SxProps, Theme } from '@mui/material';
import type { CheckoutLayout } from '../types/checkout';

export interface CheckoutLayoutStyles {
  pageSx: SxProps<Theme>;
  cardSx: SxProps<Theme>;
  titleSx: SxProps<Theme>;
  buttonSx: SxProps<Theme>;
  gridSx: SxProps<Theme>;
}

export function getCheckoutLayoutStyles(layout: CheckoutLayout): CheckoutLayoutStyles {
  switch (layout) {
    case 'modern':
      return {
        pageSx: { py: { xs: 3, md: 6 } },
        cardSx: {
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
          border: 'none',
        },
        titleSx: {
          fontWeight: 800,
          letterSpacing: '-0.03em',
          mb: 3,
        },
        buttonSx: {
          borderRadius: 3,
          px: 4,
          py: 1.5,
          fontSize: '1rem',
        },
        gridSx: {
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 360px' },
          gap: 5,
          alignItems: 'start',
        },
      };
    case 'minimal':
      return {
        pageSx: { py: { xs: 2, md: 3 }, maxWidth: 640, mx: 'auto' },
        cardSx: {
          p: { xs: 2, sm: 2.5 },
          borderRadius: 1,
          boxShadow: 'none',
          border: '1px solid',
          borderColor: 'divider',
        },
        titleSx: {
          fontWeight: 600,
          fontSize: '1.25rem',
          mb: 2,
        },
        buttonSx: {
          borderRadius: 1,
          px: 2,
          py: 1,
          fontSize: '0.875rem',
        },
        gridSx: {
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        },
      };
    case 'classic':
    default:
      return {
        pageSx: { py: 4 },
        cardSx: {
          p: { xs: 2, sm: 4 },
          borderRadius: 2,
        },
        titleSx: {
          fontWeight: 700,
          mb: 2,
        },
        buttonSx: {
          borderRadius: 2,
        },
        gridSx: {
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 320px' },
          gap: 4,
          alignItems: 'start',
        },
      };
  }
}
