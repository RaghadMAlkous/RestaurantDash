import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  TableContainer,
  Button,
  Menu,
  MenuItem,
} from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import ReplayIcon from '@mui/icons-material/Replay';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { useTheme } from '@mui/material/styles';
import { useMediaQuery } from '@mui/material';

const SimplePagination = ({ currentPage, pageCount, onChange }) => {
  const theme = useTheme();

  const handlePrev = () => {
    if (currentPage > 1) onChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < pageCount) onChange(currentPage + 1);
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <IconButton
        size="small"
        onClick={handlePrev}
        disabled={currentPage <= 1}
        sx={{
          borderRadius: '8px',
          backgroundColor: '#FFECE0',
          '&:hover': { backgroundColor: '#FFD6B5' },
          color: theme.palette.primary.main,
          '&.Mui-disabled': {
            color: '#ccc',
            backgroundColor: '#FFF5E6',
          },
        }}
      >
        <ArrowBackIosNewIcon fontSize="small" />
      </IconButton>

      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: '8px',
          backgroundColor: theme.palette.primary.main, // لون الخلفية من الثيم الرئيسي
          color: '#fff', // لون الخط أبيض
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 600,
          fontSize: 14,
          userSelect: 'none',
          boxShadow: `0 0 0 1px ${theme.palette.primary.main}`,
        }}
      >
        {currentPage}
      </Box>

      <IconButton
        size="small"
        onClick={handleNext}
        disabled={currentPage >= pageCount}
        sx={{
          borderRadius: '8px',
          backgroundColor: '#FFECE0',
          '&:hover': { backgroundColor: '#FFD6B5' },
          color: theme.palette.primary.main,
          '&.Mui-disabled': {
            color: '#ccc',
            backgroundColor: '#FFF5E6',
          },
        }}
      >
        <ArrowForwardIosIcon fontSize="small" />
      </IconButton>
    </Box>
  );
};

const OrderList = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const initialOrders = [
    { restaurant: 'المطعم الاول المطعم الاول ', time: '5:00 Pm', status: 'Pending' },
    { restaurant: 'Al-Baik', time: '5:00 Pm', status: 'Delivered' },
    { restaurant: 'Al-Baik', time: '5:00 Pm', status: 'Completed' },
    { restaurant: 'Al-Baik', time: '5:00 Pm', status: 'In-Progress' },
    { restaurant: 'Al-Baik', time: '5:00 Pm', status: 'Delivered' },
    { restaurant: 'Al-Baik', time: '5:00 Pm', status: 'Pending' },
    { restaurant: 'Al-Baik', time: '5:00 Pm', status: 'Completed' },
    { restaurant: 'Al-Baik', time: '5:00 Pm', status: 'Delivered' },
    { restaurant: 'Al-Baik', time: '5:00 Pm', status: 'Pending' },
    { restaurant: 'Al-Baik', time: '5:00 Pm', status: 'Delivered' },
    { restaurant: 'Al-Baik', time: '5:00 Pm', status: 'Completed' },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' يعني بدون فلتر

  const itemsPerPage = 5;

  // افتح قائمة الفلتر
  const handleFilterClick = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  // اغلق قائمة الفلتر
  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  // عند اختيار فلتر جديد
  const handleFilterSelect = (filter) => {
    setStatusFilter(filter);
    setCurrentPage(1); // العودة للصفحة الأولى بعد تغيير الفلتر
    handleFilterClose();
  };

  // تصفية البيانات حسب الفلتر
  const filteredOrders =
    statusFilter === 'all'
      ? initialOrders
      : initialOrders.filter(
        (order) => order.status.toLowerCase() === statusFilter.toLowerCase()
      );

  const pageCount = Math.ceil(filteredOrders.length / itemsPerPage);

  const paginatedData = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return { bg: '#FFF3E0', color: '#E65100' };
      case 'Delivered':
        return { bg: '#E8F5E9', color: '#2E7D32' };
      case 'Completed':
        return { bg: '#F3E5F5', color: '#6A1B9A' };
      case 'In-Progress':
        return { bg: '#F1F8E9', color: '#9E9D24' };
      default:
        return { bg: '#E0E0E0', color: '#424242' };
    }
  };

  const rowHeight = 73; // ارتفاع الصف الواحد تقريبي
  const emptyRowsCount = itemsPerPage - paginatedData.length;

  return (
    <Paper
      sx={{
        backgroundColor: '#FFFFFF',
        width: { xs: '100%', md: 400 },
        borderRadius: '10px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          px: 2,
          py: 2,
        }}
      >
        <Typography variant="h6" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
          Order List
        </Typography>
        <Button
          variant="outlined"
          sx={{
            textTransform: 'none',
            color: '#667085',
            borderColor: '#e0e0e0',
            backgroundColor: '#fff',
            borderRadius: '8px',
            height: '40px',
            fontSize: { xs: '12px', sm: '14px' },
            fontWeight: 600,
          }}
          startIcon={<TuneIcon fontSize={isMobile ? 'small' : 'medium'} />}
          onClick={handleFilterClick}
        >
          {isMobile ? '' : 'Filters'}
        </Button>

        {/* قائمة الفلاتر */}
        <Menu
          anchorEl={filterAnchorEl}
          open={Boolean(filterAnchorEl)}
          onClose={handleFilterClose}
          PaperProps={{
            sx: {
              backgroundColor: 'white',
              px: 1,
              position: 'relative',
              width: '140px',
            },
          }}
        >
          {['all', 'Pending', 'Delivered', 'Completed', 'In-Progress'].map((status) => (
            <MenuItem
              key={status}
              selected={statusFilter.toLowerCase() === status.toLowerCase()}
              onClick={() => handleFilterSelect(status)}
              sx={{
                color: statusFilter.toLowerCase() === status.toLowerCase() ? '#FF914D' : '#4F5867',
                backgroundColor:
                  statusFilter.toLowerCase() === status.toLowerCase() ? '#fffcf9d5' : 'transparent',
                '&:hover': {
                  backgroundColor: '#f0f0f0ff',
                  transition: 'background-color 150ms ease-in-out',
                },
              }}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </MenuItem>
          ))}
        </Menu>
      </Box>

      {/* Table */}
      <TableContainer
        sx={{
          maxHeight: 430,
          overflowY: 'auto',
          overflowX: 'hidden',
          '&::-webkit-scrollbar': { height: 4 },
        }}
      >
        <Table size={isMobile ? 'small' : 'medium'}>
          <TableHead sx={{ backgroundColor: '#F9FAFB' }}>
            <TableRow>
              <TableCell sx={{ pl: 2 }}>Restaurant</TableCell>
              <TableCell sx={{ pl: 2 }}>Time</TableCell>
              <TableCell sx={{ pl: 4 }}>Status</TableCell>
              <TableCell sx={{ pl: 2 }}>Action</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, i) => {
                const colors = getStatusColor(row.status);
                return (
                  <TableRow key={i}>
                    <TableCell
                      sx={{
                        pl: 2,
                        whiteSpace: 'normal',
                        wordBreak: 'break-word',
                        lineHeight: 1, // للتحكم في المسافة بين الأسطر
                      }}
                    >
                      {row.restaurant}
                    </TableCell>

                    <TableCell>{row.time}</TableCell>
                    <TableCell>
                      <Chip
                        label={row.status}
                        sx={{
                          backgroundColor: colors.bg,
                          color: colors.color,
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 0.4 }}>
                        <IconButton>
                          <ReplayIcon />
                        </IconButton>
                        <IconButton>
                          <VisibilityIcon />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 5 }}>
                  No orders found.
                </TableCell>
              </TableRow>
            )}

            {/* صفوف تعويضية فارغة لتثبيت ارتفاع الجدول */}
            {emptyRowsCount > 0 &&
              [...Array(emptyRowsCount)].map((_, idx) => (
                <TableRow key={`empty-${idx}`} sx={{ height: rowHeight }}>
                  <TableCell colSpan={4} />
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        p={{ xs: 1, sm: 2 }}
        sx={{
          position: 'sticky',
          bottom: 0,
          backgroundColor: theme.palette.background.paper,
          borderTop: '1px solid #f0f0f0',
          zIndex: 1,
        }}
      >
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            fontSize: { xs: '11px', sm: '14px' },
            whiteSpace: 'nowrap',
          }}
        >
          Showing {(currentPage - 1) * itemsPerPage + 1} -{' '}
          {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of {filteredOrders.length}
        </Typography>

        <SimplePagination currentPage={currentPage} pageCount={pageCount} onChange={setCurrentPage} />
      </Box>
    </Paper>
  );
};

export default OrderList;
