import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const CategoryScrollList = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  setSelectedCategoryForEdit,
  setContextMenu,
  scrollRef,
}) => {
  const theme = useTheme();

  return (
    <Box
      ref={scrollRef}
      sx={{
        width: '100%',
        maxWidth: '100%',
        overflowX: 'auto',
        scrollBehavior: 'smooth',
        pl: 1,
        pr: { xs: 1, sm: 0 },
        mb: 3,
        mx: 'auto',
        display: 'flex',
        flexDirection: 'row',
        gap: 2,
        alignItems: 'center',
        '&::-webkit-scrollbar': { display: 'none' },
        scrollbarWidth: 'none',
      }}
    >
      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.id;

        return (
          <Box
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            onContextMenu={(e) => {
              e.preventDefault();
              setSelectedCategoryForEdit(cat);
              setContextMenu({ mouseX: e.clientX + 2, mouseY: e.clientY - 6 });
            }}
            sx={{
              p: 1,
              borderRadius: '12px',
              backgroundColor: isSelected ? theme.palette.primary.main : '#F9F9FC',
              border: isSelected ? `0px solid ${theme.palette.primary.main}` : '0px solid #ddd',
              textAlign: 'center',
              minWidth: '70px',
              cursor: 'pointer',
              flexShrink: 0,
              transition: '0.3s',
              '&:hover': {
                backgroundColor: isSelected ? theme.palette.primary.dark : '#EDEDED',
              },
            }}
          >
            <Typography
              variant="body2"
              fontWeight={500}
              sx={{ color: isSelected ? '#fff' : '#121212' }}
            >
              {cat.name}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};

export default CategoryScrollList;
