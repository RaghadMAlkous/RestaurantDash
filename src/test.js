import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';

const Test = () => { 
  const navigate = useNavigate(); 
  const theme = useTheme(); 

  const handleClick = () => {
    navigate('/dashboard');
  };

  return (
    <Box sx={{ 
      backgroundColor: theme.palette.background.default,
      p: 2
    }}>
      <Typography 
        variant="h6"
        sx={{ 
          color: theme.palette.text.primary,
          mb: 2,
          fontWeight:900,
          fontSize:'50px'
        }}
      >
        Test Component
      </Typography>
      <button onClick={handleClick}>
        Navigate
      </button>
    </Box>
  );
};

export default Test;