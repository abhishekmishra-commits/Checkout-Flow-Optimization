import type { Product, ProductCategory } from '../types/product';

export const categories: ProductCategory[] = [
  'Laptop',
  'iPhone',
  'Smart Watch',
  'Gaming Mouse',
  'Mechanical Keyboard',
  'Headphones',
];

export const products: Product[] = [
  {
    id: '1',
    name: 'MacBook Pro 16" M3 Max',
    description:
      'The most powerful MacBook Pro ever. Built for professionals who demand peak performance with the M3 Max chip, stunning Liquid Retina XDR display, and all-day battery life.',
    price: 2499,
    rating: 4.9,
    reviewCount: 2847,
    category: 'Laptop',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1611186874728-180f7729610f?w=800&h=800&fit=crop',
    ],
    specifications: {
      Processor: 'Apple M3 Max 16-core',
      Memory: '36GB Unified Memory',
      Storage: '1TB SSD',
      Display: '16.2" Liquid Retina XDR',
      Battery: 'Up to 22 hours',
    },
    featured: true,
    trending: true,
  },
  {
    id: '2',
    name: 'iPhone 15 Pro Max',
    description:
      'Forged in titanium. Powered by the A17 Pro chip. Featuring the most advanced camera system ever in an iPhone with 5x optical zoom and Action button.',
    price: 1199,
    rating: 4.8,
    reviewCount: 5621,
    category: 'iPhone',
    image: 'https://images.unsplash.com/photo-1695048133142-1c204c0e0b0c?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1c204c0e0b0c?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1592286927505-4fd019fba473?w=800&h=800&fit=crop',
    ],
    specifications: {
      Chip: 'A17 Pro',
      Display: '6.7" Super Retina XDR',
      Storage: '256GB',
      Camera: '48MP Main + 12MP Ultra Wide',
      Material: 'Titanium',
    },
    featured: true,
    trending: true,
  },
  {
    id: '3',
    name: 'Apple Watch Ultra 2',
    description:
      'The most rugged and capable Apple Watch. Built for endurance athletes and outdoor adventurers with precision dual-frequency GPS and 36-hour battery life.',
    price: 799,
    rating: 4.7,
    reviewCount: 1923,
    category: 'Smart Watch',
    image: 'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800&h=800&fit=crop',
    ],
    specifications: {
      Case: '49mm Titanium',
      Display: 'Always-On Retina',
      Battery: 'Up to 36 hours',
      WaterResistance: '100m',
      GPS: 'Precision dual-frequency',
    },
    featured: true,
    trending: false,
  },
  {
    id: '4',
    name: 'Logitech G Pro X Superlight 2',
    description:
      'The lightest wireless gaming mouse at just 60g. HERO 2 sensor with 32,000 DPI and LIGHTSPEED wireless for tournament-level precision.',
    price: 159,
    rating: 4.6,
    reviewCount: 3421,
    category: 'Gaming Mouse',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&h=800&fit=crop',
    ],
    specifications: {
      Weight: '60g',
      Sensor: 'HERO 2 32K DPI',
      Connectivity: 'LIGHTSPEED Wireless',
      Battery: 'Up to 95 hours',
      Switches: 'LIGHTFORCE Hybrid',
    },
    featured: false,
    trending: true,
  },
  {
    id: '5',
    name: 'Keychron Q1 Pro',
    description:
      'A premium wireless mechanical keyboard with a full aluminum body, hot-swappable switches, and QMK/VIA support for ultimate customization.',
    price: 199,
    rating: 4.8,
    reviewCount: 2156,
    category: 'Mechanical Keyboard',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&h=800&fit=crop',
    ],
    specifications: {
      Layout: '75%',
      Material: 'Full Aluminum',
      Switches: 'Gateron Pro (Hot-swappable)',
      Connectivity: 'Bluetooth 5.1 + USB-C',
      Backlight: 'South-facing RGB',
    },
    featured: true,
    trending: false,
  },
  {
    id: '6',
    name: 'Sony WH-1000XM5',
    description:
      'Industry-leading noise cancellation with Auto NC Optimizer. Crystal clear hands-free calling and up to 30 hours of battery life.',
    price: 349,
    rating: 4.9,
    reviewCount: 8934,
    category: 'Headphones',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
    ],
    specifications: {
      Driver: '30mm',
      ANC: 'Industry-leading',
      Battery: 'Up to 30 hours',
      Connectivity: 'Bluetooth 5.2 + Multipoint',
      Weight: '250g',
    },
    featured: true,
    trending: true,
  },
  {
    id: '7',
    name: 'Dell XPS 15',
    description:
      'Stunning InfinityEdge display meets powerful Intel Core i9 performance. The ultimate Windows laptop for creators and professionals.',
    price: 1899,
    rating: 4.5,
    reviewCount: 1567,
    category: 'Laptop',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67dcc?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1593642632823-8f785ba67dcc?w=800&h=800&fit=crop',
    ],
    specifications: {
      Processor: 'Intel Core i9-13900H',
      Memory: '32GB DDR5',
      Storage: '1TB NVMe SSD',
      Display: '15.6" 3.5K OLED',
      Graphics: 'NVIDIA RTX 4070',
    },
    featured: false,
    trending: true,
  },
  {
    id: '8',
    name: 'Samsung Galaxy Watch 6 Classic',
    description:
      'The rotating bezel returns. Advanced health monitoring, sleep coaching, and seamless Galaxy ecosystem integration.',
    price: 429,
    rating: 4.4,
    reviewCount: 987,
    category: 'Smart Watch',
    image: 'https://images.unsplash.com/photo-1544117514-31fef4f68f5c?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1544117514-31fef4f68f5c?w=800&h=800&fit=crop',
    ],
    specifications: {
      Case: '47mm Stainless Steel',
      Display: '1.5" Super AMOLED',
      Battery: 'Up to 40 hours',
      Health: 'BioActive Sensor',
      OS: 'Wear OS 4',
    },
    featured: false,
    trending: false,
  },
  {
    id: '9',
    name: 'Razer DeathAdder V3 Pro',
    description:
      'Ergonomic esports mouse with Focus Pro 30K sensor. HyperSpeed wireless with 90-hour battery for marathon gaming sessions.',
    price: 149,
    rating: 4.7,
    reviewCount: 2789,
    category: 'Gaming Mouse',
    image: 'https://images.unsplash.com/photo-1615663244707-9637a9d0f801?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1615663244707-9637a9d0f801?w=800&h=800&fit=crop',
    ],
    specifications: {
      Weight: '63g',
      Sensor: 'Focus Pro 30K',
      Connectivity: 'HyperSpeed Wireless',
      Battery: 'Up to 90 hours',
      Switches: 'Optical Gen-3',
    },
    featured: false,
    trending: false,
  },
  {
    id: '10',
    name: 'Bose QuietComfort Ultra',
    description:
      'World-class noise cancellation meets immersive spatial audio. CustomTune technology personalizes sound to your ears.',
    price: 429,
    rating: 4.8,
    reviewCount: 1234,
    category: 'Headphones',
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&h=600&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop',
    ],
    specifications: {
      Driver: 'Custom-designed',
      ANC: 'CustomTune Adaptive',
      Battery: 'Up to 24 hours',
      Audio: 'Immersive Spatial Audio',
      Connectivity: 'Bluetooth 5.3',
    },
    featured: false,
    trending: true,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getTrendingProducts(): Product[] {
  return products.filter((p) => p.trending);
}
