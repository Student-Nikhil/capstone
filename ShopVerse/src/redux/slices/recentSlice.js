import { createSlice } from "@reduxjs/toolkit";

const savedRecent = JSON.parse(
  localStorage.getItem("shopverse-recent")
) || [];

const initialState = {
  items: savedRecent,
};

const recentSlice = createSlice({
  name: "recent",

  initialState,

  reducers: {
    addRecent(state, action) {
      const product = action.payload;

      // Remove if already exists
      state.items = state.items.filter(
        (item) => item.id !== product.id
      );

      // Add to beginning
      state.items.unshift(product);

      // Keep only last 6 products
      state.items = state.items.slice(0, 6);

      localStorage.setItem(
        "shopverse-recent",
        JSON.stringify(state.items)
      );
    },

    clearRecent(state) {
      state.items = [];

      localStorage.removeItem(
        "shopverse-recent"
      );
    },
  },
});

export const {
  addRecent,
  clearRecent,
} = recentSlice.actions;

export default recentSlice.reducer;