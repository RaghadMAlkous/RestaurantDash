import React, { useState, useEffect } from 'react';
import { Box, Typography, Stack, Button, useTheme, FormHelperText, TextField, Select, MenuItem } from '@mui/material';

const TypeOfRestaurant = ({ formData, updateFormData, onBack, onRegister }) => {
  const theme = useTheme();
  const [typeData, setTypeData] = useState({
    ownRestaurantType: formData.ownRestaurantType || '',
    collaborateRestaurantType: formData.collaborateRestaurantType || ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const collaborationOptions = [
    { value: 'fine_dining', label: 'Fine Dining' },
    { value: 'catering_services', label: 'Catering Services' },
    { value: 'fast_food', label: 'Fast Food' },
    { value: 'cloud_kitchen', label: 'Cloud Kitchen' }
  ];

  useEffect(() => {
    updateFormData(typeData);
  }, [typeData]);

  const handleChange = (field, value) => setTypeData(prev => ({ ...prev, [field]: value }));

  const validateFields = () => {
    const newErrors = {};
    if (!typeData.ownRestaurantType) newErrors.ownRestaurantType = 'This field is required';
    if (!typeData.collaborateRestaurantType) newErrors.collaborateRestaurantType = 'This field is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateFields()) return;

    setIsSubmitting(true);
    try {
      // استدعاء الدالة المرسلة من الأب لتسجيل المطعم
      await onRegister();
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box sx={{ height: { xs: '90%', sm: '100%', md: 700 }, backgroundColor: '#FFFFFF', px: 4, pt: { xs: 4, md: 19.5 }, pb: { xs: 20, sm: 20, md: 0 }, display: 'block', borderRadius: 2, boxShadow: '0px 1px 4px rgba(0,0,0,0.05)', position: 'relative', width: { xs: '85%', sm: '90%' } }}>
      <Stack spacing={2.5}>
        <Typography fontWeight={700} sx={{ fontSize: { xs: '1.8rem', sm: '2rem', md: '2.2rem' } }}>
          Type of Restaurant
        </Typography>

        <Box sx={{ width: '70%' }}>
          <Typography fontSize="16px" color="text.secondary" fontWeight={500} sx={{ pb: 1 }}>
            Enter your restaurant type you want to collaborate to proceed to registration of your own restaurant on this platform
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: 500, fontSize: '16px' }}>
            Open to Host Restaurant/Cousin type*
          </Typography>
          <TextField
            placeholder="Enter your restaurant type"
            variant="outlined"
            fullWidth
            value={typeData.ownRestaurantType}
            onChange={(e) => handleChange('ownRestaurantType', e.target.value)}
            error={!!errors.ownRestaurantType}
            helperText={errors.ownRestaurantType || ' '}
            sx={{
              '& input': { fontWeight: 500, fontSize: '15px' },
              '& input::placeholder': { color: '#969BA7' },
              '& .MuiOutlinedInput-root': {
                borderRadius: '10px',
                '&.Mui-focused fieldset': { borderColor: theme.palette.primary.main }
              }
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: 500, fontSize: '16px' }}>
            Select Restaurant type Willing to Collaborate With*
          </Typography>
          <Select
            value={typeData.collaborateRestaurantType}
            onChange={(e) => handleChange('collaborateRestaurantType', e.target.value)}
            displayEmpty
            fullWidth
            sx={{
              borderRadius: '10px',
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.main },
              '& .MuiSelect-select': { fontWeight: 500, fontSize: '15px', padding: '12px' }
            }}
          >
            <MenuItem value="" disabled>Select an option</MenuItem>
            {collaborationOptions.map(opt => (
              <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
            ))}
          </Select>
          <FormHelperText error>{errors.collaborateRestaurantType || ' '}</FormHelperText>
        </Box>

        <Box sx={{ pt: 2 }}>
          <Button
            variant="contained"
            fullWidth
            onClick={handleRegister}
            disabled={isSubmitting}
            sx={{
              fontFamily: 'PlusJakartaSans',
              fontWeight: 600,
              fontSize: { xs: '14px', sm: '16px' },
              height: { xs: '45px', sm: '52px' },
              borderRadius: '50px',
              textTransform: 'none',
              color: 'white',
              backgroundColor: theme.palette.primary.main,
              '&:hover': { backgroundColor: theme.palette.primary.hover }
            }}
          >
            {isSubmitting ? 'Registering...' : 'Register'}
          </Button>

          <Button
             variant="outlined"
                        fullWidth
                        onClick={onBack}
                        sx={{
                            mt: 2,
                            fontFamily: 'PlusJakartaSans',
                            fontWeight: 600,
                            fontSize: { xs: '14px', sm: '16px' },
                            height: { xs: '45px', sm: '52px' },
                            borderRadius: '50px',
                            textTransform: 'none',
                            display: { xs: 'block', sm: 'block', md: 'none' },
                            borderColor: theme.palette.primary.main,
                            color: theme.palette.primary.main,
                            '&:hover': {
                                backgroundColor: theme.palette.primary.light,
                                borderColor: theme.palette.primary.main,
                            },
                        }}
          >
            Back
          </Button>
        </Box>
      </Stack>
    </Box>
  );
};

export default TypeOfRestaurant;
