import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { useRestaurant } from "./RestaurantContext";

export const CartContext = createContext();

const API_BASE_URL = "http://127.0.0.1:8000/api";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { restaurantId } = useRestaurant(); 

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) setCart(JSON.parse(storedCart));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.id === product.id);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        updated[existingIdx].totalPrice = updated[existingIdx].quantity * product.price;
        return updated;
      } else {
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            unit: product.unit,
            price: product.price,
            quantity: quantity,
            totalPrice: product.price * quantity
          }
        ];
      }
    });
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("cart");
  };

  const createNewCart = async () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    if (!restaurantId) {
      alert("Restaurant ID not found!");
      return;
    }

    console.log("restaurantId:", restaurantId);

    const payload = {
      data: {
        type: "cart",
        attributes: {
          totalPrice: cart.reduce((sum, item) => sum + item.totalPrice, 0)
        },
        relationships: {
          restaurant: {
            data: { id: restaurantId }   // ✅ استخدم المتغير مش رقم ثابت
          },
          cartItems: cart.map(item => ({
            attributes: { quantity: item.quantity },
            relationships: { product: { data: { id: item.id } } }
          }))
        }
      }
    };


    // try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No token found");

      const response = await axios.post(`${API_BASE_URL}/Cart_Supplier/carts`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "Content-Type": "application/json"
        }
      });

      if (response.data?.data) {
        alert("Cart sent to server successfully!");
        console.log(response.data?.data);
        clearCart();
      } else {
        alert("Failed to create cart on server");
      }
    // } catch (error) {
    //   console.error("Error creating cart:", error);
    //   alert(error.response?.data?.message || error.message || "Network error");
    // }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, clearCart, createNewCart }}>
      {children}
    </CartContext.Provider>
  );
};