import { createSlice } from "@reduxjs/toolkit";

const savedCompare = JSON.parse(
  localStorage.getItem("shopverse-compare")
) || [];

const initialState = {
  items: savedCompare,
};

const compareSlice = createSlice({
  name: "compare",

  initialState,

  reducers: {
    toggleCompare(state, action) {
      const product = action.payload;

      const exists = state.items.find(
        (item) => item.id === product.id
      );

      if (exists) {
        state.items = state.items.filter(
          (item) => item.id !== product.id
        );
      } else {
        if (state.items.length < 4) {
          state.items.push(product);
        }
      }

      localStorage.setItem(
        "shopverse-compare",
        JSON.stringify(state.items)
      );
    },

    clearCompare(state) {
      state.items = [];

      localStorage.removeItem(
        "shopverse-compare"
      );
    },
  },
});

export const {
  toggleCompare,
  clearCompare,
} = compareSlice.actions;

export default compareSlice.reducer;