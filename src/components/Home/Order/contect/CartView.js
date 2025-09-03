import React, { useContext, useState, useEffect } from "react";
import { Box, Typography, Button, LinearProgress, IconButton } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { CartContext } from "../../../../contexts/CartContextR";
import { useSnackbar } from "../../../../contexts/SnackbarContext";

const CartView = ({ onClose, onCartCreated, adminId }) => {
  const { cart, clearCart, createNewCart } = useContext(CartContext);
  const [loading, setLoading] = useState(false);
   const { showSnackbar } = useSnackbar();

  useEffect(() => {
    console.log('Admin ID from props in:CartView', adminId);
  }, [adminId]);

  const totalPrice = cart.reduce((sum, item) => sum + (item.totalPrice || 0), 0);

const handleSendCart = async () => {
  if (!cart.length) return;
  setLoading(true);

  try {
    // تحقق من أن adminId موجود ضمن قائمة صالحة (يمكنك تعديلها حسب بياناتك)
    const validAdminIds = [1, 2]; // IDs موجودة في DB
    if (!validAdminIds.includes(adminId)) {
      console.error("Invalid admin ID");
    showSnackbar("Selected admin is not valid.", "error");

      setLoading(false);
      return;
    }

    // تحقق من أن جميع المنتجات موجودة في قاعدة البيانات
    const validProductIds = [1, 2, 3, 4]; // IDs المنتجات الموجودة
    for (let item of cart) {
      if (!validProductIds.includes(item.id)) {
        console.error(`Invalid product ID: ${item.id}`);
        // alert(`Product with ID ${item.id} does not exist.`);
        showSnackbar(`Product with ID ${item.id} does not exist.`, "error");

        setLoading(false);
        return;
      }
    }

    // تجهيز البيانات حسب شكل الـ backend
    const cartData = {
      data: {
        type: "cart",
        attributes: {
          totalPrice: cart.reduce((sum, item) => sum + (item.totalPrice || 0), 0),
        },
        relationships: {
          admin: {
            data: { id: adminId },
          },
          cartItems: cart.map(item => ({
            attributes: { quantity: item.quantity },
            relationships: { product: { data: { id: item.id } } },
          })),
        },
      },
    };

    const newCart = await createNewCart(cartData);

    if (newCart && newCart.success) {
      onCartCreated(newCart.data);
      clearCart();
      onClose();
      showSnackbar("Cart sent successfully!", "success");
    } else {
      console.error("Failed to create cart:", newCart.message);
    }
  } catch (error) {
    // console.error("Error sending cart:", error);
     showSnackbar("Failed to create cart.", "error");
  } finally {
    setLoading(false);
  }
};



  if (loading) return <LinearProgress />;

  return (
    <Box
      sx={{
        width: { xs: "100%", sm: "93.5%" },
        p: { xs: 2, sm: 3 },
        backgroundColor: "white",
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      {/* السهم للعودة */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <IconButton onClick={onClose} size="small" sx={{ mr: 1 }}>
          <ArrowBackIcon fontSize="small" />
        </IconButton>
        <Typography variant="h5" sx={{ fontWeight: 600, fontSize: { xs: "18px", sm: "20px" } }}>
          Current Cart
        </Typography>
      </Box>

      {cart.length === 0 ? (
        <Typography sx={{ mt: 2, textAlign: "center" }}>No items in cart.</Typography>
      ) : (
        <>
          {cart.map(item => (
            <Box
              key={item.id}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                borderRadius: 1,
                border: "1px solid #e0e0e0",
                backgroundColor: "#fafafa",
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              <Box>
                <Typography fontWeight={600}>{item.name}</Typography>
                <Typography variant="body2">Unit: {item.unit}</Typography>
              </Box>
              <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
                <Typography variant="body2">Quantity: {item.quantity}</Typography>
                <Typography variant="body2">Total: ${item.totalPrice}</Typography>
              </Box>
            </Box>
          ))}

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Total Price: ${totalPrice.toFixed(2)}
            </Typography>
          </Box>
        </>
      )}

      {cart.length > 0 && (
        <Box sx={{ display: "flex", gap: 1, mt: 2, flexWrap: { xs: "wrap", sm: "nowrap" }, justifyContent: { xs: "center", sm: "flex-start" } }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSendCart}
            sx={{ color: 'white', borderRadius: '8px', fontWeight: 600, fontSize: '14px', height: '40px', width: { xs: '100%', sm: '200px' }, textTransform: 'none', minWidth: { xs: 'unset', sm: '200px' } }}
          >
            Send Cart to Server
          </Button>
          <Button
            variant="outlined"
            onClick={clearCart}
            sx={{ borderRadius: '8px', fontWeight: 600, fontSize: '14px', height: '40px', width: { xs: '100%', sm: '150px' }, textTransform: 'none', minWidth: { xs: 'unset', sm: '150px' } }}
          >
            Clear Cart
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default CartView;
