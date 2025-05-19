import React, { useState, useRef } from 'react';
import { Box, TextField, Typography, Button, Stack ,useTheme} from '@mui/material';

const OtpVerification = () => {
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [0, 1, 2, 3];

  const [otp, setOtp] = useState(Array(7).fill(''));
  const inputRefs = useRef(Array(7).fill().map(() => React.createRef()));

  const handleSend = () => {
    const otpCode = otp.join('');
    console.log('Submitted OTP:', otpCode);
    // عملية التحقق من الكود
  };

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    if (value && index < 6) {
      inputRefs.current[index + 1].current.focus();
    }
  };
  
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].current.focus();
    }
  };
  
  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentSlide > 0) {
      setCurrentSlide(prev => prev - 1);
    }
  };
  const theme = useTheme();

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

      <Typography variant="body1" color="text.secondary">
        Kindly enter the OTP code sent to your registered email/phone for account verification.
      </Typography>

      <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 1 }}>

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
                  height: '100%', // تأكيد تطابق الطول
                  '& fieldset': {
                    borderColor: '#ccc',
                  },
                  '&:hover fieldset': {
                    borderColor:  theme.palette.primary.main,
                  },
                  '&.Mui-focused fieldset': {
                    borderColor:  theme.palette.primary.main,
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
        sx={{
            color:'white',
                    backgroundColor: theme.palette.primary.main,
          borderRadius: '30px',
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '16px',
          width: '95%',
          height: '48px',
          '&:hover': {
            backgroundColor: theme.palette.primary.hover ,
            transition: 'all 0.4s ease'
          }
        }}
      >
        Send
      </Button>


      <Typography
        textAlign="center"
        fontWeight={500}
        sx={{
          fontSize: '16px',
          display: 'block',
          width: '100%',
          mx: 'auto',
          color: '#969BA7'
        }}
      >
        By log in, I agree to the&nbsp;
        <a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Terms of Service</a> and&nbsp;
        <a href="#" style={{ color: '#007bff', textDecoration: 'none' }}>Privacy Policy</a>
      </Typography>
    </>
  );
};

export default OtpVerification;
