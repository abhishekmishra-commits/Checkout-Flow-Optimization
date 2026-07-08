import { useEffect, useState } from 'react';
import { Container } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import SuccessPage from '../components/SuccessPage';
import { getStoredCompletedOrder } from '../services/orderStorage';
import type { CompletedOrder } from '../types/order';

interface SuccessLocationState {
  order?: CompletedOrder;
}

function resolveOrder(locationState: unknown): CompletedOrder | null {
  const stateOrder = (locationState as SuccessLocationState | null)?.order;
  return stateOrder ?? getStoredCompletedOrder();
}

export default function OrderSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [order] = useState<CompletedOrder | null>(() => resolveOrder(location.state));

  useEffect(() => {
    if (!order) {
      navigate('/', { replace: true });
    }
  }, [order, navigate]);

  if (!order) {
    return null;
  }

  return (
    <Container maxWidth="lg">
      <SuccessPage order={order} />
    </Container>
  );
}
