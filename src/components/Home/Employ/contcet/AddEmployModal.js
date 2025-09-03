import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Box,
  Button,
  useTheme,
  IconButton,
  InputAdornment,
  MenuItem,
} from '@mui/material';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';

const AddUserModal = ({
  open,
  onClose,
  onConfirm,
  title = 'Add User',
  buttonText = 'Add User',
}) => {
  const theme = useTheme();

  const [formValues, setFormValues] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    shift_type: '',
    working_hours: '',
    monthly_salary: '',
  });

  const [errors, setErrors] = useState({});

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleTogglePassword = () => setShowPassword((prev) => !prev);
  const handleToggleConfirmPassword = () => setShowConfirmPassword((prev) => !prev);

  const handleChange = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: null })); // مسح الخطأ عند التعديل
  };

  const validate = () => {
    let tempErrors = {};

    if (!formValues.name.trim()) tempErrors.name = 'Name is required';

    if (!formValues.email.trim()) tempErrors.email = 'Email is required';
    else {
      // Regex بسيط للتحقق من صحة الإيميل
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formValues.email))
        tempErrors.email = 'Invalid email format';
    }

    if (!formValues.password) {
      tempErrors.password = 'Password is required';
    } else if (formValues.password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters long';
    }

    if (!formValues.password_confirmation)
      tempErrors.password_confirmation = 'Confirm password is required';

    if (
      formValues.password &&
      formValues.password_confirmation &&
      formValues.password !== formValues.password_confirmation
    )
      tempErrors.password_confirmation = 'Passwords do not match';

    if (!formValues.shift_type) tempErrors.shift_type = 'Shift type is required';

    if (!formValues.working_hours) tempErrors.working_hours = 'Working hours is required';

    if (!formValues.monthly_salary) tempErrors.monthly_salary = 'Monthly salary is required';

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = () => {
  if (validate()) {
    onConfirm(formValues);

    // إعادة تعيين الحقول بعد النجاح
    setFormValues({
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      shift_type: '',
      working_hours: '',
      monthly_salary: '',
    });

    setErrors({}); // تصفير الأخطاء أيضًا
  }
};


  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: 600, fontSize: '20px' }}>{title}</DialogTitle>
      <DialogContent
        dividers
        sx={{
          overflow: 'auto', // يسمح بالتمرير
          '&::-webkit-scrollbar': {
            display: 'none', // يخفي الـ scrollbar على Webkit (Chrome, Edge, Safari)
          },
          scrollbarWidth: 'none', // يخفي scrollbar على Firefox
          msOverflowStyle: 'none', // يخفي scrollbar على IE 10+
        }}
      >
        {/* Name */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Name
          </Typography>
          <TextField
            placeholder="John Doe"
            type="text"
            variant="outlined"
            fullWidth
            value={formValues.name}
            onChange={(e) => handleChange('name', e.target.value)}
            sx={fieldStyle(theme)}
            error={!!errors.name}
            helperText={errors.name}
          />
        </Box>

        {/* Email */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Email
          </Typography>
          <TextField
            placeholder="example@example.com"
            type="email"
            variant="outlined"
            fullWidth
            value={formValues.email}
            onChange={(e) => handleChange('email', e.target.value)}
            sx={fieldStyle(theme)}
            error={!!errors.email}
            helperText={errors.email}
          />
        </Box>

        {/* Password */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Password
          </Typography>
          <TextField
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter password"
            fullWidth
            variant="outlined"
            autoComplete="new-password"
            value={formValues.password}
            onChange={(e) => handleChange('password', e.target.value)}
            sx={fieldStyle(theme)}
            error={!!errors.password}
            helperText={errors.password}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleTogglePassword} edge="end">
                    {showPassword ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlined />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Confirm Password */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Confirm Password
          </Typography>
          <TextField
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm password"
            fullWidth
            variant="outlined"
            autoComplete="new-password"
            value={formValues.password_confirmation}
            onChange={(e) => handleChange('password_confirmation', e.target.value)}
            sx={fieldStyle(theme)}
            error={!!errors.password_confirmation}
            helperText={errors.password_confirmation}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleToggleConfirmPassword} edge="end">
                    {showConfirmPassword ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlined />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Shift Type */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Shift Type
          </Typography>
          <TextField
            select
            fullWidth
            variant="outlined"
            value={formValues.shift_type}
            onChange={(e) => handleChange('shift_type', e.target.value)}
            sx={fieldStyle(theme)}
            error={!!errors.shift_type}
            helperText={errors.shift_type}
            placeholder="Select shift type"
          >
            <MenuItem value="morning">Morning</MenuItem>
            <MenuItem value="evening">Evening</MenuItem>
          </TextField>
        </Box>

        {/* Working Hours */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Working Hours
          </Typography>
          <TextField
            placeholder="12"
            type="number"
            variant="outlined"
            fullWidth
            value={formValues.working_hours}
            onChange={(e) => handleChange('working_hours', e.target.value)}
            sx={fieldStyle(theme)}
            error={!!errors.working_hours}
            helperText={errors.working_hours}
          />
        </Box>

        {/* Monthly Salary */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
          <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
            Monthly Salary
          </Typography>
          <TextField
            placeholder="500"
            type="number"
            variant="outlined"
            fullWidth
            value={formValues.monthly_salary}
            onChange={(e) => handleChange('monthly_salary', e.target.value)}
            sx={fieldStyle(theme)}
            error={!!errors.monthly_salary}
            helperText={errors.monthly_salary}
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ pr: 3, pb: 2 }}>
        <Button
          onClick={onClose}
          sx={{
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '14px',
            height: '40px',
            width: '135px',
            textTransform: 'none',
          }}
          variant="outlined"
          size="small"
        >
          Cancel
        </Button>

        <Button
          onClick={handleSubmit}
          sx={{
            color: 'white',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '14px',
            height: '40px',
            width: '135px',
            textTransform: 'none',
          }}
          variant="contained"
          size="small"
        >
          {buttonText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const fieldStyle = (theme) => ({
  '& input': { fontWeight: 500, fontSize: '15px' },
  '& label': { fontWeight: 600, fontSize: '15px', color: 'black' },
  '& .MuiOutlinedInput-root': {
    borderRadius: '8px',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.grey[400],
  },
  '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.primary.main,
  },
  '& input::-ms-reveal, & input::-ms-clear': {
    display: 'none',
  },
});

export default AddUserModal;
