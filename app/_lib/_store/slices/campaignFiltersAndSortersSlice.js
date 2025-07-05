"use client";

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOpen: false,
};

export const campaignFiltersAndSortersSlice = createSlice({
  name: "campaignFiltersAndSorters",
  initialState,
  reducers: {
    openFilters: function (state) {
      state.isOpen = true;
    },
    closeFilters: function (state) {
      state.isOpen = false;
    },
    toggleFilters: function (state) {
      state.isOpen = !state.isOpen;
    },
  },
});

// Action creators are generated for each case reducer function
export const { openFilters, closeFilters, toggleFilters } =
  campaignFiltersAndSortersSlice.actions;

export default campaignFiltersAndSortersSlice.reducer;
