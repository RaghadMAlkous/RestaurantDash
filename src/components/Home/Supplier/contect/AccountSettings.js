import React, { useState, useRef, useEffect } from 'react';
import {
  Menu,
  MenuItem,
  Modal,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useMediaQuery,
  Box,
  Typography,
  Button,
  useTheme,
  IconButton,
} from '@mui/material';
import AddCategory from './AddCategory'; // مكون لإضافة/تعديل الفئة (يفترض موجود)
import AddIcon from '@mui/icons-material/Add';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import TuneIcon from '@mui/icons-material/Tune';
import CategoryScrollList from './CategoryScrollList'; // مكون لعرض الفئات بشكل أفقي مع تمرير
//import auth servise
import api from '../../../../services/authService';

const IMAGE_URL = 'http://127.0.0.1:8000/storage/' ;

const categoriesInit0 = await api.getAllCategory();
const categoriesInit = categoriesInit0.data.map(category => (
  {
      id: category.id,
      name: category.name,
      icon: IMAGE_URL + category.icon || "/images/default-product.png",
}));


const AccountSettings = ({ selectedCategory, setSelectedCategory }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [categories, setCategories] = useState(categoriesInit);
  const [selectedCategoryForEdit, setSelectedCategoryForEdit] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const scrollRef = useRef();

  const scroll = (offset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft += offset;
    }
  };

  const handleAddCategory = (newCategory) => {
    setCategories((prev) => [...prev, { ...newCategory, id: Date.now() }]);
    setOpenAddModal(false);
  };

  const handleUpdateCategory = (updatedCategory) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === selectedCategoryForEdit.id ? { ...cat, ...updatedCategory } : cat
      )
    );
    setOpenAddModal(false);
  };

  const handleDeleteCategory = () => {
    setCategories((prev) => prev.filter((cat) => cat.id !== selectedCategoryForEdit.id));
    setConfirmDeleteOpen(false);
    setSelectedCategoryForEdit(null);

    if (selectedCategory === selectedCategoryForEdit?.id) {
      setSelectedCategory(null); // أبطل اختيار الفئة
    }
  };


  useEffect(() => {
    if (!openAddModal) {
      setSelectedCategoryForEdit(null);
    }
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
        maxHeight: { xs: '293px', sm: '30%', md: 160 },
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
          {/* <Button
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
          </Button> */}

          <Button
            variant="outlined"
            sx={{
              textTransform: 'none',
              color: '#667085',
              borderColor: '#e0e0e0',
              backgroundColor: '#fff',
              borderRadius: '8px',
              height: '40px',
              width: { xs: '100%', sm: '120px', md: '99px' },
              fontSize: { xs: '12px', sm: '13px', md: '14px' },
              fontWeight: 600,
              p: 0,
              m: 0,
              whiteSpace: 'nowrap',
              minWidth: 'unset',
            }}
            startIcon={<TuneIcon fontSize={isMobile ? 'small' : 'medium'} />}
          >
            {isMobile ? '' : 'Filters'}
          </Button>

          <IconButton
            onClick={() => scroll(-200)}
            sx={{
              backgroundColor: theme.palette.primary.main,
              color: '#fff',
              width: 40,
              height: 40,
              '&:hover': { backgroundColor: '#e96b00' },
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
              '&:hover': { backgroundColor: '#e96b00' },
            }}
          >
            <ArrowForwardIosIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      {/* قائمة التمرير للفئات */}
      <Box
        sx={{
          width: { xs: '90%', sm: '95%', md: '100%' },
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          mb: 3,
          pl: 1,
          pr: { xs: 1, sm: 4 },
          flexDirection: { xs: 'column', sm: 'row' },
          overflowX: 'hidden',
        }}
      >
        <CategoryScrollList
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}  // مرر الدالة مباشرة
          setSelectedCategoryForEdit={setSelectedCategoryForEdit}
          setContextMenu={setContextMenu}
          scrollRef={scrollRef}
        />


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

      {/* قائمة السياق (الزر الأيمن) */}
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
