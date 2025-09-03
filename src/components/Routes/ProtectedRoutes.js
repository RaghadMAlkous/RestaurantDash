
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from './PrivateRoute';

import Dashboard from '../Home/Dashboard/Dashboard';
import Inventory from '../Home/Inventory/Inventory';
import Analytics from '../Home/Analytics&Reporting/Analytics';
import Supplier from '../Home/Supplier/Supplier';
import Cashier from '../Home/Cashier/Cashier';
import Cart from '../Home/Cart/Cart';
import Order from '../Home/Order/Order';
// import Training from '../Home/Training/Training';
import RestaurantProfile from '../Home/RestaurantProfile/all';
import Employ from '../Home/Employ/Employ';
import Settings from '../Home/Settings/Setting';
import RestaurantSelection from '../Home/ResList/RestaurantProfile';
import Meal from '../Home/Meal/Meal';
import CreateYourRestaurant from '../Home/CreateYourRestaurant/CreateRestaurant';
import CreateNewRestaurant from '../Home/CreateNewRestaurant/CreateRestaurant';
import { CartProvider } from "../../contexts/CartContextR";

const ProtectedRoutes = () => {
  return (
    <CartProvider>
      <Routes>
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/restaurant" element={<PrivateRoute><RestaurantSelection /></PrivateRoute>} />
        <Route path="/inventory" element={<PrivateRoute><Inventory /></PrivateRoute>} />
        <Route path="/settings" element={<PrivateRoute><Settings /></PrivateRoute>} />
        <Route path="/profile" element={<PrivateRoute><RestaurantProfile /></PrivateRoute>} />
        <Route path="/create-kitchen" element={<PrivateRoute><CreateYourRestaurant /></PrivateRoute>} />
        <Route path="/create-restaurant" element={<PrivateRoute><CreateNewRestaurant /></PrivateRoute>} />
        <Route path="/employ" element={<PrivateRoute><Employ /></PrivateRoute>} />
        <Route path="/cashier" element={<PrivateRoute><Cashier /></PrivateRoute>} />
        <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
        <Route path="/order" element={<PrivateRoute><Order /></PrivateRoute>} />
        <Route path="/supplier" element={<PrivateRoute><Supplier /></PrivateRoute>} />
        <Route path="/analytics" element={<PrivateRoute><Analytics /></PrivateRoute>} />
        <Route path="/categori-meal" element={<PrivateRoute><Meal /></PrivateRoute>} />
      </Routes>
    </CartProvider>
  );
};

export default ProtectedRoutes;
