import { createSlice } from "@reduxjs/toolkit";

const savedReviews = JSON.parse(
  localStorage.getItem("shopverse-reviews")
);

const initialState = {
  reviews: savedReviews || [
    {
      id: 1,
      productId: 1,
      name: "Rahul Sharma",
      rating: 5,
      comment:
        "Excellent product. Highly recommended!",
      date: "02 Jul 2026",
    },
    {
      id: 2,
      productId: 1,
      name: "Priya Patel",
      rating: 4,
      comment:
        "Good quality and fast delivery.",
      date: "28 Jun 2026",
    },
    {
      id: 3,
      productId: 2,
      name: "Amit Verma",
      rating: 5,
      comment:
        "Amazing product for the price.",
      date: "20 Jun 2026",
    },
    {
      id: 4,
      productId: 3,
      name: "Sneha Kapoor",
      rating: 3,
      comment:
        "Average quality but worth buying.",
      date: "16 Jun 2026",
    },
  ],
};

const reviewSlice = createSlice({
  name: "reviews",

  initialState,

  reducers: {
    addReview(state, action) {
      state.reviews.unshift(action.payload);

      localStorage.setItem(
        "shopverse-reviews",
        JSON.stringify(state.reviews)
      );
    },

    deleteReview(state, action) {
      state.reviews = state.reviews.filter(
        (review) => review.id !== action.payload
      );

      localStorage.setItem(
        "shopverse-reviews",
        JSON.stringify(state.reviews)
      );
    },

    clearReviews(state) {
      state.reviews = [];

      localStorage.removeItem("shopverse-reviews");
    },
  },
});

export const {
  addReview,
  deleteReview,
  clearReviews,
} = reviewSlice.actions;

export default reviewSlice.reducer;