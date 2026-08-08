import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
  category: "all",
  sort: "default",
  rating: 0,
};

const filterSlice = createSlice({
  name: "filters",

  initialState,

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setSort: (state, action) => {
      state.sort = action.payload;
    },

    setRating: (state, action) => {
      state.rating = action.payload;
    },

    resetFilters: (state) => {
      state.search = "";
      state.category = "all";
      state.sort = "default";
      state.rating = 0;
    },
  },
});

export const {
  setSearch,
  setCategory,
  setSort,
  setRating,
  resetFilters,
} = filterSlice.actions;

export default filterSlice.reducer;