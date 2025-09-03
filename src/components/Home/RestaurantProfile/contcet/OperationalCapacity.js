import React, { useState } from 'react';
import { Box, Typography, Stack, Button, useTheme, TextField } from '@mui/material';

const OperationalCapacity = ({ formData, updateFormData, onNext, onBack }) => {
    const theme = useTheme();

    const [capacity, setCapacity] = useState({
        Maximum_orders_per_day: formData.Maximum_orders_per_day || '',
        Number_of_Cheff: formData.Number_of_Cheff || '',
        Number_of_Waiters: formData.Number_of_Waiters || '',
        Number_of_Cookers: formData.Number_of_Cookers || '',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (field, value) => {
        if (/^\d*$/.test(value)) { // السماح فقط بالأرقام
            setCapacity(prev => ({ ...prev, [field]: value }));
        }
    };

    const validateFields = () => {
        const newErrors = {};
        Object.entries(capacity).forEach(([key, value]) => {
            if (!value || isNaN(Number(value)) || Number(value) < 0) {
                newErrors[key] = 'Please enter a positive number';
            }
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNextClick = () => {
        if (validateFields()) {
            updateFormData(capacity); // تحديث الأب عند الضغط على Next فقط
            if (onNext) onNext();
        }
    };

    const InputField = ({ label, value, onChange, placeholder, error }) => (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography variant="body2" color="black" sx={{ fontWeight: 500, fontSize: '16px' }}>
                {label}
            </Typography>
            <TextField
                type="number"
                placeholder={placeholder}
                variant="outlined"
                fullWidth
                value={value}
                onChange={(e) => onChange(e.target.value)}
                error={!!error}
                helperText={error || ' '}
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
                        borderColor: theme.palette.primary.main,
                        boxShadow: '0 0 0 2px rgba(63,81,181,0.1)'
                    }
                }}
            />
        </Box>
    );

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
            <Stack spacing={1.5}>
                <Typography fontWeight={700} sx={{ fontSize: { xs: '1.8rem', sm: '2rem', md: '2.2rem' } }}>
                    Operational Capacity
                </Typography>

                <Box sx={{ width: '70%' }}>
                    <Typography fontSize="16px" color="text.secondary" fontWeight={500} sx={{ pb: 1 }}>
                        Enter your basic information to proceed to registration of your own restaurant on this platform
                    </Typography>
                </Box>

                <InputField
                    label="Maximum Orders Per Day"
                    value={capacity.Maximum_orders_per_day}
                    onChange={(val) => handleChange('Maximum_orders_per_day', val)}
                    placeholder="5000"
                    error={errors.Maximum_orders_per_day}
                />

                <InputField
                    label="Number of Chefs"
                    value={capacity.Number_of_Cheff}
                    onChange={(val) => handleChange('Number_of_Cheff', val)}
                    placeholder="20"
                    error={errors.Number_of_Cheff}
                />

                <InputField
                    label="Number of Waiters"
                    value={capacity.Number_of_Waiters}
                    onChange={(val) => handleChange('Number_of_Waiters', val)}
                    placeholder="200"
                    error={errors.Number_of_Waiters}
                />

                <InputField
                    label="Number of Kitchen Assistants"
                    value={capacity.Number_of_Cookers}
                    onChange={(val) => handleChange('Number_of_Cookers', val)}
                    placeholder="200"
                    error={errors.Number_of_Cookers}
                />

                {/* Buttons */}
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
                            '&:hover': { backgroundColor: theme.palette.primary.hover },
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

export default OperationalCapacity;
