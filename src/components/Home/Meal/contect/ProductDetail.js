import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Chip,
  LinearProgress,
  useTheme,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import authService from "../../../../services/authService";

const ProductDetail = ({ product, onBack }) => {
  const theme = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category_id: "",
    restaurant_id: "",
    description: [],
    additions: [],
    price: "",
    photoFile: null,
  });

  const [newDescription, setNewDescription] = useState("");
  const [newAddition, setNewAddition] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        category_id: product.category_id || "",
        restaurant_id: product.restaurant_id || "",
        description: product.description || [],
        additions: product.additions || [],
        price: product.price || "",
        photoFile: null,
      });
    }

    const fetchCategories = async () => {
      try {
        const result = await authService.getCategoriesByRestaurant(product?.restaurant_id);
        if (result.success) setCategories(result.data);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    if (product?.restaurant_id) fetchCategories();
  }, [product]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.category_id) newErrors.category_id = "Category is required";
    if (!formData.price || isNaN(formData.price) || formData.price <= 0) {
      newErrors.price = "Valid price is required";
    }
    if (formData.description.length === 0) newErrors.description = "At least one description is required";
    if (formData.additions.length === 0) newErrors.additions = "At least one addition is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, photoFile: "Please select an image file" }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, photoFile: "File size should be less than 5MB" }));
      return;
    }

    setFormData((prev) => ({ ...prev, photoFile: file }));
    setErrors((prev) => ({ ...prev, photoFile: "" }));
  };

  const handleAddDescription = () => {
    if (newDescription.trim() !== "") {
      setFormData((prev) => ({
        ...prev,
        description: [...prev.description, newDescription.trim()],
      }));
      setNewDescription("");
      setErrors((prev) => ({ ...prev, description: "" }));
    }
  };

  const handleRemoveDescription = (idx) => {
    const newDesc = formData.description.filter((_, i) => i !== idx);
    setFormData((prev) => ({ ...prev, description: newDesc }));
    if (newDesc.length === 0) setErrors((prev) => ({ ...prev, description: "At least one description is required" }));
  };

  const handleAddAddition = () => {
    if (newAddition.trim() !== "") {
      setFormData((prev) => ({
        ...prev,
        additions: [...prev.additions, newAddition.trim()],
      }));
      setNewAddition("");
      setErrors((prev) => ({ ...prev, additions: "" }));
    }
  };

  const handleRemoveAddition = (idx) => {
    const newAdds = formData.additions.filter((_, i) => i !== idx);
    setFormData((prev) => ({ ...prev, additions: newAdds }));
    if (newAdds.length === 0) setErrors((prev) => ({ ...prev, additions: "At least one addition is required" }));
  };

  const handleEditDescription = (idx, value) => {
    const newDesc = [...formData.description];
    newDesc[idx] = value;
    setFormData((prev) => ({ ...prev, description: newDesc }));
  };

  const handleEditAddition = (idx, value) => {
    const newAdds = [...formData.additions];
    newAdds[idx] = value;
    setFormData((prev) => ({ ...prev, additions: newAdds }));
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      setIsSaving(true);
      const updateData = {
        name: formData.name.trim(),
        category_id: formData.category_id,
        restaurant_id: formData.restaurant_id,
        description: formData.description,
        additions: formData.additions,
        price: formData.price,
        photo: formData.photoFile ? [formData.photoFile] : [],
      };

      const res = await authService.updateMeal(product.id, updateData);

      // ✅ حدّث state بآخر نسخة من السيرفر
      setFormData({
        name: res.meal.name || "",
        category_id: res.meal.category_id || "",
        restaurant_id: res.meal.restaurant_id || "",
        description: res.meal.description || [],
        additions: res.meal.additions || [],
        price: res.meal.price || "",
        photoFile: null,
      });

      setIsEditing(false);
      alert("Meal updated successfully!");

      // ✅ إغلاق المكون بعد النجاح
      if (onBack) {
        onBack();
      }

    } catch (err) {
      console.error(err);
      alert("Error updating meal: " + (err.message || "Something went wrong"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteMeal = async () => {
    try {
      setIsSaving(true);
      await authService.deleteMeal(product.id, product.restaurant_id, product.category_id);
      onBack();
      // alert("Meal deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error deleting meal: " + (err.message || "Something went wrong"));
    } finally {
      setIsSaving(false);
      setConfirmDeleteOpen(false);
    }
  };

  return (
    <Box sx={{ display: "flex", backgroundColor: "#fff", borderRadius: "8px", p: 3, mx: "auto", gap: 3 }}>
      {/* صندوق الصورة */}
      <Box sx={{ width: "50%", display: "flex", flexDirection: "column", gap: 2 }}>
        <Box sx={{ position: "relative", width: "100%", height: 450 }}>
          <IconButton
            onClick={onBack}
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              zIndex: 102,
              backgroundColor: "#fff",
              color: theme.palette.primary.main,
              "&:hover": { backgroundColor: "#f0f0f0" },
            }}
          >
            <ArrowBackIcon />
          </IconButton>

          <Box
            component="img"
            src={formData.photoFile ? URL.createObjectURL(formData.photoFile) : product.image || product.photo}
            alt={product.name}
            sx={{
              width: "80%",
              height: "80%",
              objectFit: "cover",
              borderRadius: "8px",
              p: 5,
              border: errors.photoFile ? "2px solid red" : "none"
            }}
          />
        </Box>

        {isEditing && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Button
              component="label"
              variant="outlined"
              startIcon={<CloudUploadIcon />}
              sx={{
                textTransform: 'none',
                borderColor: errors.photoFile ? 'red' : theme.palette.primary.main,
                color: errors.photoFile ? 'red' : theme.palette.primary.main
              }}
            >
              Change Image
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleFileChange}
              />
            </Button>
            {errors.photoFile && <FormHelperText error>{errors.photoFile}</FormHelperText>}
            {formData.photoFile && <Typography variant="caption" color="textSecondary">Selected: {formData.photoFile.name}</Typography>}
          </Box>
        )}
      </Box>

      {/* التفاصيل */}
      <Box sx={{ width: "50%", display: "flex", flexDirection: "column", gap: 2 }}>
        {/* الاسم */}
        <Box>
          {isEditing ? (
            <TextField
              fullWidth
              placeholder="Meal Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              error={!!errors.name}
              helperText={errors.name}
              size="small"
            />
          ) : (
            <Typography variant="h5" sx={{mt:1}} fontWeight={700}>{product.name}</Typography>
          )}
        </Box>

        {/* الفئة */}
        <Box>
          {isEditing ? (
            <FormControl fullWidth error={!!errors.category_id} size="small">
              <Select
                name="category_id"
                value={formData.category_id || ""}  
                onChange={handleInputChange}
                displayEmpty
              >
             
                {!formData.category_id && (
                  <MenuItem value="">
                    <em>Select Category</em>
                  </MenuItem>
                )}

                {categories.map((category) => (
                  <MenuItem key={category.id} value={category.id}>
                    {category.name}
                  </MenuItem>
                ))}
              </Select>
              {errors.category_id && (
                <FormHelperText>{errors.category_id}</FormHelperText>
              )}
            </FormControl>
          ) : (
            <Typography variant="body2" sx={{ color: "#777" }}>
              {product.category ||
                categories.find((c) => c.id === (product.category_id || formData.category_id))?.name ||
                `Category #${product.category_id || formData.category_id}`}
            </Typography>
          )}
        </Box>


        {/* السعر */}
        <Box>
          <Typography variant="body2" fontWeight={500} fontSize={18} sx={{ mb: 1 }}>Price</Typography>
          {isEditing ? (
            <TextField
              fullWidth
              placeholder="0.00"
              name="price"
              type="number"
              value={formData.price}
              onChange={handleInputChange}
              error={!!errors.price}
              helperText={errors.price}
              inputProps={{ min: 0, step: 0.01 }}
              size="small"
            />
          ) : (
            <Typography variant="h6" sx={{ color: theme.palette.primary.main, fontWeight: 700 }}>
              ${Number(product.price).toFixed(2)} {product.unit || "/pcs"}
            </Typography>
          )}
        </Box>

        {/* الوصف */}
        <Box>
          <Typography variant="body2" fontWeight={500} fontSize={18} sx={{ mb: 1 }}>
            Description {isEditing && "*"}
          </Typography>
          {isEditing ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {formData.description.map((desc, idx) => (
                <Box key={idx} sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                  <TextField
                    fullWidth
                    value={desc}
                    onChange={(e) => handleEditDescription(idx, e.target.value)}
                    placeholder={`Description ${idx + 1}`}
                    size="small"
                  />
                </Box>
              ))}
              {errors.description && <FormHelperText error>{errors.description}</FormHelperText>}
            </Box>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              {formData.description.map((desc, idx) => <Typography key={idx} variant="body2">• {desc}</Typography>)}
            </Box>
          )}
        </Box>

        {/* الإضافات */}
        <Box>
          <Typography variant="body2" fontWeight={500} fontSize={18} sx={{ mb: 1 }}>
            Additions {isEditing && "*"}
          </Typography>
          {isEditing ? (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {formData.additions.map((add, idx) => (
                <Box key={idx} sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                  <TextField
                    fullWidth
                    value={add}
                    onChange={(e) => handleEditAddition(idx, e.target.value)}
                    placeholder={`Addition ${idx + 1}`}
                    size="small"
                  />
                  <IconButton color="error" onClick={() => handleRemoveAddition(idx)} size="small">
                    <ClearIcon fontSize="small" />
                  </IconButton>
                </Box>
              ))}
              <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                <TextField
                  fullWidth
                  placeholder="Add new addition"
                  value={newAddition}
                  onChange={(e) => setNewAddition(e.target.value)}
                  size="small"
                />
                <IconButton color="primary" onClick={handleAddAddition} disabled={!newAddition.trim()}>
                  <AddIcon />
                </IconButton>
              </Box>
              {errors.additions && <FormHelperText error>{errors.additions}</FormHelperText>}
            </Box>
          ) : (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {formData.additions.map((add, idx) => <Chip key={idx} label={add} size="small" variant="outlined" />)}
            </Box>
          )}
        </Box>

        {/* شريط تقدم */}
        <LinearProgress
          variant="determinate"
          value={100}
          sx={{
            mt: 2,
            height: 4,
            borderRadius: 2,
            backgroundColor: "#f0f0f0",
            "& .MuiLinearProgress-bar": { backgroundColor: theme.palette.primary.main },
          }}
        />

<Box sx={{backgroundColor:'#fff2e0ff' , height:100 , width:500 , borderRadius: '8px',alignItems:'center'  }}>
        {/* أزرار التحكم */}
        <Box sx={{ display: "flex", gap: 2, p:4}}>
          {isEditing ? (
            <>
              <Button
                variant="contained"
                sx={{
                  flex: 1,
                  textTransform: 'none',
                  backgroundColor: theme.palette.primary.main,
                  borderRadius: '8px',
                  height: '45px',
                  color: '#fff'
                }}
                onClick={handleSave}
                disabled={isSaving}
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>

              <Button
                variant="outlined"
                sx={{
                  flex: 1,
                  textTransform: 'none',
                  borderColor: "gray",
                  color: "gray",
                  borderRadius: '8px',
                  height: '45px',
                  backgroundColor:'#fff'

                }}
                onClick={() => {
                  setIsEditing(false);
                  setFormData({
                    name: product.name || "",
                    category_id: product.category_id || "",
                    restaurant_id: product.restaurant_id || "",
                    description: product.description || [],
                    additions: product.additions || [],
                    price: product.price || "",
                    photoFile: null,
                  });
                  setErrors({});
                }}
                disabled={isSaving}
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outlined"
                sx={{
                  flex: 1,
                  textTransform: 'none',
                  borderColor: theme.palette.primary.main,
                  color: theme.palette.primary.main,
                  borderRadius: '8px',
                  height: '45px',
                   backgroundColor:'#fff'
                }}
                onClick={() => setIsEditing(true)}
              >
                Edit Meal
              </Button>

              <Button
                variant="outlined"
                sx={{
                  flex: 1,
                  textTransform: 'none',
                  borderColor: "error.main",
                  color: "error.main",
                  borderRadius: '8px',
                  height: '45px',
                   backgroundColor:'#fff'
                }}
                onClick={() => setConfirmDeleteOpen(true)}
              >
                Delete Meal
              </Button>
            </>
          )}
        </Box>
</Box>
      </Box>

      {/* مودال تأكيد الحذف */}
      <Dialog open={confirmDeleteOpen} onClose={() => setConfirmDeleteOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{product.name}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDeleteOpen(false)}>Cancel</Button>
          <Button
            onClick={handleDeleteMeal}
            color="error"
            variant="contained"
            disabled={isSaving}
          >
            {isSaving ? "Deleting..." : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductDetail;
