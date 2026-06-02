/**
 * RTK Query endpoints for budget management
 */

import { apiSlice } from "./apiSlice";

export const budgetApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // ── GET /api/budget ────────────────────────────────────────────────────
    getBudget: builder.query({
      query: () => "/budget",
      providesTags: ["Budget"],
    }),

    // ── PUT /api/budget ────────────────────────────────────────────────────
    setBudget: builder.mutation({
      query: (body) => ({
        url: "/budget",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Budget"],
    }),

    // ── DELETE /api/budget ─────────────────────────────────────────────────
    clearBudget: builder.mutation({
      query: () => ({
        url: "/budget",
        method: "DELETE",
      }),
      invalidatesTags: ["Budget"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetBudgetQuery, useSetBudgetMutation, useClearBudgetMutation } = budgetApi;
