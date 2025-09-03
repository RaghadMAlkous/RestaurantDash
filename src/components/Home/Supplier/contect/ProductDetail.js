import React, { useState, useContext, useEffect } from "react";
import { Box, Typography, Button, IconButton, LinearProgress, useTheme } from "@mui/material";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import { CartContext } from "../../../../contexts/CartContextR";
// import { useRestaurant } from '../../../contexts/RestaurantContext';
import api from '../../../../services/authService';

const ProductDetail = ({ product, onBack }) => {
  const theme = useTheme();
  const { addToCart , createNewCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);
  const [totalPrice, setTotalPrice] = useState(Number(product?.price) || 0);

  useEffect(() => {
    if (product) {
      setTotalPrice(Number(product.price) * quantity);
    }
  }, [quantity, product]);

  if (!product) return null;

  const handleIncrease = () => quantity < 9 && setQuantity(q => q + 1);
  const handleDecrease = () => quantity > 1 && setQuantity(q => q - 1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    createNewCart();
    alert(`${product.name} added to cart! Quantity: ${quantity}, Total: $${totalPrice.toFixed(2)}`);
  };

  return (
    <Box sx={{ display: "flex", backgroundColor: "#fff", borderRadius: "8px", p: 3, mx: "auto" }}>
      <Box component="img" src={product.image} alt={product.name} sx={{ width: "50%", objectFit: "contain" }} />

      <Box sx={{ width: "50%", pl: 4, display: "flex", flexDirection: "column" }}>
        <Typography variant="h5" fontWeight={700} mb={0.5}>{product.name}</Typography>
        <Typography variant="body2" sx={{ color: "#777", mb: 1 }}>{product.category}</Typography>
        <Typography variant="h6" sx={{ color: theme.palette.primary.main, fontWeight: 700, mb: 1 }}>
          ${Number(product.price).toFixed(2)} {product.unit}
        </Typography>

        {/* <Typography variant="caption" sx={{ fontWeight: 600 }}>20 Item left</Typography> */}
        <LinearProgress
          variant="determinate"
          value={100}
          sx={{
            mt: 3,
            height: 4,
            borderRadius: 2,
            backgroundColor: "#f0f0f0",
            "& .MuiLinearProgress-bar": { backgroundColor: theme.palette.primary.main },
            mb: 2
          }}
        />

        <Typography variant="subtitle2" fontWeight={600}>Quantity</Typography>
        <Box sx={{ display: "flex", alignItems: "center", border: "1px solid #ddd", borderRadius: "4px", width: "150px", mt: 1, mb: 0.5 }}>
          <IconButton size="small" onClick={handleDecrease}><RemoveIcon /></IconButton>
          <Typography sx={{ width: "40px", textAlign: "center" }}>{quantity}</Typography>
          <IconButton size="small" onClick={handleIncrease}><AddIcon /></IconButton>
        </Box>
        <Typography variant="caption" sx={{ color: "#999", mb: 2 }}>Maximum purchase 9</Typography>

        <Typography variant="h6" sx={{ color: theme.palette.primary.main, fontWeight: 700, mb: 2 }}>
          Total: ${totalPrice.toFixed(2)}
        </Typography>

        <Box sx={{ display: "flex", gap: 1, mt: 10 }}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<ShoppingCartOutlinedIcon />}
            sx={{ borderColor: theme.palette.primary.main, color: theme.palette.primary.main, textTransform: "none" }}
            onClick={handleAddToCart}
          >
            Add To Cart
          </Button>
          <Button
            fullWidth
            variant="outlined"
            onClick={onBack}
            sx={{ borderColor: "#999", color: "#999" }}
          >
            Back
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default ProductDetail;
