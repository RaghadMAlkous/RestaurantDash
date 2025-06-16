import React, { useState } from 'react';
import {
  Box,
  Typography,
  Stack,
  Button,
  useTheme,
  FormGroup,
  FormControlLabel,
  Checkbox,
} from '@mui/material';

const AdditionalSupport = ({ currentStepIndex = 0, onNext, onBack }) => {
  const theme = useTheme();
  const [selectedOptions, setSelectedOptions] = useState([]);

  const handleCheckboxChange = (option) => {
    setSelectedOptions((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option]
    );
  };

  const options = ['Supplier Assistance', 'Staff Training'];

  return (
    <Box
      sx={{
        height: { xs: '90%', sm: '100%', md: 740 },
        backgroundColor: '#FFFFFF',
        px: 4,
        pt: { xs: 4, md: 12 },
        pb: 4,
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
          Additional Support
        </Typography>
        <Box sx={{ width: '70%' }}>
          <Typography
            fontSize="16px"
            color="text.secondary"
            fontWeight={500}
            sx={{ pb: 1 }}
          >
            Enter your basic information to proceed to registration of your own
            restaurant on this platform
          </Typography>
        </Box>

        {/* Checkboxes for Additional Support Options */}
        <Box sx={{ mt: 2 }}>
          <Typography
            variant="body2"
            color="black"
            sx={{ fontWeight: '500', fontSize: '16px', mb: 1 }}
          >
            Select Additional Support Options
          </Typography>
          <FormGroup
            row
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 1.5,
            }}
          >
            {options.map((option) => {
              const isChecked = selectedOptions.includes(option);
              return (
                <FormControlLabel
                  key={option}
                  control={
                    <Checkbox
                      checked={isChecked}
                      onChange={() => handleCheckboxChange(option)}
                      sx={{
                        transform: 'scale(1.5)',
                        color: '#F0EDED',
                        '&.Mui-checked': {
                          color: '#FF914D',
                        },
                      }}
                    />
                  }
                  label={
                    <Typography
                      sx={{
                        color: isChecked ? '#e57f3f' : '#969BA7',
                        fontWeight: 500,
                        fontSize: '16px',
                      }}
                    >
                      {option}
                    </Typography>
                  }
                  sx={{
                    m: 0,
                    width: { xs: '100%', sm: '48%', md: '40%' },
                  }}
                />
              );
            })}
          </FormGroup>
        </Box>

        {/* Buttons */}
        <Box sx={{ pt: 2 }}>
          <Button
            variant="contained"
            fullWidth
            onClick={onNext}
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

export default AdditionalSupport;
