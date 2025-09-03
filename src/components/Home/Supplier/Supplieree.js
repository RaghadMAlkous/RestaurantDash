import React, { useState, useEffect } from 'react';
import { Box, useTheme, useMediaQuery } from '@mui/material';
import KitchPlusAppBar from '../AppBar';
import Sidebar from '../SideHome';

// بدل هذه المكونات عند عرض التفاصيل
import AccountSettings from './contect/AccountSettings';
import AllProducts from './contect/AllProducts';
import PopularProductSection from './contect/PopularProductSection';
import TopItems from './contect/TopItems';
import OrderList from './contect/OrderList';
import ProductDetail from './contect/ProductDetail'; // 👈 مكون التفاصيل
//import auth servise
import api from '../../../services/authService';
const IMAGE_URL = 'http://127.0.0.1:8000/storage/' ;


const categoriesInit0 = await api.getAllCategory();
const categoriesInit = categoriesInit0.data.map(category => ({
      id: category.id,
      name: category.name,
      icon: category.image || "/images/default-product.png",
}));


const productList0 = await api.getAllProduct();
const productList = productList0.data.map(product => ({
        id:       product.id,
        name:     product.name,
        category: product.supplier_category_id,
        price:    product.price,
        unit:     "Kg",
        image:    IMAGE_URL + product.image || "/images/default-product.png",
}));

// const productList = [
//   { id: 1, name: 'Cabbage 1', category: 'Vegetable', price: '15.10', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 2, name: 'vegetables 2', category: 'Vegetable', price: '8.34', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 3, name: 'Brocoly 3', category: 'Vegetable', price: '5.60', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 4, name: 'Onion 4', category: 'Vegetable', price: '6.45', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 5, name: 'Bread 5', category: 'Bread', price: '3.50', unit: '/pcs', image: '/images/waitress2.png' },
//   { id: 6, name: 'Meat 6', category: 'Meat', price: '20.00', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 7, name: 'Cabbage', category: 'Vegetable', price: '15.10', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 8, name: 'vegetables', category: 'Vegetable', price: '8.34', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 9, name: 'Brocoly', category: 'Vegetable', price: '5.60', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 10, name: 'Onion', category: 'Vegetable', price: '6.45', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 11, name: 'Bread', category: 'Bread', price: '3.50', unit: '/pcs', image: '/images/waitress2.png' },
//   { id: 12, name: 'Meat', category: 'Meat', price: '20.00', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 13, name: 'Cabbage', category: 'Vegetable', price: '15.10', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 14, name: 'vegetables', category: 'Vegetable', price: '8.34', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 15, name: 'Brocoly', category: 'Vegetable', price: '5.60', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 16, name: 'Onion', category: 'Vegetable', price: '6.45', unit: '/kg', image: '/images/waitress2.png' },
//   { id: 17, name: 'Bread', category: 'Bread', price: '3.50', unit: '/pcs', image: '/images/waitress2.png' },
//   { id: 18, name: 'Meat', category: 'Meat', price: '20.00', unit: '/kg', image: '/images/waitress2.png' },
// ];

const item = [
  { name: 'Cabbage', price: '15.10', unit: '/kg', image: '/images/cabbage.png' },
  { name: 'Kale vegetables', price: '8.34', unit: '/kg', image: '/images/kale.png' },
  { name: 'Brocoly', price: '5.60', unit: '/kg', image: '/images/broccoli.png' },
  { name: 'Celery', price: '4.80', unit: '/kg', image: '/images/celery.png' },
  { name: 'Onion', price: '6.45', unit: '/kg', image: '/images/onion.png' },
  { name: 'Garlic', price: '9.90', unit: '/kg', image: '/images/garlic.png' },
];

const drawerWidth = 230;

const Supplier = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  // حالات العرض
  const [showAllPopular, setShowAllPopular] = useState(false);
  const [showAllTopItems, setShowAllTopItems] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // ✅ المنتج المختار
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    setSidebarOpen(window.innerWidth >= theme.breakpoints.values.md);
  }, [theme.breakpoints.values.md]);

  useEffect(() => {
    const handleResize = () => {
      setSidebarOpen(window.innerWidth >= theme.breakpoints.values.md);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [theme.breakpoints.values.md]);

  const handleDrawerToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleShowAllPopular = () => {
    setShowAllPopular(prev => !prev);
  };

  const toggleShowAllTopItems = () => {
    setShowAllTopItems(prev => !prev);
  };

  // اسم الفئة
  const selectedCategoryName = selectedCategory
    ? categoriesInit.find(cat => cat.id === selectedCategory)?.name
    : null;

  return (
    <Box sx={{ display: 'flex', height: '100vh', backgroundColor: '#F6F6F6', overflow: 'hidden' }}>
      <Sidebar
        open={sidebarOpen}
        onClose={handleDrawerToggle}
        isMobile={isMobile}
        drawerWidth={drawerWidth}
      />

      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          width: '10%',
          marginLeft: { xs: 0, sm: sidebarOpen ? `${drawerWidth}px` : 0, md: 0 },
          transition: theme.transitions.create(['width'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
          }),
        }}
      >
        <KitchPlusAppBar onDrawerToggle={handleDrawerToggle} sidebarOpen={sidebarOpen} isMobile={isMobile} />

        <Box
          sx={{
            flexGrow: 1,
            width: sidebarOpen ? 'calc(100% - 40px)' : '100%',
            pt: { xs: 2, sm: 3 },
            overflowY: 'auto',
            pl: { xs: 1, sm: 2 },
            pr: { xs: 1, sm: 2 },
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {/* ✅ إذا تم اختيار منتج نظهر تفاصيله فقط */}
          {selectedProduct ? (
            <ProductDetail product={selectedProduct} onBack={() => setSelectedProduct(null)} />
          ) : (
            <>
              <AccountSettings
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />

              {selectedCategory ? (
                <Box sx={{ mt: 3 }}>
                  <AllProducts
                    products={productList.filter(
                      (p) => p.category.toLowerCase() === selectedCategoryName?.toLowerCase()
                    )}
                    showAll={true}
                    onToggleShowAll={() => setSelectedCategory(null)}
                    onProductClick={setSelectedProduct}
                    categoryName={selectedCategoryName} // ✅ بدل القيمة الثابتة
                  />

                </Box>
              ) : !showAllPopular && !showAllTopItems ? (
                <Box
                  sx={{
                    mt: 3,
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: 'stretch',
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      flexBasis: { xs: '100%', md: '100%' },
                      display: 'flex',
                      flexDirection: 'column',
                      pb: { xs: 4, md: 4 },
                      pr: { xs: 1, md: 0 },
                      mb: 10,
                    }}
                  >
                    <PopularProductSection
                      products={productList}
                      showAll={showAllPopular}
                      onToggleShowAll={toggleShowAllPopular}
                      onProductClick={setSelectedProduct}
                    />
                    {/* <Box sx={{ mt: 3 }}>
                      <TopItems
                        item={item}
                        showAll={showAllTopItems}
                        onToggleShowAll={toggleShowAllTopItems}
                        onProductClick={setSelectedProduct}
                      />
                    </Box> */}
                  </Box>

                  {/* <Box
                    sx={{
                      flexBasis: { xs: '100%', md: '40%' },
                      display: 'flex',
                      flexDirection: 'column',
                      pb: 10,
                      pr: { xs: 3, md: 0 },
                    }}
                  >
                    <Box sx={{ height: '100%' }}>
                      <OrderList />
                    </Box>
                  </Box> */}
                </Box>
              ) : showAllPopular ? (
                <Box sx={{ mt: 3, width: '100%' }}>
                  <PopularProductSection
                    products={productList}
                    showAll={showAllPopular}
                    onToggleShowAll={toggleShowAllPopular}
                    onProductClick={setSelectedProduct}
                  />
                </Box>
              ) : showAllTopItems ? (
                <Box sx={{ mt: 3, width: '100%' }}>
                  {/* <TopItems
                    item={item}
                    showAll={showAllTopItems}
                    onToggleShowAll={toggleShowAllTopItems}
                    onProductClick={setSelectedProduct}
                  /> */}
                </Box>
              ) : null}
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Supplier;
