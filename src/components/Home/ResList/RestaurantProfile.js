import React, { useState, useEffect } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import KitchPlusAppBar from './AppBar';
import RestaurantSelection from './RestaurantSelection';
import authService from '../../../services/authService';

const RestaurantProfile = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRestaurants = async () => {
      setLoading(true);
      const result = await authService.getRestaurants();
      if (result.success) {
        const mappedRestaurants = result.data.map((res) => ({
          id: res.id,
          name: res.name,
          location: res.location || '',
          image: res.image_url,
          address: res.address || '',
        }));
        setRestaurants(mappedRestaurants);
      } else {
        alert(result.message || 'خطأ في جلب المطاعم');
      }
      setLoading(false);
    };

    fetchRestaurants();
  }, []);

  const handleDrawerToggle = () => {};
  const handleCreateRestaurant = () => {
    alert('Redirect to restaurant creation page or open a form!');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        backgroundColor: '#F6F6F6',
        overflow: 'hidden',
      }}
    >
      <KitchPlusAppBar
        onDrawerToggle={handleDrawerToggle}
        sidebarOpen={false}
        isMobile={isMobile}
      />

      <Box
        sx={{
          flexGrow: 1,
          overflowY: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
        }}
      >
   
          <RestaurantSelection
            restaurants={restaurants}
            onCreateRestaurant={handleCreateRestaurant}
          />
        
      </Box>
    </Box>
  );
};

export default RestaurantProfile;
