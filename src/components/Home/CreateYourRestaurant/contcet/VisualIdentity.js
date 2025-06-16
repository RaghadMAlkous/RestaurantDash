import React from 'react';
import {
    Box,
    Typography,
    Stack,
    Button,
    useTheme,
    TextField,
    RadioGroup,
    FormControlLabel,
    Radio
} from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

const VisualIdentity = ({ currentStepIndex = 0, onNext, onBack }) => {
    const theme = useTheme();

    return (
        <Box
            sx={{
                height: { xs: '90%', sm: '100%', md: 740 },
                backgroundColor: '#FFFFFF',
                px: 4,
                pt: { xs: 4, md: 4.5 },
                pb: 10,
                borderRadius: 2,
                boxShadow: '0px 1px 4px rgba(0,0,0,0.05)',
                width: { xs: '85%', sm: '90%' },
                mx: 'auto'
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
                    Visual Identity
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


                <Box sx={{}}>
                    <Typography
                        variant="body2"
                        sx={{ fontWeight: 500, fontSize: '16px', mb: 1, mt: 2, color: '#191635' }}
                    >
                        Visual Identity
                    </Typography>
                    <RadioGroup row name="additionalFacilities">
                        <FormControlLabel
                            value="yes"
                            control={
                                <Radio
                                    sx={{

                                        color: 'rgba(150, 155, 167, 0.6)', // شفافية اللون
                                        transform: 'scale(0.85)',          // تقليل حجم الزر لتقليل "سُمك الحواف"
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
                                        pl: 5,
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
                </Box>

                {/* OR Separator */}
                <Box>
                   
                    <Typography
                        sx={{
                            fontWeight: 500,
                            fontSize: '16px',
                            color: 'black',
                            mb:2 ,
                            pl: 1, // padding left (اختياري)
                        }}
                    >
                        Upload Logo / Color Scheme If Any
                    </Typography>

                    {/* Upload Menu Picture */}
                    <Box
                        component="label"
                        htmlFor="upload-image"
                        sx={{
                            border: '2px dashed #ccc',
                            borderRadius: '10px',
                            height: '100px',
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
                        Upload Picture
                        <input id="upload-image" type="file" accept="image/*" hidden />
                    </Box>
                </Box>


                {/* Buttons: Back and Next */}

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

                    {/* زر Back تحت زر Next */}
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
                            display: { xs: 'block', sm: 'block', md: 'none' }, // يظهر فقط في xs و sm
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

export default VisualIdentity;
