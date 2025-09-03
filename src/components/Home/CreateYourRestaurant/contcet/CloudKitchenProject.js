import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Stack,
  Button,
  useTheme,
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  MenuItem,
  FormControl,
  FormHelperText
} from '@mui/material';

import authService from '../../../../services/authService'; // تأكد من المسار الصحيح

const CloudKitchenProject = ({
  currentStepIndex = 0,
  onNext,
  formData,
  updateFormData,
}) => {
  const theme = useTheme();
  const [cuisineTypes, setCuisineTypes] = useState([]);
  const [errors, setErrors] = useState({});

  //cuisineTypes
  useEffect(() => {
    const fetchCuisineTypes = async () => {
      const data = await authService.cuisineTypes();
      setCuisineTypes(data);
    };
    fetchCuisineTypes();
  }, []);

  useEffect(() => {
    if (formData.menu_status === undefined) {
      updateFormData({ menu_status: false });
    }
    if (formData.is_existing_brand === undefined) {
      updateFormData({ is_existing_brand: false });
    }
  }, []);

const handleChange = (e) => {
  const { name, value } = e.target;
  if (name === 'is_existing_brand' || name === 'menu_status') {
    updateFormData({ [name]: value === 'yes' });
  } else {
    updateFormData({ [name]: value });
  }
};


  const validate = () => {
    let tempErrors = {};
    if (!formData.name || formData.name.trim() === '') {
      tempErrors.name = 'Restaurant Name is required';
    }
    if (!formData.cuisine_type_id) {
      tempErrors.cuisine_type_id = 'Cuisine Type is required';
    }
    if (typeof formData.is_existing_brand !== 'boolean') {
      tempErrors.is_existing_brand = 'Existing Brand selection is required';
    }
    if (!formData.location || formData.location.trim() === '') {
      tempErrors.location = 'Location is required';
    }
    if (typeof formData.menu_status !== 'boolean') {
      tempErrors.menu_status = 'Menu Status selection is required';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <Box
      sx={{
        height: { xs: '90%', sm: '100%', md: '92.5%' },
        backgroundColor: '#FFFFFF',
        px: 4,
        pt: 5,
        pb: 11,
        display: 'block',
        borderRadius: 2,
        boxShadow: '0px 1px 4px rgba(0,0,0,0.05)',
        position: 'relative',
        width: { xs: '85%', sm: '90%' },
      }}
    >
      <Stack spacing={2.5}>
        <Typography
          fontWeight={700}
          sx={{
            fontSize: {
              xs: '1.8rem',
              sm: '2rem',
              md: '2.2rem'
            }
          }}
        >
          Cloud Kitchen Project
        </Typography>
        <Box sx={{ width: '80%' }}>
          <Typography
            fontSize="16px"
            color="text.secondary"
            fontWeight={500}
            sx={{ pb: 1 }}
          >
            Enter your basic information to proceed to registration of your own restaurant on this platform
          </Typography>
        </Box>

        {/* Restaurant Name */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Restaurant Name
          </Typography>
          <TextField
            name="name"
            placeholder="Al-Baik Foods"
            variant="outlined"
            fullWidth
            value={formData.name || ''}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
            sx={{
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

        {/* Cuisine Type */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Cuisine Type
          </Typography>
          <TextField
            select
            name="cuisine_type_id"
            placeholder="Select Cuisine Type"
            variant="outlined"
            fullWidth
            value={formData.cuisine_type_id || ''}
            onChange={handleChange}
            error={!!errors.cuisine_type_id}
            helperText={errors.cuisine_type_id}
            sx={{
              '& .MuiSelect-select': { fontWeight: 500, fontSize: '15px' },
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
          >
            {cuisineTypes.length > 0 ? (
              cuisineTypes.map((type) => (
                <MenuItem key={type.id} value={type.id}>
                  {type.name}
                </MenuItem>
              ))
            ) : (
              <MenuItem disabled>No Cuisine Types Found</MenuItem>
            )}
          </TextField>
        </Box>

        {/* Existing Brand */}
        <Box>
          <Typography
            variant="body2"
            sx={{ fontWeight: 500, fontSize: '16px', mb: 1, mt: 2, color: '#191635' }}
          >
            Existing Brand
          </Typography>
          <FormControl error={!!errors.is_existing_brand}>
            <RadioGroup
              row
              name="is_existing_brand"
              value={formData.is_existing_brand ? 'yes' : 'no'}
              onChange={handleChange}
            >
              <FormControlLabel
                value="yes"
                control={
                  <Radio
                    sx={{
                      color: 'rgba(150, 155, 167, 0.6)',
                      transform: 'scale(0.85)',
                      '&.Mui-checked': {
                        color: theme.palette.primary.main
                      }
                    }}
                  />
                }
                label="Yes"
              />
              <FormControlLabel
                value="no"
                control={
                  <Radio
                    sx={{
                      color: 'rgba(150, 155, 167, 0.6)',
                      transform: 'scale(0.85)',
                      '&.Mui-checked': {
                        color: theme.palette.primary.main
                      }
                    }}
                  />
                }
                label="No"
              />
            </RadioGroup>
            {errors.is_existing_brand && (
              <FormHelperText>{errors.is_existing_brand}</FormHelperText>
            )}
          </FormControl>
        </Box>

        {/* Further Brand Details */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '16px' }}>
            Further Brand Details
          </Typography>
          <TextField
            name="brand_details"
            placeholder="We need Pizza Machine"
            variant="outlined"
            fullWidth
            multiline
            minRows={3}
            value={formData.brand_details || ''}
            onChange={handleChange}
            error={!!errors.brand_details}
            helperText={errors.brand_details}
            sx={{
              '& .MuiInputBase-root': {
                fontWeight: 500,
                fontSize: '15px',
                alignItems: 'start',
              },
              '& textarea::placeholder': {
                color: '#969BA7',
              },
              '& .MuiOutlinedInput-root': {
                borderRadius: '10px',
                transition: '0.3s',
                '&.Mui-focused fieldset': {
                  borderColor: theme.palette.primary.main,
                  boxShadow: '0 0 0 2px rgba(255, 145, 77, 0.2)',
                },
              },
              '& .MuiOutlinedInput-root.Mui-focused': {
                borderColor: '#3f51b5',
                boxShadow: '0 0 0 2px rgba(63,81,181,0.1)',
              }
            }}
          />
        </Box>

        {/* Age Group */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Age Group
          </Typography>
          <TextField
            name="age_group"
            placeholder="15 - 75"
            variant="outlined"
            fullWidth
            value={formData.age_group || ''}
            onChange={handleChange}
            error={!!errors.age_group}
            helperText={errors.age_group}
            sx={{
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

        {/* Location */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Location
          </Typography>
          <TextField
            name="location"
            placeholder="Street 123, Jordan"
            variant="outlined"
            fullWidth
            value={formData.location || ''}
            onChange={handleChange}
            error={!!errors.location}
            helperText={errors.location}
            sx={{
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

        {/* Menu Status */}
        <Box>
          <Typography
            variant="body2"
            sx={{ fontWeight: 500, fontSize: '16px', mb: 1, mt: 2, color: '#191635' }}
          >
            Menu Status
          </Typography>
          <FormControl error={!!errors.menu_status}>
            <RadioGroup
              row
              name="menu_status"
              value={formData.menu_status ? 'yes' : 'no'}
              onChange={handleChange}
            >
              <FormControlLabel
                value="yes"
                control={
                  <Radio
                    sx={{
                      color: 'rgba(150, 155, 167, 0.6)',
                      transform: 'scale(0.85)',
                      '&.Mui-checked': {
                        color: theme.palette.primary.main
                      }
                    }}
                  />
                }
                label="Yes"
              />
              <FormControlLabel
                value="no"
                control={
                  <Radio
                    sx={{
                      color: 'rgba(150, 155, 167, 0.6)',
                      transform: 'scale(0.85)',
                      '&.Mui-checked': {
                        color: theme.palette.primary.main
                      }
                    }}
                  />
                }
                label="No"
              />
            </RadioGroup>
            {errors.menu_status && (
              <FormHelperText>{errors.menu_status}</FormHelperText>
            )}
          </FormControl>
        </Box>

        {/* زر Next */}
        <Box sx={{ pt: 2.8 }}>
          <Button
            variant="contained"
            fullWidth
            onClick={handleNext}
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
        </Box>
      </Stack>
    </Box>
  );
};

export default CloudKitchenProject;
