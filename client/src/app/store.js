/**
 * Redux store configuration
 * Uses Redux Toolkit with RTK Query
 */

import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "../services/apiSlice";
import authReducer from "../features/auth/authSlice";
import themeReducer from "../features/theme/themeSlice";
import uiReducer from "../features/ui/uiSlice";

export const store = configureStore({
  reducer: {
    // RTK Query API (auto-manages cache)
    [apiSlice.reducerPath]: apiSlice.reducer,
    // Feature slices
    auth: authReducer,
    theme: themeReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: import.meta.env.DEV,
});

export default store;
