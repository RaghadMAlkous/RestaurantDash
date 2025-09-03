import React, { useState, useRef } from 'react';
import {
  Box, TextField, Typography, Button, Stack, useTheme,
  Snackbar, Alert
} from '@mui/material';
import authService from '../../../services/authService';

const OtpVerification = ({ emailOrPhone, onStepComplete }) => {
  const [otp, setOtp] = useState(Array(6).fill(''));
  const inputRefs = useRef(Array(6).fill().map(() => React.createRef()));
  const [loading, setLoading] = useState(false);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');

  const theme = useTheme();

  const handleSnackbarClose = (event, reason) => {
    if (reason === 'clickaway') return;
    setSnackbarOpen(false);
  };

  const handleSend = async () => {
    const otpCode = otp.join('');
    if (otpCode.length < 6) {
      setSnackbarMessage("Please enter the complete OTP code.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    }
    setLoading(true);
    try {
      const response = await authService.verifyCode(emailOrPhone, otpCode);
      setLoading(false);
      if (response.success !== false) {
        setSnackbarMessage("OTP verified successfully.");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        if (onStepComplete) onStepComplete();  // الانتقال للخطوة التالية
      } else {
        setSnackbarMessage(response.message || "Invalid OTP code.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
    } catch (error) {
      setLoading(false);
      setSnackbarMessage("Failed to verify OTP. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      inputRefs.current[index + 1].current.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].current.focus();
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
          fontSize: {
            xs: '1.8rem',
            sm: '2rem',
            md: '2.2rem'
          }
        }}
      >
        Enter OTP Verification
      </Typography>

      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
        Kindly enter the OTP code sent to your registered email/phone for account verification.
      </Typography>

      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
        <Stack
          direction="row"
          spacing={{ xs: 0, sm: 1, md: 1.5 }}
          justifyContent={{ xs: 'center', sm: 'center', md: 'flex-start' }}
          flexWrap="wrap"
          sx={{
            width: '100%',
            px: { xs: 0, sm: '0.5rem', md: '1.5rem' },
            gap: { xs: '1.5rem', sm: '1.5rem', md: '1rem' }
          }}
        >
          {otp.map((digit, index) => (
            <TextField
              key={index}
              inputRef={inputRefs.current[index]}
              value={digit}
              onChange={(e) => handleOtpChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              inputProps={{
                maxLength: 1,
                style: {
                  textAlign: 'center',
                  fontSize: '20px',
                },
              }}
              sx={{
                width: { xs: '3rem', sm: '3.25rem', md: '4rem' },
                height: { xs: '3rem', sm: '3.25rem', md: '4rem' },
                '& .MuiOutlinedInput-root': {
                  borderRadius: '0.5rem',
                  height: '100%',
                  '& fieldset': {
                    borderColor: '#ccc',
                  },
                  '&:hover fieldset': {
                    borderColor: theme.palette.primary.main,
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: theme.palette.primary.main,
                  },
                },
                '& .MuiInputBase-input': {
                  color: theme.palette.primary.main,
                  textAlign: 'center',
                  fontSize: '20px',
                  padding: 0,
                  height: '100%',
                },
              }}
            />
          ))}
        </Stack>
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
          width: '95%',
          height: '48px',
          mx: 'auto',
          display: 'block',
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

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity={snackbarSeverity}
          sx={{
            width: '100%',
            fontSize: '16px',
            fontWeight: '500',
            backgroundColor: theme.palette.primary.main,
            borderRadius: 6,
            mb: 6
          }}
          variant="filled"
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

    </>
  );
};

export default OtpVerification;
