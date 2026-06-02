/**
 * RTK Query base API slice
 * All API endpoints extend from this base
 */

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";

const TOKEN_KEY = "spend-token";

/**
 * Base query with JWT auth header injection
 * Handles 401 responses by clearing auth state
 */
const baseQuery = fetchBaseQuery({
  baseUrl: "/api",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    headers.set("Content-Type", "application/json");
    return headers;
  },
});

/**
 * Wrapper that provides consistent error handling
 * Transforms server errors into a standard shape
 */
const baseQueryWithErrorHandling = async (args, api, extraOptions) => {
  const result = await baseQuery(args, api, extraOptions);

  if (result.error) {
    const status = result.error.status;
    const serverMessage = result.error.data?.error;

    // Token expired / invalid — clear auth
    if (status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      // Dispatch auth cleared action
      api.dispatch({ type: "auth/sessionExpired" });
    }

    // Provide friendly fallback message
    if (!serverMessage) {
      result.error = {
        ...result.error,
        data: {
          error:
            status === 0 || status === "FETCH_ERROR"
              ? "Cannot connect to server. Please check your connection."
              : status >= 500
                ? "Something went wrong, please retry in some time or connect with admin."
                : "An error occurred. Please try again.",
        },
      };
    }
  }

  return result;
};

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithErrorHandling,
  tagTypes: ["Expense", "Budget", "User"],
  endpoints: () => ({}),
});
