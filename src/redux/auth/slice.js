import { createSlice } from "@reduxjs/toolkit";
import { register, logIn, logOut, refreshUser } from "./operations";

const initialState = {
  user: {
    name: null,
    email: null,
  },

  token: null,

  isLoggedIn: false,

  isRefreshing: false,

  error: null,
};

const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // REGISTER

      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload.user;

        state.token = action.payload.token;

        state.isLoggedIn = true;
      })

      // LOGIN

      .addCase(logIn.fulfilled, (state, action) => {
        state.user = action.payload.user;

        state.token = action.payload.token;

        state.isLoggedIn = true;
      })

      // LOGOUT

      .addCase(logOut.fulfilled, (state) => {
        state.user = {
          name: null,
          email: null,
        };

        state.token = null;

        state.isLoggedIn = false;
      })

      // REFRESH START

      .addCase(refreshUser.pending, (state) => {
        state.isRefreshing = true;
      })

      // REFRESH SUCCESS

      .addCase(refreshUser.fulfilled, (state, action) => {
        state.user = action.payload;

        state.isLoggedIn = true;

        state.isRefreshing = false;
      })

      // REFRESH ERROR

      .addCase(refreshUser.rejected, (state) => {
        state.isRefreshing = false;
      });
  },
});

export default authSlice.reducer;
