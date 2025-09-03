import React from "react";
import { Box, Typography } from "@mui/material";
import ProductCard from "./ProductCard";

const AllProducts = ({ products, showAll, onToggleShowAll, onProductClick, categoryName }) => {
  const visibleProducts = showAll ? products : products.slice(0, 6);

  return (
    <Box
      sx={{
        mb: showAll ? { xs: 10, sm: 10 } : 0,
        mr: showAll ? { xs: 2, sm: 3, md: 0 } : { xs: 2, sm: 2, md: 0 },
        pl: { xs: 2, sm: 3 },
        pr: { xs: 2, sm: 3 },
        pb: { xs: 2, sm: 3 },
        pt: { xs: 2, sm: 1.5 },
        backgroundColor: "#FFFFFF",
        maxWidth: showAll ? { xs: "90%", sm: "100%" } : undefined,
        borderRadius: "10px",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        overflowY: showAll ? "auto" : "hidden",
      }}
    >
      {/* العنوان */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h6" fontWeight={600}>
          {categoryName ? categoryName : "All Products"}
        </Typography>

    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      
      </Box>
        <Typography
          variant="body2"
          color="primary"
          sx={{ cursor: "pointer" }}
          onClick={onToggleShowAll}
        >
          {showAll ? "Show Less" : "See All"}
        </Typography>
      </Box>

      {/* عرض المنتجات أو رسالة لا يوجد منتجات */}
      {visibleProducts.length === 0 ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "150px",
          }}
        >
          <Typography variant="body1" color="text.secondary">
            {categoryName
              ? `There is no product in ${categoryName}`
              : "There is no product"}
          </Typography>
        </Box>
      ) : (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          {visibleProducts.map((product, index) => (
            <Box
              key={index}
              sx={{
                // flex: "1 1 calc(33.333% - 16px)", // 3 منتجات بالصف في الديسكتوب
                // minWidth: "250px", // أصغر حجم للمنتج
              }}
              onClick={() => onProductClick(product)}
            >
              <ProductCard
                name={product.name}
                price={product.price}
                unit={product.unit}
                image={product.image}
              />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default AllProducts;
