import React, { useState, useEffect } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import KitchPlusAppBar from '../AppBar';
import Sidebar from '../SideHome';
import Waiter from './contcet/waiter';
import Cooker from './contcet/cooker';
import Accountant from './contcet/Accountant';
import { useRestaurant } from '../../../contexts/RestaurantContext';

const drawerWidth = 230;

const Employ = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const { restaurantId } = useRestaurant();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= theme.breakpoints.values.md) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [theme.breakpoints.values.md]);

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh',
        backgroundColor: '#F6F6F6',
        overflow: 'hidden',
      }}
    >
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(!sidebarOpen)}
        isMobile={isMobile}
        drawerWidth={drawerWidth}
      />

      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          marginLeft: {
            xs: 0,
            sm: sidebarOpen ? `${drawerWidth}px` : 0,
            md: 0,
          },
          transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
        }}
      >
        <KitchPlusAppBar
          onDrawerToggle={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
          isMobile={isMobile}
        />

        <Box
          sx={{
            flexGrow: 1,
            width: sidebarOpen ? 'calc(100% - 40px)' : '100%',
            pt: { xs: 2, md: 3 },
            pl: { xs: 1, sm: 3, md: 3 },
            pb: { xs: 1, md: 4 },
            pr: {
              xs: 2,
              md: 2,
            },

            overflowY: 'auto',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
            transition: theme.transitions.create(['margin'], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
          }}
        >
          {/* المحتوى: Waiter و Cooker */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              width: { xs: '90%', sm: '95%', md: '100%' },
              mt: 0,
            }}
          >
            <Waiter restaurantId={restaurantId} />
            <Cooker restaurantId={restaurantId} />
            <Accountant restaurantId={restaurantId} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Employ;
