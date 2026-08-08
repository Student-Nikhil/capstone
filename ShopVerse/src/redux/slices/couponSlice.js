import { createSlice } from "@reduxjs/toolkit";

const coupons = {
  SHOP10: {
    code: "SHOP10",
    type: "percentage",
    value: 10,
  },

  SHOP20: {
    code: "SHOP20",
    type: "percentage",
    value: 20,
  },

  WELCOME100: {
    code: "WELCOME100",
    type: "flat",
    value: 100,
  },

  FREESHIP: {
    code: "FREESHIP",
    type: "shipping",
    value: 0,
  },
};

const initialState = {
  appliedCoupon: null,
  discount: 0,
  freeShipping: false,
  error: "",
};

const couponSlice = createSlice({
  name: "coupon",

  initialState,

  reducers: {
    applyCoupon: (state, action) => {
      const code = action.payload.trim().toUpperCase();

      const coupon = coupons[code];

      if (!coupon) {
        state.appliedCoupon = null;
        state.discount = 0;
        state.freeShipping = false;
        state.error = "Invalid coupon code";
        return;
      }

      state.appliedCoupon = coupon;
      state.error = "";

      switch (coupon.type) {
        case "percentage":
          state.discount = coupon.value;
          state.freeShipping = false;
          break;

        case "flat":
          state.discount = coupon.value;
          state.freeShipping = false;
          break;

        case "shipping":
          state.discount = 0;
          state.freeShipping = true;
          break;

        default:
          break;
      }
    },

    removeCoupon: (state) => {
      state.appliedCoupon = null;
      state.discount = 0;
      state.freeShipping = false;
      state.error = "";
    },
  },
});

export const {
  applyCoupon,
  removeCoupon,
} = couponSlice.actions;

export default couponSlice.reducer;