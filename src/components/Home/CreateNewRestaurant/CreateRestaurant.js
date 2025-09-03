import React, { useState, useEffect } from 'react';
import { Box, useTheme, useMediaQuery, Snackbar, Alert } from '@mui/material';
import AppBar from './AppBar';

import CloudKitchenProject from '../CreateYourRestaurant/contcet/CloudKitchenProject';
import OperationalDetails from '../CreateYourRestaurant/contcet/OperationalDetails';
import RequiredEquipments from '../CreateYourRestaurant/contcet/RequiredEquipments';
import VisualIdentity from '../CreateYourRestaurant/contcet/VisualIdentity';
import Budget from '../CreateYourRestaurant/contcet/Budget';
import AdditionalNotes from '../CreateYourRestaurant/contcet/AdditionalNotes';
import SideProfile from './SideProfile';
import authService from '../../../services/authService';

const { createNewRestaurant } = authService;
const drawerWidth = 230;

const CreateRestaurant = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const updateFormData = (newData) => {
    setFormData(prev => {
      const updated = { ...prev, ...newData };
      console.log('Updated formData:', updated);
      return updated;
    });
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  const handleSubmit = async () => {
    const result = await createNewRestaurant(formData);
    if (result.success) {
      setSnackbar({ open: true, message: 'Restaurant created successfully!', severity: 'success' });
    } else {
      setSnackbar({ open: true, message: `Error: ${result.message}`, severity: 'error' });
    }
    console.log("Form Data being submitted:", formData);
  };

  const steps = [
    <CloudKitchenProject
      key="step-0"
      formData={formData}
      updateFormData={updateFormData}
      onNext={() => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))}
      onBack={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
    />,
    <OperationalDetails
      key="step-1"
      formData={formData}
      updateFormData={updateFormData}
      onNext={() => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))}
      onBack={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
    />,
    <RequiredEquipments
      key="step-2"
      formData={formData}
      updateFormData={updateFormData}
      onNext={() => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))}
      onBack={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
    />,
    <VisualIdentity
      key="step-3"
      formData={formData}
      updateFormData={updateFormData}
      onNext={() => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))}
      onBack={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
    />,
    <Budget
      key="step-4"
      formData={formData}
      updateFormData={updateFormData}
      onNext={() => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))}
      onBack={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
    />,
    <AdditionalNotes
      key="step-5"
      formData={formData}
      updateFormData={updateFormData}
      onBack={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
      onSubmit={handleSubmit}
    />

  ];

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

  const handleDrawerToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh',
        backgroundColor: '#F6F6F6',
        overflow: 'hidden',
      }}
    >


      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          width: { xs: '100%', sm: '100%', md: '100%' },
          marginLeft: { xs: 0, sm: sidebarOpen ? `${drawerWidth}px` : 0, md: 0 },
          transition: theme.transitions.create(['width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
        }}
      >
        <AppBar
          onDrawerToggle={handleDrawerToggle}
          sidebarOpen={sidebarOpen}
          isMobile={isMobile}
        />

        <Box>
          <Box
            sx={{
              display: 'flex',
              height: '100vh',
            }}
          >
            {/* Sidebar profile for desktop */}
            <Box
              sx={{
                height: '100vh',
                ml: 3,
                mb: 2,
                width: { md: '30%' },
                display: { xs: 'none', sm: 'none', md: 'block' },
                overflowY: 'auto',
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': {
                  display: 'none',
                },
              }}
            >
              <Box
                sx={{
                  minHeight: '100%',
                  pb: 15,
                  pt: 3,
                }}
              >
                <SideProfile
                  currentStepIndex={currentStep}
                  onBack={() => setCurrentStep(prev => Math.max(prev - 1, 0))}
                />
              </Box>
            </Box>

            {/* Step content */}
            <Box
              sx={{
                ml: { xs: 2, md: 3 },
                flexGrow: 1,
                height: '100vh',
                pr: { sm: 2, md: 1 },
                pt: 3,
                mb: { sm: 20 },
                width: { md: '60%' },
                display: { xs: 'block', sm: 'block', md: 'block' },
                overflowY: 'auto',
                scrollbarWidth: 'none',
                '&::-webkit-scrollbar': {
                  display: 'none',
                },
              }}
            >
              <Box sx={{ minHeight: '100%', pb: 18 }}>
                {steps[currentStep]}
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>


      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}
          sx={{ 
            width: { xs: '40%', sm: '60%', md: '100%' }, 
            color: 'white', 
            fontSize: '16px', 
            fontWeight: '500', 
            backgroundColor: '#e57f3f', 
            borderRadius: 6, mb: 6 
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default CreateRestaurant;
