import React, { useState } from 'react';
import { Box, Typography, Stack, Button, useTheme, TextField } from '@mui/material';

const BasicInformation = ({ formData, updateFormData, onNext, onBack }) => {
  const theme = useTheme();

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    updateFormData({ [field]: value });
    // إزالة رسالة الخطأ عند التعديل
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validateFields = () => {
    const newErrors = {};
    if (!formData.restaurant_name || formData.restaurant_name.trim() === '') newErrors.restaurant_name = 'Restaurant Name is required';
    if (!formData.restaurant_type || formData.restaurant_type.trim() === '') newErrors.restaurant_type = 'Restaurant Type is required';
    if (!formData.Address || formData.Address.trim() === '') newErrors.Address = 'Address is required';
    if (!formData.City || formData.City.trim() === '') newErrors.City = 'City is required';
    if (!formData.Postal_code || formData.Postal_code.trim() === '') newErrors.Postal_code = 'Postal Code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextClick = () => {
    if (validateFields()) {
      onNext();
    }
  };

  const fields = [
    { label: 'Restaurant Name', placeholder: 'Al-Baik Foods', field: 'restaurant_name' },
    { label: 'Restaurant Type', placeholder: 'Fast Food', field: 'restaurant_type' },
    { label: 'Address', placeholder: 'Ward # 13', field: 'Address' },
    { label: 'City', placeholder: 'Jordan', field: 'City' },
    { label: 'Postal Code', placeholder: '31200', field: 'Postal_code' },
  ];

  return (
    <Box
      sx={{
        height: { xs: '90%', sm: '100%', md: 740 },
        backgroundColor: '#FFFFFF',
        px: 4,
        pt: { xs: 4, md: 4.5 },
        pb: 10,
        display: 'block',
        borderRadius: 2,
        boxShadow: '0px 1px 4px rgba(0,0,0,0.05)',
        position: 'relative',
        width: { xs: '85%', sm: '90%' },
      }}
    >
      <Stack spacing={1.5}>
        <Typography
          fontWeight={700}
          sx={{
            fontSize: { xs: '1.8rem', sm: '2rem', md: '2.2rem' }
          }}
        >
          Basic Information
        </Typography>

        <Box sx={{ width: '70%' }}>
          <Typography
            fontSize="16px"
            color="text.secondary"
            fontWeight={500}
            sx={{ pb: 1 }}
          >
            Enter your basic information to proceed to registration of your own restaurant on this platform
          </Typography>
        </Box>

        {fields.map((fieldObj, index) => (
          <Box key={index} sx={{ display: 'flex', flexDirection: 'column'}}>
            <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
              {fieldObj.label}
            </Typography>
            <TextField
              placeholder={fieldObj.placeholder}
              variant="outlined"
              fullWidth
              value={formData[fieldObj.field] || ''}
              onChange={(e) => handleChange(fieldObj.field, e.target.value)}
              error={!!errors[fieldObj.field]}
              helperText={errors[fieldObj.field] || ' '}
              sx={{
                pb:-1,
                '& input': { fontWeight: 500, fontSize: '15px' },
                '& input::placeholder': { color: '#969BA7' },
                '& .MuiOutlinedInput-root': {
                  borderRadius: '10px',
                  transition: '0.3s',
                  '&.Mui-focused fieldset': {
                    borderColor: theme.palette.primary.main,
                    boxShadow: '0 0 0 2px rgba(255, 145, 77, 0.2)'
                  }
                },
                '& .MuiOutlinedInput-root.Mui-focused': {
                  borderColor: '#3f51b5',
                  boxShadow: '0 0 0 2px rgba(63,81,181,0.1)'
                }
              }}
            />
          </Box>
        ))}

        <Box sx={{ pt: 2 }}>
          <Button
            variant="contained"
            fullWidth
            onClick={handleNextClick}
            sx={{
              fontFamily: 'PlusJakartaSans',
              fontWeight: 600,
              fontSize: { xs: '14px', sm: '16px' },
              height: { xs: '45px', sm: '52px' },
              borderRadius: '50px',
              textTransform: 'none',
              color: 'white',
              backgroundColor: theme.palette.primary.main,
              '&:hover': {
                backgroundColor: theme.palette.primary.hover,
              },
            }}
          >
            Next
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

export default BasicInformation;
