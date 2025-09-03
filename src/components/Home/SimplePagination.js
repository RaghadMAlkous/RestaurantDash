// SimplePagination.jsx
import React from 'react';
import { Box, IconButton, useTheme } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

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

export default SimplePagination;
