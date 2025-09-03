import React, { useState, useEffect, useRef } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Modal,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  useMediaQuery,
  Skeleton,
} from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CategoryScrollList from './CategoryScrollList';
import AddCategory from './AddCategory';
import authService from '../../../../services/authService';

const AccountSettings = ({ selectedCategory, setSelectedCategory, restaurantId }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true); // <-- حالة التحميل
  const [selectedCategoryForEdit, setSelectedCategoryForEdit] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const scrollRef = useRef();

  // تحميل الفئات عند فتح الصفحة
  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true); // بدء التحميل
      const result = await authService.getCategoriesByRestaurant(restaurantId);
      if (result.success) setCategories(result.data);
      else console.error(result.message);
      setLoading(false); // انتهاء التحميل
    };
    if (restaurantId) fetchCategories();
  }, [restaurantId]);

  useEffect(() => {
    if (selectedCategory) localStorage.setItem('selectedCategoryId', selectedCategory);
  }, [selectedCategory]);

  const scroll = (offset) => {
    if (scrollRef.current) scrollRef.current.scrollLeft += offset;
  };

  const handleAddCategory = async (payload) => {
    try {
      const response = await authService.addCategory(payload);
      setCategories((prev) => [...prev, response.category]);
      setOpenAddModal(false);
    } catch (error) {
      console.error('خطأ أثناء الإضافة:', error);
    }
  };

  const handleUpdateCategory = async (payload) => {
    try {
      const response = await authService.updateCategory(selectedCategoryForEdit.id, payload);
      setCategories((prev) =>
        prev.map((cat) => (cat.id === selectedCategoryForEdit.id ? response.category : cat))
      );
      setOpenAddModal(false);
    } catch (error) {
      console.error('خطأ أثناء التعديل:', error);
    }
  };

  const handleDeleteCategory = async () => {
    try {
      await authService.deleteCategory(selectedCategoryForEdit.id);
      setCategories((prev) =>
        prev.filter((cat) => cat.id !== selectedCategoryForEdit.id)
      );
      setConfirmDeleteOpen(false);
      setSelectedCategoryForEdit(null);

      if (selectedCategory === selectedCategoryForEdit?.id) {
        setSelectedCategory(null);
        localStorage.removeItem('selectedCategoryId');
      }
    } catch (error) {
      console.error('خطأ أثناء الحذف:', error);
    }
  };

  useEffect(() => {
    if (!openAddModal) setSelectedCategoryForEdit(null);
  }, [openAddModal]);

  return (
    <Box
      sx={{
        pl: { xs: 2, sm: 3 },
        pr: { xs: 2, sm: 3 },
        pb: { xs: 2, sm: 3 },
        pt: { xs: 2, sm: 1.5 },
        backgroundColor: '#FFFFFF',
        maxWidth: { xs: '90%', md: '100%' },
        borderRadius: 2,
        maxHeight: { xs: '293px', sm: '30%', md: 140 },
      }}
    >
      {/* رأس القسم */}
      <Box
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          mb: 3,
          pl: 1,
          pr: { xs: 1, sm: 0 },
          flexDirection: { xs: 'column', sm: 'row' },
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: '600',
            fontSize: { xs: '20px', sm: '22px', md: '24px' },
            color: '#121212',
          }}
        >
          Categories
        </Typography>

        <Box
          sx={{
            display: 'flex',
            gap: { xs: 1, sm: 2 },
            flexWrap: { xs: 'wrap', sm: 'nowrap' },
            width: { xs: '100%', sm: 'auto' },
            justifyContent: { xs: 'space-between', sm: 'flex-end' },
          }}
        >
          <Button
            variant="contained"
            sx={{
              textTransform: 'none',
              color: '#fff',
              backgroundColor: theme.palette.primary.main,
              boxShadow: 'none',
              borderRadius: '8px',
              height: '40px',
              width: { xs: '100%', sm: '130px', md: '150px' },
              fontSize: { xs: '12px', sm: '14px', md: '16px' },
              fontWeight: 700,
              minWidth: 'unset',
            }}
            onClick={() => {
              setSelectedCategoryForEdit(null);
              setOpenAddModal(true);
            }}
          >
            Add Category
          </Button>

          <IconButton
            onClick={() => scroll(-200)}
            sx={{
              backgroundColor: theme.palette.primary.main,
              color: '#fff',
              width: 40,
              height: 40,
              '&:hover': { backgroundColor: '#ffddbfff' },
            }}
          >
            <ArrowBackIosNewIcon fontSize="small" />
          </IconButton>

          <IconButton
            onClick={() => scroll(200)}
            sx={{
              backgroundColor: theme.palette.primary.main,
              color: '#fff',
              width: 40,
              height: 40,
              '&:hover': { backgroundColor: '#ffddbfff' },
            }}
          >
            <ArrowForwardIosIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      {/* قائمة الفئات */}
     {/* قائمة الفئات */}
<Box
  sx={{
    width: { xs: '90%', sm: '95%', md: '100%' },
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    mb: 3,
    pl: 1,
    mt: 5,
    pr: { xs: 1, sm: 4 },
    flexDirection: 'row',
    overflowX: 'auto',
    gap: 2,
  }}
  ref={scrollRef}
>
  {loading ? (
    // Skeleton Loader
    Array.from({ length: 5 }).map((_, index) => (
      <Skeleton
        key={index}
        variant="rectangular"
        width={120}
        height={60}
        sx={{ borderRadius: 2 }}
      />
    ))
  ) : categories.length === 0 ? (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60px',
      }}
    >
      <Typography variant="body1" color="text.secondary">
        No categories available
      </Typography>
    </Box>
  ) : (
    <CategoryScrollList
      categories={categories}
      selectedCategory={selectedCategory}
      setSelectedCategory={setSelectedCategory}
      setSelectedCategoryForEdit={setSelectedCategoryForEdit}
      setContextMenu={setContextMenu}
      scrollRef={scrollRef}
    />
  )}
</Box>


      {/* مودال الإضافة / التعديل */}
      <Modal
        open={openAddModal}
        onClose={() => setOpenAddModal(false)}
        aria-labelledby="add-category-modal"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 2,
        }}
      >
        <Box
          sx={{
            backgroundColor: '#fff',
            borderRadius: 2,
            boxShadow: 24,
            p: 2,
            maxWidth: '90vw',
            width: 400,
          }}
        >
          <AddCategory
            onAdd={selectedCategoryForEdit ? handleUpdateCategory : handleAddCategory}
            editingCategory={selectedCategoryForEdit}
          />
        </Box>
      </Modal>

      {/* قائمة السياق */}
      <Menu
        open={contextMenu !== null}
        onClose={() => setContextMenu(null)}
        anchorReference="anchorPosition"
        anchorPosition={
          contextMenu !== null
            ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
            : undefined
        }
        sx={{ zIndex: 2000 }}
      >
        <MenuItem
          onClick={() => {
            setOpenAddModal(true);
            setContextMenu(null);
          }}
        >
          Edit Category
        </MenuItem>
        <MenuItem
          onClick={() => {
            setConfirmDeleteOpen(true);
            setContextMenu(null);
          }}
          sx={{ color: 'red' }}
        >
          Delete Category
        </MenuItem>
      </Menu>

      {/* تأكيد الحذف */}
      <Dialog open={confirmDeleteOpen} onClose={() => setConfirmDeleteOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this category?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDeleteOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteCategory} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AccountSettings;
