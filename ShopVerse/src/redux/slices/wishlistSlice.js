import { createSlice } from "@reduxjs/toolkit";

const loadWishlist = () => {
  try {
    const data = localStorage.getItem("shopverse-wishlist");

    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveWishlist = (items) => {
  localStorage.setItem(
    "shopverse-wishlist",
    JSON.stringify(items)
  );
};

const initialState = {
  items: loadWishlist(),
};

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState,

  reducers: {
    addToWishlist(state, action) {
      const product = action.payload;

      const exists = state.items.find(
        (item) => item.id === product.id
      );

      if (!exists) {
        state.items.push(product);
      }

      saveWishlist(state.items);
    },

    removeFromWishlist(state, action) {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );

      saveWishlist(state.items);
    },

    toggleWishlist(state, action) {
      const product = action.payload;

      const exists = state.items.find(
        (item) => item.id === product.id
      );

      if (exists) {
        state.items = state.items.filter(
          (item) => item.id !== product.id
        );
      } else {
        state.items.push(product);
      }

      saveWishlist(state.items);
    },

    clearWishlist(state) {
      state.items = [];

      saveWishlist(state.items);
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  toggleWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;