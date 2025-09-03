import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Stack,
    Button,
    useTheme,
    TextField,
    Modal,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';

const Equipment = ({ formData, updateFormData, onNext, onBack }) => {
    const theme = useTheme();
    const navigate = useNavigate();

    const [equipment, setEquipment] = useState(formData.equipment || {
        oven: '',
        grill: '',
        freezer: '',
    });

    const [errors, setErrors] = useState({});
    const [modalOpen, setModalOpen] = useState(false);
    const [newEquipment, setNewEquipment] = useState({ name: '', quantity: '' });

    useEffect(() => {
        updateFormData({ equipment });
    }, [equipment]);

    const handleInputChange = (key, value) => {
        setEquipment(prev => ({ ...prev, [key]: value }));
    };

    const validateFields = () => {
        const newErrors = {};
        Object.entries(equipment).forEach(([key, value]) => {
            if (!value || isNaN(value) || Number(value) < 0) {
                newErrors[key] = `${key} must be a positive number`;
            }
        });
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNextClick = () => {
        if (validateFields()) {
            if (onNext) onNext();
            else navigate('/dashboard');
        }
    };

    const handleAddEquipment = () => {
        if (!newEquipment.name.trim() || !newEquipment.quantity || isNaN(newEquipment.quantity)) {
            return;
        }
        setEquipment(prev => ({
            ...prev,
            [newEquipment.name.toLowerCase()]: newEquipment.quantity,
        }));
        setNewEquipment({ name: '', quantity: '' });
        setModalOpen(false);
    };

    return (
        <Box
            sx={{
                height: { xs: '90%', sm: '100%', md: 740 },
                backgroundColor: '#FFFFFF',
                px: 4,
                pt: { xs: 4, md: 12 },
                pb: { xs: 20, sm: 12, md: 3 },
                display: 'block',
                borderRadius: 2,
                boxShadow: '0px 1px 4px rgba(0,0,0,0.05)',
                width: { xs: '85%', sm: '90%' },
                position: 'relative',
            }}
        >
            <Stack spacing={1}>
                <Typography fontWeight={700} sx={{ fontSize: { xs: '1.8rem', sm: '2rem', md: '2.2rem' } }}>
                    Equipment
                </Typography>

                <Box sx={{ width: '70%' }}>
                    <Typography fontSize="16px" color="text.secondary" fontWeight={500}>
                        Enter your kitchen equipment details to complete your restaurant registration.
                    </Typography>
                </Box>

                {/* Dynamic Equipment Fields */}
                {Object.keys(equipment).map((key) => (
                    <InputField
                        key={key}
                        label={key.charAt(0).toUpperCase() + key.slice(1)}
                        placeholder="0"
                        theme={theme}
                        value={equipment[key]}
                        onChange={(val) => handleInputChange(key, val)}
                        error={errors[key]}
                    />
                ))}

                {/* Add More Equipment Button */}
                <Box>
                    <Button
                        variant="text"
                        fullWidth
                        startIcon={<AddIcon />}
                        sx={{
                            fontWeight: 600,
                            fontSize: { xs: '14px', sm: '16px' },
                            height: { xs: '45px', sm: '52px' },
                            borderRadius: '50px',
                            textTransform: 'none',
                            color: theme.palette.primary.main,
                            '&:hover': { backgroundColor: 'transparent' }
                        }}
                        onClick={() => setModalOpen(true)}
                    >
                        Add More
                    </Button>
                </Box>

                {/* Next Button */}
                <Box>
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

            {/* Modal for Adding Equipment */}
            <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 400,
                        bgcolor: 'background.paper',
                        borderRadius: 2,
                        boxShadow: 24,
                        p: 4,
                    }}
                >
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Add New Equipment
                    </Typography>
                    <TextField
                        fullWidth
                        label="Equipment Name"
                        value={newEquipment.name}
                        onChange={(e) => setNewEquipment({ ...newEquipment, name: e.target.value })}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Quantity"
                        type="number"
                        value={newEquipment.quantity}
                        onChange={(e) => setNewEquipment({ ...newEquipment, quantity: e.target.value })}
                        sx={{ mb: 2 }}
                    />
                    <Button
                        variant="contained"
                        fullWidth
                        onClick={handleAddEquipment}
                        sx={{
                            color: '#fff',
                            fontWeight: 600,
                            borderRadius: '50px',
                            textTransform: 'none',
                        }}
                    >
                        Add
                    </Button>
                </Box>
            </Modal>
        </Box>
    );
};

const InputField = ({ label, placeholder, theme, value, onChange, error }) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Typography variant="body2" sx={{ fontWeight: 500, fontSize: '16px', color: 'black' }}>
            {label}
        </Typography>
        <TextField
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
                        boxShadow: '0 0 0 2px rgba(255, 145, 77, 0.2)',
                    }
                },
                '& .MuiOutlinedInput-root.Mui-focused': {
                    borderColor: theme.palette.primary.main,
                    boxShadow: '0 0 0 2px rgba(255,145,77,0.1)',
                }
            }}
        />
    </Box>
);

export default Equipment;
