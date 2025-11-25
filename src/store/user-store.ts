import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AuthResponse, Role, User } from "../types";

export const getMeThunk = createAsyncThunk("userSlice/getMe", async (params, { rejectWithValue }) => {
  const res = await fetch("https://dummyjson.com/auth/me", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `${localStorage.getItem('token')}`
    },
  })
    .then(res => res.json())
    .catch(err => rejectWithValue(err));

  return res as User;
});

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
        console.log(action.payload);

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

