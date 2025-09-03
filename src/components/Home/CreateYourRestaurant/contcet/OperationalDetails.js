import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Stack,
  Button,
  useTheme,
  TextField,
  MenuItem,
} from '@mui/material';
import authService from '../../../../services/authService'; // ← عدّل المسار حسب مكانك

const OperationalDetails = ({
  currentStepIndex = 0,
  onNext,
  onBack,
  formData,
  updateFormData,
}) => {
  const theme = useTheme();
  const [countries, setCountries] = useState([]);
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [errors, setErrors] = useState({}); // <-- حالة الأخطاء

  useEffect(() => {
    const fetchCountries = async () => {
      setLoadingCountries(true);
      const result = await authService.getCountries();
      if (result.success) {
        setCountries(result.data);
      } else {
        console.error(result.message);
      }
      setLoadingCountries(false);
    };

    fetchCountries();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateFormData({ [name]: value });
  };

  // التحقق من صحة الحقول
 const validate = () => {
  let tempErrors = {};

  // التحقق من أن الحقل غير فارغ
  if (!formData.staff_members || formData.staff_members.trim() === '') {
    tempErrors.staff_members = 'Staff Members is required';
  } 
  // التحقق من أن القيمة رقمية
  else if (isNaN(formData.staff_members)) {
    tempErrors.staff_members = 'Staff Members must be a number';
  }

  if (!formData.country_id || formData.country_id === '') {
    tempErrors.country_id = 'Country selection is required';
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
        height: { xs: '90%', sm: '100%', md: 740 },
        backgroundColor: '#FFFFFF',
        px: 4,
        pt: { xs: 4, md: 14.5 },
        pb: { xs: 20, sm: 20, md: 0 },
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
              md: '2.2rem',
            },
          }}
        >
          Operational Details
        </Typography>

        <Box sx={{ width: '70%' }}>
          <Typography
            fontSize="16px"
            color="text.secondary"
            fontWeight={500}
            sx={{ pb: 1 }}
          >
            Enter your basic information to proceed to registration of your
            own restaurant on this platform
          </Typography>
        </Box>

        {/* Staff Members Input */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography
            variant="body2"
            color="black"
            sx={{ fontWeight: '500', fontSize: '16px' }}
          >
            Staff Members
          </Typography>
          <TextField
            name="staff_members"
            placeholder="200 (100 Chefs, 100 Cooks)"
            variant="outlined"
            fullWidth
            value={formData.staff_members || ''}
            onChange={handleChange}
            error={!!errors.staff_members}
            helperText={errors.staff_members}
            sx={{
              '& input': { fontWeight: 500, fontSize: '15px' },
              '& input::placeholder': { color: '#969BA7' },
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
              },
            }}
          />
        </Box>

        {/* Country Selector */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography
            variant="body2"
            color="black"
            sx={{ fontWeight: '500', fontSize: '16px' }}
          >
            Country
          </Typography>
          <TextField
            select
            name="country_id"
            fullWidth
            value={formData.country_id || ''}
            onChange={handleChange}
            disabled={loadingCountries}
            error={!!errors.country_id}
            helperText={errors.country_id}
            sx={{
              '& .MuiSelect-select': {
                fontWeight: 500,
                fontSize: '15px',
                minHeight: '40px',
                display: 'flex',
                alignItems: 'center',
              },
              '& .MuiOutlinedInput-input': { padding: '10.5px 14px' },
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
              },
            }}
          >
            <MenuItem value="" disabled hidden>
              {loadingCountries ? 'Loading...' : 'Select your country'}
            </MenuItem>
            {countries.map((country) => (
              <MenuItem key={country.id} value={country.id}>
                {country.name}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        {/* Expansion Plan Cities Input */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography
            variant="body2"
            color="black"
            sx={{ fontWeight: '500', fontSize: '16px' }}
          >
            Expansion Plan Cities
          </Typography>
          <TextField
            name="expansion_plan_cities" // ← ✅ الاسم الصحيح المتوقع من الـ API
            placeholder="Layyah  Lahore  Islamabad"
            variant="outlined"
            fullWidth
            value={formData.expansion_plan_cities || ''}
            onChange={handleChange}
            sx={{
              '& input': { fontWeight: 500, fontSize: '15px' },
              '& input::placeholder': { color: '#969BA7' },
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
              },
            }}
          />

        </Box>

        {/* Next Button */}
        <Box sx={{ pt: 2 }}>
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

          {/* Back Button */}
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

export default OperationalDetails;
