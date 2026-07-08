import {
  Box,
  Card,
  CardActionArea,
  Radio,
  Typography,
} from '@mui/material';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import RocketLaunchOutlinedIcon from '@mui/icons-material/RocketLaunchOutlined';
import FlashOnOutlinedIcon from '@mui/icons-material/FlashOnOutlined';
import type { ShippingMethodType } from '../types/checkout';
import { shippingOptions } from '../data/shippingOptions';
import { formatCurrency } from '../utils/formatCurrency';

const methodIcons: Record<ShippingMethodType, React.ReactElement> = {
  standard: <LocalShippingOutlinedIcon />,
  express: <RocketLaunchOutlinedIcon />,
  next_day: <FlashOnOutlinedIcon />,
};

interface ShippingMethodProps {
  selected: ShippingMethodType;
  onChange: (method: ShippingMethodType) => void;
}

export default function ShippingMethod({ selected, onChange }: ShippingMethodProps) {
  return (
    <Box>
      <Typography variant="h5" fontWeight={700} gutterBottom>
        Shipping Method
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Choose how you'd like your order delivered.
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {shippingOptions.map((option) => (
          <Card
            key={option.id}
            variant="outlined"
            sx={{
              borderColor: selected === option.id ? 'secondary.main' : 'divider',
              borderWidth: selected === option.id ? 2 : 1,
              bgcolor: selected === option.id ? 'rgba(233,69,96,0.04)' : 'background.paper',
            }}
          >
            <CardActionArea onClick={() => onChange(option.id)} sx={{ p: 0 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2,
                }}
              >
                <Radio checked={selected === option.id} color="secondary" />
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: 'background.default',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'primary.main',
                  }}
                >
                  {methodIcons[option.id]}
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {option.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {option.description}
                  </Typography>
                </Box>
                <Typography variant="subtitle1" fontWeight={700}>
                  {option.price === 0 ? 'Free' : formatCurrency(option.price)}
                </Typography>
              </Box>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
