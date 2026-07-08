import type { ShippingOption } from '../types/checkout';

export const shippingOptions: ShippingOption[] = [
  {
    id: 'standard',
    name: 'Standard Shipping',
    description: 'Delivered in 5–7 business days',
    price: 0,
    estimatedDays: '5–7 business days',
  },
  {
    id: 'express',
    name: 'Express Shipping',
    description: 'Delivered in 2–3 business days',
    price: 12.99,
    estimatedDays: '2–3 business days',
  },
  {
    id: 'next_day',
    name: 'Next Day Delivery',
    description: 'Order before 2 PM for next-day delivery',
    price: 24.99,
    estimatedDays: '1 business day',
  },
];
