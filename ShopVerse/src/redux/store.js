import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./slices/cartSlice";
import wishlistReducer from "./slices/wishlistSlice";
import authReducer from "./slices/authSlice";
import productReducer from "./slices/productSlice";
import reviewReducer from "./slices/reviewSlice";
import recentReducer from "./slices/recentSlice";
import compareReducer from "./slices/compareSlice";
import couponReducer from "./slices/couponSlice";
import orderReducer from "./slices/orderSlice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
    products: productReducer,
    reviews: reviewReducer,
    recent: recentReducer,
    compare: compareReducer,
    coupon: couponReducer,
    orders: orderReducer,
  },
});

export default store;