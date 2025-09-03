import React, { createContext, useContext, useState, useEffect } from 'react';

// إنشاء السياق
const RestaurantContext = createContext();

export const useRestaurant = () => useContext(RestaurantContext);

export const RestaurantProvider = ({ children }) => {
  const [restaurantId, setRestaurantId] = useState(() => {
    // قراءة القيمة من localStorage عند أول تحميل
    const storedId = localStorage.getItem('restaurantId');
    return storedId ? Number(storedId) : null;
  });

  // تحديث localStorage عند تغيير restaurantId
  const saveRestaurantId = (id) => {
    setRestaurantId(id);
    localStorage.setItem('restaurantId', id);
  };

  return (
    <RestaurantContext.Provider value={{ restaurantId, setRestaurantId: saveRestaurantId }}>
      {children}
    </RestaurantContext.Provider>
  );
};
