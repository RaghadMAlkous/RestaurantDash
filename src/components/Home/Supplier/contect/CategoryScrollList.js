import React from 'react';
import { Box, Avatar, Typography } from '@mui/material';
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

      {categories.map((cat) => (
        <Box
          key={cat.id}
          sx={{
            p: 1,
          
            borderRadius: '12px',
            backgroundColor: selectedCategory === cat.id
              ? `${theme.palette.primary.main}`
              : '#F9F9FC',
            border: selectedCategory === cat.id
              ? `0px solid ${theme.palette.primary.main}`
              : '0px solid #ddd',
            textAlign: 'center',
            minWidth: '70px',
            cursor: 'pointer',
            flexShrink: 0,
          }}
          onClick={() => setSelectedCategory(cat.id)}
          onContextMenu={(e) => {
            e.preventDefault();
            setSelectedCategoryForEdit(cat);
            setContextMenu({ mouseX: e.clientX + 2, mouseY: e.clientY - 6 });
          }}
        >
          <Box
            component="img"
            src={cat.icon}
            sx={{
              width: 60,
              height: 50,
              mx: 'auto',
              mb: 1,
             
            }}
          />

          <Typography
            variant="body2"
            fontWeight={500}
            sx={{ color: selectedCategory === cat.id ? '#fff' : '#121212' }}
          >
            {cat.name}
          </Typography>
        </Box>
      ))}

    </Box>
  );
};

export default CategoryScrollList;
