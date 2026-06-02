/**
 * RTK Query endpoints for authentication
 */

import { apiSlice } from "./apiSlice";

const TOKEN_KEY = "spend-token";

export const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // ── POST /api/auth/signup ──────────────────────────────────────────────
    signup: builder.mutation({
      query: (body) => ({
        url: "/auth/signup",
        method: "POST",
        body,
      }),
      onQueryStarted: async (_arg, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          if (data.token) localStorage.setItem(TOKEN_KEY, data.token);
        } catch {
          // Errors handled by caller
        }
      },
    }),

    // ── POST /api/auth/login ───────────────────────────────────────────────
    login: builder.mutation({
      query: (body) => ({
        url: "/auth/login",
        method: "POST",
        body,
      }),
      onQueryStarted: async (_arg, { queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          if (data.token) localStorage.setItem(TOKEN_KEY, data.token);
        } catch {
          // Errors handled by caller
        }
      },
    }),

    // ── GET /api/auth/me ───────────────────────────────────────────────────
    getMe: builder.query({
      query: () => "/auth/me",
      providesTags: ["User"],
    }),
  }),
  overrideExisting: false,
});

export const { useSignupMutation, useLoginMutation, useGetMeQuery } = authApi;
