import React, { useState } from 'react';
import { Box, Button, TextField, Typography, IconButton, InputAdornment } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import { VisibilityOutlined } from '@mui/icons-material';
import authService from '../../../services/authService';

 const NewPassword = ({ emailOrPhone, onStepComplete }) => {
  const theme = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleTogglePassword = () => setShowPassword(prev => !prev);
  const handleToggleConfirmPassword = () => setShowConfirmPassword(prev => !prev);

  const handleSend = async () => {
    setErrors({});

    if (!password || !passwordConfirm) {
      alert("Please fill in both password fields.");
      return;
    }
    if (password !== passwordConfirm) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const response = await authService.updatePassword({
        email: emailOrPhone,
        password,
        confirmPassword: passwordConfirm
      });
      setLoading(false);

      if (response.success) {
        alert("Password updated successfully.");
        if (onStepComplete) onStepComplete();
      } else {
        alert(response.message || "Failed to update password.");
      }
    } catch (error) {
      setLoading(false);
      if (error.response && error.response.status === 422) {
        setErrors(error.response.data.errors || {});
      } else {
        alert("Error: " + (error.message || "Unknown error"));
      }
    }
  };

  return (
    <>
      <Box>
        <Box
          component="img"
          src="/image.png"
          alt="logo"
          sx={{
            width: { xs: '5vh', sm: '7vh' },
            maxWidth: { xs: '40px', sm: '80px' },
            height: 'auto',
            objectFit: 'contain'
          }}
        />
      </Box>

      <Typography
        variant="h4"
        fontWeight={700}
        sx={{
          fontSize: { xs: '1.8rem', sm: '2rem', md: '2.2rem' }
        }}
      >
        Create a New Password
      </Typography>

      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
        Enter your new password to regain access to your account.
      </Typography>

      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
        <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
          Password
        </Typography>
        <TextField
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password"
          fullWidth
          variant="outlined"
          autoComplete="new-password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          error={!!errors.password}
          helperText={errors.password && errors.password.join(' ')}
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
            '& input::-ms-reveal, & input::-ms-clear': { display: 'none' },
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

      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
        <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
          Confirm Password
        </Typography>
        <TextField
          type={showConfirmPassword ? 'text' : 'password'}
          placeholder="Confirm your password"
          fullWidth
          variant="outlined"
          autoComplete="new-password"
          value={passwordConfirm}
          onChange={e => setPasswordConfirm(e.target.value)}
          error={!!errors.password_confirmation}
          helperText={errors.password_confirmation && errors.password_confirmation.join(' ')}
          sx={{
            '& input': { fontWeight: 500, fontSize: '15px' },
            '& input::placeholder': { color: '#969BA7' },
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
            '& input::-ms-reveal, & input::-ms-clear': { display: 'none' },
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

      <Button
        variant="contained"
        fullWidth
        onClick={handleSend}
        disabled={loading}
        sx={{
          color: 'white',
          backgroundColor: theme.palette.primary.main,
          borderRadius: '30px',
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '16px',
          height: '48px',
          '&:hover': {
            backgroundColor: theme.palette.primary.hover,
            transition: 'all 0.4s ease'
          }
        }}
      >
        {loading ? "Sending..." : "Send"}
      </Button>

  {/* Terms */}
       <Typography
         // variant="caption"
         textAlign="center"
         fontWeight={500}
 
         sx={{ fontSize: '16px', width: '100%', mx: 'auto', color: '#969BA7', mt: 2 }}
 
       >
         By logging in, I agree to the{' '}
         <Box
           component="span"
           sx={{ color: '#2261FF', cursor: 'pointer', textDecoration: 'none' }}
           onClick={() => window.open('/terms', 'TermsOfService')}
         >
           Terms of Service
         </Box>{' '}
         and{' '}
         <Box
           component="span"
           sx={{ color: '#2261FF', cursor: 'pointer', textDecoration: 'none' }}
           onClick={() => window.open('/privacy', 'PrivacyPolicy')}
         >
           Privacy Policy
         </Box>.
       </Typography>
    </>
  );
};

export default NewPassword;
