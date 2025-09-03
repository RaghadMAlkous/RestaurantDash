import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box,
} from "@mui/material";

const RestaurantDetailsModal = ({ open, onClose, restaurant }) => {
  if (!restaurant) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{restaurant.name}</DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {restaurant.cuisine_type && (
            <Typography><b>Cuisine Type:</b> {restaurant.cuisine_type.name}</Typography>
          )}
          <Typography><b>Location:</b> {restaurant.location}</Typography>
          <Typography><b>Brand Details:</b> {restaurant.brand_details || 'N/A'}</Typography>
          <Typography><b>Age Group:</b> {restaurant.age_group}</Typography>
          <Typography><b>Menu Status:</b> {restaurant.menu_status ? 'Active' : 'Inactive'}</Typography>
          <Typography><b>Need Help:</b> {restaurant.need_help || 'N/A'}</Typography>
          {restaurant.operational_details && (
            <>
              <Typography><b>Staff Members:</b> {restaurant.operational_details.staff_members}</Typography>
              <Typography><b>Equipment:</b> {restaurant.operational_details.equipment}</Typography>
              <Typography><b>Specialized Equipment:</b> {restaurant.operational_details.specialized_equipment}</Typography>
              <Typography><b>Expansion Cities:</b> {restaurant.operational_details.expansion_plan_cities}</Typography>
            </>
          )}
          {restaurant.budget_expansion && (
            <>
              <Typography><b>Estimated Budget:</b> {restaurant.budget_expansion.estimated_budget}</Typography>
              <Typography><b>Expansion Branches:</b> {restaurant.budget_expansion.expansion_branches}</Typography>
            </>
          )}
          {restaurant.created_by && (
            <Typography><b>Created By:</b> {restaurant.created_by.name}</Typography>
          )}
        </Box>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onClose}
          variant="outlined"
          sx={{ textTransform: "none", minWidth: 120 }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RestaurantDetailsModal;
