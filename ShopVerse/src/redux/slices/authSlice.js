import { createSlice } from "@reduxjs/toolkit";

const savedUser = JSON.parse(
  localStorage.getItem("shopverse-user")
);

const initialState = {
  isAuthenticated: !!savedUser,
  user: savedUser,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    login(state, action) {
      state.isAuthenticated = true;
      state.user = action.payload;

      localStorage.setItem(
        "shopverse-user",
        JSON.stringify(action.payload)
      );
    },

    logout(state) {
      state.isAuthenticated = false;
      state.user = null;

      localStorage.removeItem("shopverse-user");
    },

    register(state, action) {
      state.isAuthenticated = true;
      state.user = action.payload;

      localStorage.setItem(
        "shopverse-user",
        JSON.stringify(action.payload)
      );
    },
  },
});

export const {
  login,
  logout,
  register,
} = authSlice.actions;

export default authSlice.reducer;