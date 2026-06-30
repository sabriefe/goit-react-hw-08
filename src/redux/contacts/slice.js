import { createSlice } from "@reduxjs/toolkit";

import { fetchContacts, addContact, deleteContact } from "./operations";

import { logOut } from "../auth/operations";

const initialState = {
  items: [],

  isLoading: false,

  error: null,
};

const slice = createSlice({
  name: "contacts",

  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchContacts.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.isLoading = false;

        state.items = action.payload;
      })

      .addCase(addContact.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      .addCase(deleteContact.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      })

      .addCase(logOut.fulfilled, (state) => {
        state.items = [];

        state.error = null;

        state.isLoading = false;
      });
  },
});

export default slice.reducer;
