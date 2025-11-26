import { createSlice } from "@reduxjs/toolkit";
import type { ErrorObject } from "../shared/entities/error";

type AppStoreState = {
  isLoading: boolean;
  error: ErrorObject | null
}

const initialState: AppStoreState = {
  isLoading: false,
  error: null
}

const appSlice = createSlice({
  name: "appSlice",
  initialState,
  reducers: {
    setErrorGlobal: (state, action) => {
      state.error = action.payload;
    },
  }
})

export const { setErrorGlobal } = appSlice.actions;
export const appReducer = appSlice.reducer;