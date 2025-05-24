import React from 'react';
import './App.css';

import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import LoginForm from './components/Authentication/SignUp_In/LoginForm';
import RegisterForm from './components/Authentication/SignUp_In/RegisterForm';
import ForgetPassword from './components/Authentication/ForgetPassword/ForgetFormMain';


import Dashboard from './components/Home/Dashboard/Dashboard';
import Inventory from './components/Home/Inventory/Inventory';
import Analytics from './components/Home/Analytics&Reporting/Analytics';
import Supplier from './components/Home/Supplier/Supplier';
import Cashier from './components/Home/Cashier/Cashier';
import CreateYourRestaurant from './components/Home/CreateYourRestaurant/CreateRestaurant';

import Training from './components/Home/Training/Training';
import RestaurantProfile from './components/Home/RestaurantProfile/RestaurantProfile';
import HostKitchen from './components/Home/HostKitchen/HostKitchen';
import Settings from './components/Home/Settings/Setting';
function App() {
  return (
    <ThemeProvider theme={theme}>

      <Router>
        <Routes>
          <Route path="/" element={<LoginForm />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/profile" element={<RestaurantProfile />} />
          <Route path="/create-kitchen" element={<CreateYourRestaurant />} />
          <Route path="/host-kitchen" element={<HostKitchen />} />
          <Route path="/cashier" element={<Cashier />} />
          <Route path="/supplier" element={<Supplier />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/forget" element={<ForgetPassword />} />
                    <Route path="/training" element={<Training />} />
          
        </Routes>
      </Router>

    </ThemeProvider>
  );
}

export default App;
