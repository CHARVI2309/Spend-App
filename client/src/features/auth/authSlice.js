/**
 * Auth Redux slice
 * Manages user authentication state
 */

import { createSlice } from "@reduxjs/toolkit";
import { authApi } from "../../services/authApi";

const TOKEN_KEY = "spend-token";

const initialState = {
  user: null,
  token: localStorage.getItem(TOKEN_KEY) || null,
  isAuthenticated: !!localStorage.getItem(TOKEN_KEY),
  justSignedUp: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.justSignedUp = false;
      localStorage.removeItem(TOKEN_KEY);
    },
    sessionExpired: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem(TOKEN_KEY);
    },
    dismissWelcome: (state) => {
      state.justSignedUp = false;
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    // Handle successful login
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.justSignedUp = false;
      }
    );

    // Handle successful signup
    builder.addMatcher(
      authApi.endpoints.signup.matchFulfilled,
      (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.justSignedUp = true;
      }
    );

    // Populate user from /me
    builder.addMatcher(
      authApi.endpoints.getMe.matchFulfilled,
      (state, action) => {
        state.user = action.payload.user;
        state.isAuthenticated = true;
      }
    );

    // /me failed — token invalid
    builder.addMatcher(
      authApi.endpoints.getMe.matchRejected,
      (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        localStorage.removeItem(TOKEN_KEY);
      }
    );
  },
});

export const { logout, sessionExpired, dismissWelcome, setUser } = authSlice.actions;

// Selectors
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectJustSignedUp = (state) => state.auth.justSignedUp;
export const selectToken = (state) => state.auth.token;

export default authSlice.reducer;
