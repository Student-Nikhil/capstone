import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import {
  getAllProducts,
  getCategories,
} from "../../api/productApi";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, thunkAPI) => {
    try {
      return await getAllProducts();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Failed to fetch products."
      );
    }
  }
);

export const fetchCategories = createAsyncThunk(
  "products/fetchCategories",
  async (_, thunkAPI) => {
    try {
      return await getCategories();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Failed to fetch categories."
      );
    }
  }
);

const initialState = {
  items: [],
  categories: [],

  loading: false,
  error: null,

  search: "",
  category: "all",
  sort: "default",
  rating: 0,
};

const productSlice = createSlice({
  name: "products",

  initialState,

  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },

    setCategory(state, action) {
      state.category = action.payload;
    },

    setSort(state, action) {
      state.sort = action.payload;
    },

    setRating(state, action) {
      state.rating = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export const {
  setSearch,
  setCategory,
  setSort,
  setRating,
} = productSlice.actions;

export default productSlice.reducer;