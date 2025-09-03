import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Grid,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const ProductCard = ({ name, price, unit, image }) => {
  return (
    <Card
      sx={{
        width: { xs: '160px', md: '150px' },
        height: 253,
        borderRadius: '20px',
        p: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FCFCFC',
        boxShadow: 'none',
        border: 'none',
      }}
    >
      <CardMedia
        component="img"
        image={image}
        alt={name}
        sx={{
          width: '120px',
          height: '400px',
          objectFit: 'contain',
          mb: 2,
        }}
      />
      <CardContent sx={{ p: 0, width: '100%' }}>
        <Typography variant="body1" fontWeight={600} noWrap>
          {name}
        </Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pt: 2,
            gap: 1,
          }}
        >
          <Typography
            variant="body2"
            fontWeight={600}
            sx={{ color: '#FF914D', fontSize: '16px' }}
          >
            ${price}{' '}
            <Typography component="span" variant="caption" color="text.secondary">
              {unit}
            </Typography>
          </Typography>
          <IconButton
            color="primary"
            size="small"
            sx={{ backgroundColor: '#FF8551', color: '#fff', ml: 5, width: 28, height: 28 }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

const TopItems = ({ item, showAll, onToggleShowAll }) => {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down('sm'));

  const visibleProducts = showAll ? item : item.slice(0, 6);

  const maxHeight = showAll ? 'auto' : isXs ? '340px' : '335px';
  const maxWidth = showAll ? { xs: '90%', sm: '100%' } : undefined;

  return (
    <Box
      sx={{
        mb: showAll ? { xs: 10, sm: 10 } : 0,
        mr: showAll ? { xs: 2, sm: 3, md: 0 } : { xs: 2, sm: 2, md: 0 },
        pl: { xs: 2, sm: 3 },
        pr: { xs: 2, sm: 3 },
        pb: { xs: 2, sm: 3 },
        pt: { xs: 2, sm: 1.5 },
        backgroundColor: '#FFFFFF',
        maxWidth: maxWidth,
        maxHeight: maxHeight,
        borderRadius: '10px',
        padding: '20px',
        backgroundColor: '#fff',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        transition: 'max-height 0.3s ease-in-out',
        overflowY: showAll ? 'auto' : 'hidden',
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={600}>
          Top Items
        </Typography>
        <Typography
          variant="body2"
          color="primary"
          sx={{ cursor: 'pointer' }}
          onClick={onToggleShowAll}
        >
          {showAll ? 'Show Less' : 'See All'}
        </Typography>
      </Box>

      <Grid container spacing={2} sx={{ width: '100%' }}>
        {visibleProducts.map((product, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <ProductCard
              name={product.name}
              price={product.price}
              unit={product.unit}
              image={product.image}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default TopItems;
