import React, { useState } from 'react';
import { Box, Typography, Grid, useTheme, IconButton } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ProductCard from './ProductCard';

const ITEMS_PER_PAGE = 10;

/* مكوّن الباجينيشن */
const SimplePagination = ({ currentPage, pageCount, onChange }) => {
  const theme = useTheme();

  const handlePrev = () => {
    if (currentPage > 1) onChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < pageCount) onChange(currentPage + 1);
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <IconButton
        size="small"
        onClick={handlePrev}
        disabled={currentPage <= 1}
        sx={{
          borderRadius: '8px',
          backgroundColor: '#FFECE0',
          '&:hover': { backgroundColor: '#FFD6B5' },
          color: theme.palette.primary.main,
          '&.Mui-disabled': { color: '#ccc', backgroundColor: '#FFF5E6' },
        }}
      >
        <ArrowBackIosNewIcon fontSize="small" />
      </IconButton>

      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: '8px',
          backgroundColor: theme.palette.primary.main,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 600,
          fontSize: 14,
          userSelect: 'none',
        }}
      >
        {currentPage}
      </Box>

      <IconButton
        size="small"
        onClick={handleNext}
        disabled={currentPage >= pageCount}
        sx={{
          borderRadius: '8px',
          backgroundColor: '#FFECE0',
          '&:hover': { backgroundColor: '#FFD6B5' },
          color: theme.palette.primary.main,
          '&.Mui-disabled': { color: '#ccc', backgroundColor: '#FFF5E6' },
        }}
      >
        <ArrowForwardIosIcon fontSize="small" />
      </IconButton>
    </Box>
  );
};

/* قسم المنتجات */
const PopularProductSection = ({ products = [], onProductClick }) => {
  const theme = useTheme();
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleProducts = products.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  return (
    <Box
      sx={{
        pl: { xs: 2, sm: 3 },
        pr: { xs: 2, sm: 3 },
        pt: { xs: 2, sm: 1.5 },
        pb: { xs: 2, sm: 3 },
        backgroundColor: '#fff',
        borderRadius: '10px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        overflow: 'hidden',
      }}
    >
      {/* الهيدر */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={600}>All Products</Typography>
      </Box>

      {/* المنتجات */}
      <Grid container spacing={2}>
        {visibleProducts.length > 0 ? (
          visibleProducts.map((product, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <ProductCard
                {...product}
                unit={product.unit || '/pk'}
                onClick={() => onProductClick && onProductClick(product)}
              />
            </Grid>
          ))
        ) : (
          <Typography>There is no Product</Typography>
        )}
      </Grid>

      {/* الباجينيشن */}
      {totalPages > 1 && (
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          p={{ xs: 1, sm: 2 }}
          sx={{
            position: 'sticky',
            bottom: 0,
            backgroundColor: theme.palette.background.paper,
            borderTop: '1px solid #f0f0f0',
            zIndex: 1,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontSize: { xs: '11px', sm: '14px' }, whiteSpace: 'nowrap' }}
          >
            Showing {startIdx + 1} - {Math.min(startIdx + ITEMS_PER_PAGE, products.length)} of {products.length}
          </Typography>

          <SimplePagination
            currentPage={currentPage}
            pageCount={totalPages}
            onChange={setCurrentPage}
          />
        </Box>
      )}
    </Box>
  );
};

export default PopularProductSection;
