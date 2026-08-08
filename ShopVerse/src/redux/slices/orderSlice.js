import { createSlice } from "@reduxjs/toolkit";

const loadOrders = () => {
  try {
    const orders = localStorage.getItem("orders");
    return orders ? JSON.parse(orders) : [];
  } catch {
    return [];
  }
};

const saveOrders = (orders) => {
  localStorage.setItem("orders", JSON.stringify(orders));
};

const initialState = {
  orders: loadOrders(),
};

const orderSlice = createSlice({
  name: "orders",

  initialState,

  reducers: {
    placeOrder: (state, action) => {
      const order = {
        id: `SV-${Math.floor(
          100000 + Math.random() * 900000
        )}`,
        date: new Date().toLocaleDateString(),
        status: "Processing",
        ...action.payload,
      };

      state.orders.unshift(order);

      saveOrders(state.orders);
    },

    updateOrderStatus: (state, action) => {
      const order = state.orders.find(
        (item) => item.id === action.payload.id
      );

      if (order) {
        order.status = action.payload.status;
      }

      saveOrders(state.orders);
    },

    clearOrders: (state) => {
      state.orders = [];
      saveOrders(state.orders);
    },
  },
});

export const {
  placeOrder,
  updateOrderStatus,
  clearOrders,
} = orderSlice.actions;

export default orderSlice.reducer;