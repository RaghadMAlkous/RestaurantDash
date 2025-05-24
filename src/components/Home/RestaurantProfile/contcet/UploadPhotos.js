import React, { useState } from 'react';
import {
    Box,
    Typography,
    Stack,
    Button,
    useTheme
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ConfirmationDialog from './ConfirmationDialog'; // ✅ استدعاء المودال المنفصل

const UploadPhotos = ({ currentStepIndex = 0, onNext, onBack }) => {
    const theme = useTheme();
    const navigate = useNavigate();
    const [openModal, setOpenModal] = useState(false);

    const handleOpenModal = () => setOpenModal(true);
    const handleCloseModal = () => setOpenModal(false);
    const handleConfirmNext = () => {
        handleCloseModal();
        onNext();
    };

    return (
        <Box
            sx={{
                height: { xs: '90%', sm: '100%', md: 740 },
                backgroundColor: '#FFFFFF',
                px: 4,
                pt: {xs:4,md:11},
                pb: 10,
                display: 'block',
                borderRadius: 2,
                boxShadow: '0px 1px 4px rgba(0,0,0,0.05)',
                position: 'relative',
                width: { xs: '85%', sm: '90%' },
            }}
        >
            <Stack spacing={2.5}>
                <Typography fontWeight={700} sx={{
                    fontSize: { xs: '1.8rem', sm: '2rem', md: '2.2rem' }
                }}>
                    Upload Photos
                </Typography>

                <Box sx={{ width: '70%' }}>
                    <Typography fontSize="16px" color="text.secondary" fontWeight={500} sx={{ pb: 1 }}>
                        Enter your basic information to proceed to registration of your own restaurant on this platform
                    </Typography>
                </Box>

                {/* Kitchen Interior’s */}
                <Box sx={{ pt: 1 }}>
                    <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
                        Kitchen Interior’s
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1 }}>
                        <Box
                            component="label"
                            htmlFor="upload-image-interior"
                            sx={{
                                border: '2px dashed #ccc',
                                borderRadius: '10px',
                                height: '120px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                cursor: 'pointer',
                                color: '#969BA7',
                                backgroundColor: '#FAFAFA',
                                fontWeight: 500,
                                fontSize: '15px',
                                textAlign: 'center',
                                transition: 'border-color 0.3s',
                                '&:hover': {
                                    borderColor: '#FF914D',
                                    backgroundColor: '#fffaf5',
                                }
                            }}
                        >
                            Upload Interior Picture
                            <input id="upload-image-interior" type="file" accept="image/*" hidden />
                        </Box>
                    </Box>
                </Box>

                {/* Kitchen Equipment’s */}
                <Box sx={{ pt: 1 }}>
                    <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
                        Kitchen Equipment’s
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1 }}>
                        <Box
                            component="label"
                            htmlFor="upload-image-equipment"
                            sx={{
                                border: '2px dashed #ccc',
                                borderRadius: '10px',
                                height: '120px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                cursor: 'pointer',
                                color: '#969BA7',
                                backgroundColor: '#FAFAFA',
                                fontWeight: 500,
                                fontSize: '15px',
                                textAlign: 'center',
                                transition: 'border-color 0.3s',
                                '&:hover': {
                                    borderColor: '#FF914D',
                                    backgroundColor: '#fffaf5',
                                }
                            }}
                        >
                            Upload Equipment Picture
                            <input id="upload-image-equipment" type="file" accept="image/*" hidden />
                        </Box>
                    </Box>
                </Box>

                {/* Buttons */}
                <Box sx={{ pt: 2 }}>
                    <Button
                        variant="contained"
                        fullWidth
                        onClick={handleOpenModal}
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
                                backgroundColor: theme.palette.primary.hover
                            }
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
                            }
                        }}
                    >
                        Back
                    </Button>
                </Box>
            </Stack>

            {/* ✅ Confirmation Modal */}
            <ConfirmationDialog
                open={openModal}
                onClose={handleCloseModal}
                onConfirm={handleConfirmNext}
                title="Confirm Submission"
                description="Are you sure you want to proceed to the next step?"
            />
        </Box>
    );
};

export default UploadPhotos;
