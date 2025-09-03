import React, { useState, useEffect } from "react";
import { Box, Typography, Skeleton, useTheme } from "@mui/material";
import MealCard from "./MealCard";
import authService from "../../../../services/authService";
import SimplePagination from "../../SimplePagination";

const AllMeals = ({ restaurantId, categories = [], onProductClick }) => {
  const theme = useTheme();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  const itemsPerPage = 6;

  useEffect(() => {
    if (!restaurantId) return;

    const fetchMeals = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await authService.getAllMealsByRestaurant(restaurantId, page);

        if (result.success) {
          const mealsWithImages = result.data.map(meal => {
            const category = categories.find(c => c.id === meal.category_id);
            return {
              id: meal.id,
              name: meal.name,
              price: meal.price,
              description: meal.description || [],
              additions: meal.additions || [],
              unit: meal.unit || "/pcs",
              photo: meal.photo || meal.photo_url || "/images/default-product.png",
              category_id: meal.category_id,
              category: category ? category.name : null,
            };
          });

          setProducts(mealsWithImages);
          setPagination(result.pagination);
        } else {
          setProducts([]);
          setPagination(null);
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch meals.");
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [restaurantId, page, categories]);

  return (
    <Box
      sx={{
        mb: 0,
        mr: { xs: 2, sm: 2, md: 0 },
        pl: { xs: 2, sm: 3 },
        pr: { xs: 2, sm: 3 },
        pb: { xs: 2, sm: 3 },
        pt: { xs: 2, sm: 1.5 },
        backgroundColor: "#FFFFFF",
        borderRadius: "10px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        overflowY: "auto",
        position: "relative",
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h6" fontWeight={600}>All Meals</Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
          {Array.from({ length: itemsPerPage }).map((_, index) => (
            <Box key={index} sx={{ width: "calc(33.33% - 16px)" }}>
              <Skeleton variant="rectangular" width="100%" height={180} sx={{ borderRadius: 2 }} />
              <Skeleton variant="text" width="80%" sx={{ mt: 1 }} />
              <Skeleton variant="text" width="40%" />
            </Box>
          ))}
        </Box>
      ) : error ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Typography variant="body1" color="error">{error}</Typography>
        </Box>
      ) : products.length === 0 ? (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "150px" }}>
          <Typography variant="body1" color="text.secondary">There is no meal available</Typography>
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
          {products.map(product => (
            <Box key={product.id} onClick={() => onProductClick(product)} >
              <MealCard
                meal={product}
                onClick={() => onProductClick(product)}
              />
            </Box>
          ))}
        </Box>
      )}

      {/* Pagination Footer */}
      {pagination && !loading && (
        <Box display="flex" justifyContent="space-between" alignItems="center" mt={2} sx={{ borderTop: "1px solid #f0f0f0", pt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Showing {(page - 1) * itemsPerPage + 1} to {Math.min(page * itemsPerPage, products.length)} of {pagination.total} meals
          </Typography>

          <SimplePagination
            currentPage={page}
            pageCount={pagination.last_page}
            onChange={(newPage) => setPage(newPage)}
          />
        </Box>
      )}
    </Box>
  );
};

export default AllMeals;
