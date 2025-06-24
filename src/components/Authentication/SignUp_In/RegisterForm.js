import React, { useState } from 'react';
import { TextField, Button, Typography, Stack, Box, IconButton, InputAdornment } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import { VisibilityOutlined } from '@mui/icons-material';
import SidePanel from './SidePanel';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../../../services/authService';

const Register = () => {
    const theme = useTheme();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const handleTogglePassword = () => {
        setShowPassword((prev) => !prev);
    };

    const handleToggleConfirmPassword = () => {
        setShowConfirmPassword((prev) => !prev);
    };

 const handleRegister = async () => {
    setLoading(true);
    setError('');
    setSuccessMessage('');

    const result = await authService.register(email, password, confirmPassword);

    if (!result.success) {
        if (result.errors) {
            const firstError = Object.values(result.errors)[0][0];
            setError(firstError);
        } else if (result.message && result.message.includes('Duplicate entry')) {
            setError('The email has already been taken.');
        } else {
            setError(result.message || 'Registration failed');
        }
        setLoading(false);
        return;
    }

    // تسجيل ناجح
    localStorage.setItem('token', result.data.token);
    localStorage.setItem('refresh_token', result.data.refresh_token);

    setTimeout(() => {
        navigate('/dashboard', { replace: true }); // استبدال الرابط وعدم السماح بالعودة
        setLoading(false);
    }, 500);
};

    return (
        <Box bgcolor={"background.default"} color={"text.primary"} display="flex" sx={{
            width: '100vw',
            height: '100vh',
            overflow: 'auto',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': {
                display: 'none',
            },
        }}>
            <SidePanel />

            <Box sx={{
                marginLeft: { xs: 0, sm: '50%' },
                width: { xs: '100%', sm: '50%' },
            }}>
                <Box
                    flex={1}
                    paddingTop={4}
                    paddingBottom={4}
                    paddingLeft={2}
                    paddingRight={2}
                    sx={{
                        backgroundColor: '#FFFFFF',
                        minHeight: '10vh',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        position: 'sticky',
                    }}
                >
                    <Box
                        sx={{
                            width: {
                                xs: '120%',
                                sm: '100%',
                                md: '120%',
                                lg: '120%'
                            },
                            maxWidth: '600px'
                        }}
                    >
                        <Stack spacing={2}>
                            <Box>
                                <img
                                    src="/image.png"
                                    alt="logo"
                                    style={{
                                        width: '4vw',
                                        maxWidth: '80px',
                                        height: 'auto',
                                        objectFit: 'contain'
                                    }}
                                />
                            </Box>

                            <Typography
                                variant="h4"
                                fontWeight={700}
                                sx={{
                                    fontSize: {
                                        xs: '1.8rem',
                                        sm: '2rem',
                                        md: '2.2rem'
                                    }
                                }}
                            >
                                Register
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                fontWeight={500}
                                sx={{ pb: 1 }}
                            >
                                Please fill out the registration form with accurate information to
                                create your account successfully.
                            </Typography>

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Typography
                                    variant="body2"
                                    color="black"
                                    sx={{
                                        fontWeight: '500',
                                        fontSize: '16px'
                                    }}
                                >
                                    Email
                                </Typography>
                                <TextField
                                    placeholder="Enter your email"
                                    type="email"
                                    variant="outlined"
                                    fullWidth
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    sx={{
                                        '& input': {
                                            fontWeight: 500,
                                            fontSize: '15px'
                                        },
                                        '& input::placeholder': {
                                            color: '#969BA7'
                                        },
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

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Typography
                                    variant="body2"
                                    color="black"
                                    sx={{
                                        fontWeight: '500',
                                        fontSize: '16px'
                                    }}
                                >
                                    Password
                                </Typography>
                                <TextField
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    fullWidth
                                    variant="outlined"
                                    autoComplete="new-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    sx={{
                                        '& input': {
                                            fontWeight: 500,
                                            fontSize: '15px'
                                        },
                                        '& input::placeholder': {
                                            color: '#969BA7'
                                        },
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
                                        },
                                        '& input::-ms-reveal, & input::-ms-clear': {
                                            display: 'none',
                                        },
                                    }}
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton onClick={handleTogglePassword} edge="end">
                                                    {showPassword ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlined />}
                                                </IconButton>
                                            </InputAdornment>
                                        )
                                    }}
                                />
                            </Box>

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                <Typography
                                    variant="body2"
                                    color="black"
                                    sx={{
                                        fontWeight: '500',
                                        fontSize: '16px'
                                    }}
                                >
                                    Confirm Password
                                </Typography>
                                <TextField
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder="Confirm your password"
                                    fullWidth
                                    variant="outlined"
                                    autoComplete="new-password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    sx={{
                                        '& input': {
                                            fontWeight: 500,
                                            fontSize: '15px'
                                        },
                                        '& input::placeholder': {
                                            color: '#969BA7'
                                        },
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '10px',
                                            transition: '0.3s',
                                            '&.Mui-focused fieldset': {
                                                borderColor: '#FF914D',
                                                boxShadow: '0 0 0 2px rgba(255, 145, 77, 0.2)'
                                            }
                                        },
                                        '& .MuiOutlinedInput-root.Mui-focused': {
                                            borderColor: '#3f51b5',
                                            boxShadow: '0 0 0 2px rgba(63,81,181,0.1)'
                                        },
                                        '& input::-ms-reveal, & input::-ms-clear': {
                                            display: 'none',
                                        },
                                    }}
                                    InputProps={{
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton onClick={handleToggleConfirmPassword} edge="end">
                                                    {showConfirmPassword ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlined />}
                                                </IconButton>
                                            </InputAdornment>
                                        )
                                    }}
                                />
                            </Box>

                            {/* Error & Success Message */}
                            {error && (
                                <Typography color="error" textAlign="center">
                                    {error}
                                </Typography>
                            )}
                            {successMessage && (
                                <Typography color="green" textAlign="center">
                                    {successMessage}
                                </Typography>
                            )}

                            <Box sx={{ pt: 2 }}>
                                <Button
                                    variant="contained"
                                    fullWidth
                                    onClick={handleRegister}
                                    disabled={loading}
                                    sx={{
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
                                    {loading ? 'Loading...' : 'Continue'}
                                </Button>
                            </Box>

                            {/* Divider */}
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 2 }}>
                                <Box sx={{ flex: 1, height: '1px', backgroundColor: '#E0E0E0' }} />
                                <Typography
                                    variant="body1"
                                    sx={{
                                        fontWeight: 500,
                                        fontSize: '16px',
                                        color: 'black'
                                    }}
                                >
                                    Or
                                </Typography>
                                <Box sx={{ flex: 1, height: '1px', backgroundColor: '#E0E0E0' }} />
                            </Box>

                            {/* Google */}
                            <Button
                                variant="outlined"
                                fullWidth
                                sx={{
                                    fontWeight: 500,
                                    fontSize: '16px',
                                    borderRadius: '50px',
                                    height: '50px',
                                    textTransform: 'none',
                                    gap: 1,
                                    borderColor: '#E6E6E6',
                                    color: 'black',
                                    '&:hover': {
                                        borderColor: 'black',
                                        backgroundColor: 'transparent'
                                    }
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <img
                                        src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                                        alt="Google"
                                        style={{ width: 25, height: 25 }}
                                    />
                                </Box>
                                Login with Google
                            </Button>

                            {/* Facebook */}
                            <Button
                                variant="outlined"
                                fullWidth
                                sx={{
                                    fontWeight: 500,
                                    fontSize: '16px',
                                    borderRadius: '50px',
                                    height: '50px',
                                    textTransform: 'none',
                                    gap: 1,
                                    borderColor: '#E6E6E6',
                                    color: 'black',
                                    '&:hover': {
                                        borderColor: 'black',
                                        backgroundColor: 'transparent'
                                    }
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <img
                                        src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png"
                                        alt="Facebook"
                                        style={{ width: 25, height: 25 }}
                                    />
                                </Box>
                                Login with Facebook
                            </Button>

                            <Typography
                                variant="body2"
                                sx={{
                                    fontSize: '16px',
                                    textAlign: 'center',
                                    color: '#969BA7',
                                    pt: 3
                                }}
                            >
                                Already have an account?{' '}
                                <Link
                                    to="/login"
                                    style={{
                                        color: '#2261FF',
                                        textDecoration: 'none'
                                    }}
                                >
                                    Login
                                </Link>
                            </Typography>

                            <Typography
                                variant="caption"
                                sx={{
                                    fontSize: '14px',
                                    textAlign: 'center',
                                    color: '#969BA7',
                                    pt: 5
                                }}
                            >
                                By log in, I agree to the  and{' '}
                                <a href="#" style={{ color: '#2261FF', textDecoration: 'none' }}>
                                    Terms of Service
                                </a>{' '}
                                and{' '}
                                <a href="#" style={{ color: '#2261FF', textDecoration: 'none' }}>
                                    Privacy Policy
                                </a>.
                            </Typography>
                        </Stack>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default Register;
