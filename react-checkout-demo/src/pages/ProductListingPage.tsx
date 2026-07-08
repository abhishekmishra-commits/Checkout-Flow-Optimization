import { useMemo } from 'react';
import { Box, Chip, Container, Typography } from '@mui/material';
import { useSearchParams } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import { categories, products } from '../data/products';
import type { ProductCategory } from '../types/product';

export default function ProductListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') as ProductCategory | null;
  const searchQuery = searchParams.get('search')?.toLowerCase() ?? '';

  const filteredProducts = useMemo(() => {
    let result = products;

    if (categoryFilter && categories.includes(categoryFilter)) {
      result = result.filter((p) => p.category === categoryFilter);
    }

    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery) ||
          p.description.toLowerCase().includes(searchQuery) ||
          p.category.toLowerCase().includes(searchQuery),
      );
    }

    return result;
  }, [categoryFilter, searchQuery]);

  const handleCategoryClick = (category: ProductCategory | null) => {
    const params = new URLSearchParams(searchParams);
    if (category) {
      params.set('category', category);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        {categoryFilter ? categoryFilter : 'All Products'}
      </Typography>
      {searchQuery && (
        <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
          Showing results for &ldquo;{searchQuery}&rdquo;
        </Typography>
      )}

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
        <Chip
          label="All"
          onClick={() => handleCategoryClick(null)}
          color={!categoryFilter ? 'secondary' : 'default'}
          variant={!categoryFilter ? 'filled' : 'outlined'}
        />
        {categories.map((cat) => (
          <Chip
            key={cat}
            label={cat}
            onClick={() => handleCategoryClick(cat)}
            color={categoryFilter === cat ? 'secondary' : 'default'}
            variant={categoryFilter === cat ? 'filled' : 'outlined'}
          />
        ))}
      </Box>

      <ProductGrid products={filteredProducts} />
    </Container>
  );
}
