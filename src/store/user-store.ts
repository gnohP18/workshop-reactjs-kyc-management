import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api/axios";
import type { AuthResponse, Role, User } from "../types";
import { setErrorGlobal } from "./app-store";

export const getMeThunk = createAsyncThunk("userSlice/getMe",
  async (params, { dispatch, rejectWithValue }) =>
    await api.get('/auth/me')
      .then(res => res)
      .catch(err => {
        rejectWithValue(err)
        dispatch(setErrorGlobal(err))
      }))

type State = {
  isLoading: boolean;
  token: string | null;
  role: Role;
  currentUser: User | null;
  currentAuth: AuthResponse | null;
  currentClient: User | null;
  error: string | null;
}

const initialState: State = {
  token: localStorage.getItem("token") ?? null,
  currentUser: JSON.parse(localStorage.getItem("currentUser") || "null") ?? null,
  currentClient: null,
  currentAuth: null,
  role: "user",
  isLoading: false,
  error: null
}

const userSlice = createSlice({
  name: "userSlice",
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setRole: (state, action) => {
      state.role = action.payload;
    },
    login: (state, action) => {
      state.token = action.payload.token;
      state.currentAuth = action.payload.currentAuth;
      localStorage.setItem("token", action.payload.token)
      localStorage.setItem("currentAuth", JSON.stringify(action.payload.currentAuth));
      state.role = action.payload.role;
      localStorage.setItem("role", action.payload.role)
    },
    logout: (state) => {
      state.token = initialState.token;
      state.currentAuth = initialState.currentAuth;
      localStorage.removeItem("token");
      localStorage.removeItem("currentAuth");
    },
    selectClient: (state, action) => {
      state.currentClient = action.payload
    }
  },
  extraReducers(builder) {
    builder
      .addCase(getMeThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getMeThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentUser = action.payload;
        state.currentUser.role = action.payload.username === 'emilys' ? "officer" : "user";
        state.error = null;
      })
      .addCase(getMeThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Something went wrong!!!";
      })
  },
})

export const { login, logout, selectClient, setToken } = userSlice.actions;

export const userReducer = userSlice.reducer;

