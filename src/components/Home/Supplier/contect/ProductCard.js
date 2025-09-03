import React from 'react';
import { Box, Typography, Card, CardContent, CardMedia, IconButton } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const ProductCard = ({ name, price, discountedPrice, unit, image, onClick, onAdd }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        width: { xs: '160px', md: '152px' },
        height: 245,
        borderRadius: '20px',
        p: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FCFCFC',
        boxShadow: 'none',
        border: 'none',
        cursor: 'pointer',
        transition: 'transform 0.2s ease-in-out',
        '&:hover': { transform: 'scale(1.02)' },
      }}
    >
      {/* صورة المنتج */}
      <CardMedia
        component="img"
        image={image || '/placeholder.png'}
        alt={name}
        sx={{
          width: '140px',
          height: '140px',
          objectFit: 'contain',
          mb: 2,
          pointerEvents: 'none', // ما يمنع الكليك على الكارد
        }}
      />

      {/* تفاصيل المنتج */}
      <CardContent sx={{ p: 0, width: '100%' }}>
        <Typography variant="body1" fontWeight={600} fontSize={20} noWrap>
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
          {discountedPrice ? (
            <>
              <Typography
                variant="body2"
                fontWeight={600}
                sx={{
                  textDecoration: 'line-through',
                  color: 'text.secondary',
                  fontSize: '14px',
                }}
              >
                ${price}
              </Typography>
              <Typography
                variant="body2"
                fontWeight={700}
                sx={{ color: '#FF914D', fontSize: '16px' }}
              >
                ${discountedPrice}{' '}
                <Typography component="span" variant="caption" color="text.secondary">
                  {unit}
                </Typography>
              </Typography>
            </>
          ) : (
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
          )}

          {/* زر الإضافة */}
          <IconButton
            color="primary"
            size="small"
            onClick={(e) => {
              e.stopPropagation(); // يمنع فتح التفاصيل عند الضغط على الزر
              if (onAdd) onAdd();
            }}
            sx={{
              backgroundColor: '#FF8551',
              color: '#fff',
              ml: 3,
              width: 28,
              height: 28,
              '&:hover': { backgroundColor: '#ff7043' },
            }}
          >
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
