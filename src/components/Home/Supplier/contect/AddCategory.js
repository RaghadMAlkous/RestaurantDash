import React, { useState, useEffect } from 'react';
import { Box, Button, TextField, Typography, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddAPhotoOutlinedIcon from '@mui/icons-material/AddAPhotoOutlined';

const AddCategory = ({ onAdd, editingCategory }) => {
  const [productName, setProductName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [productImage, setProductImage] = useState(null);

  useEffect(() => {
    if (editingCategory) {
      setProductName(editingCategory.name || '');
      setDescription(editingCategory.description || '');
      setPrice(editingCategory.price || '');
      setDiscount(editingCategory.discount || '');
      setProductImage(editingCategory.icon || null);
    }
  }, [editingCategory]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setProductImage(null);
  };

  const handleSubmit = () => {
    const newCategory = {
      name: productName,
      description,
      price,
      discount,
      icon: productImage,
    };

    if (onAdd) {
      onAdd(newCategory);
    }

    // إعادة تعيين الحقول فقط عند الإضافة الجديدة
    if (!editingCategory) {
      setProductName('');
      setDescription('');
      setPrice('');
      setDiscount('');
      setProductImage(null);
    }
  };

  return (
    <Box p={2} maxWidth={400} mx="auto">
      {/* ✅ صورة التصنيف */}
      {productImage ? (
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: 150,
            borderRadius: 2,
            overflow: 'hidden',
            mb: 2,
          }}
        >
          <img
            src={productImage}
            alt="Preview"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <IconButton
            onClick={handleRemoveImage}
            sx={{
              position: 'absolute',
              top: 4,
              right: 4,
              backgroundColor: 'rgba(0,0,0,0.5)',
              color: 'white',
              '&:hover': {
                backgroundColor: 'rgba(0,0,0,0.7)',
              },
            }}
            size="small"
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>
      ) : (
        <Box
          component="label"
          htmlFor="upload-image"
          sx={{
            border: '2px dashed #ccc',
            borderRadius: '10px',
            height: '150px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer',
            color: '#969BA7',
            backgroundColor: '#FAFAFA',
            fontWeight: 500,
            fontSize: '18px',
            textAlign: 'center',
            mb: 2,
            transition: 'border-color 0.3s',
            '&:hover': {
              borderColor: '#FF914D',
              backgroundColor: '#fffaf5',
            }
          }}
        >
          Upload Menu Picture
          <AddAPhotoOutlinedIcon sx={{ fontSize: 32, color: '#9e9e9e', mt: 1 }} />
          <input
            id="upload-image"
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageUpload}
          />
        </Box>
      )}

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.1, mt: 4 }}>
        <Typography variant="body2" color="black" sx={{ fontWeight: '500', fontSize: '16px' }}>
          Categories name
        </Typography>
        <TextField
          fullWidth
          placeholder="Enter category name"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          margin="normal"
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
              borderColor: '#FF914D',
              boxShadow: '0 0 0 2px rgba(255,145,77,0.15)'
            }
          }}
        />
      </Box>

      <Button
        variant="contained"
        fullWidth
        sx={{
          mt: 2,
          backgroundColor: '#FF914D',
          '&:hover': { backgroundColor: '#e57f3c' },
          borderRadius: 2,
          color: '#fff',
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '16px'
        }}
        onClick={handleSubmit}
      >
        {editingCategory ? 'Update Category' : 'Add Category'}
      </Button>
    </Box>
  );
};

export default AddCategory;
