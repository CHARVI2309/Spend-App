/**
 * RTK Query endpoints for expenses
 * Provides automatic caching, invalidation, and optimistic updates
 */

import { apiSlice } from "./apiSlice";

export const expensesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // ── GET /api/expenses ──────────────────────────────────────────────────
    getExpenses: builder.query({
      query: (filters = {}) => {
        const params = new URLSearchParams();
        if (filters.category && filters.category !== "All") params.set("category", filters.category);
        if (filters.search) params.set("search", filters.search);
        if (filters.from) params.set("from", filters.from);
        if (filters.to) params.set("to", filters.to);
        const qs = params.toString();
        return `/expenses${qs ? `?${qs}` : ""}`;
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Expense", id })),
              { type: "Expense", id: "LIST" },
            ]
          : [{ type: "Expense", id: "LIST" }],
    }),

    // ── POST /api/expenses ─────────────────────────────────────────────────
    addExpense: builder.mutation({
      query: (body) => ({
        url: "/expenses",
        method: "POST",
        body,
      }),
      // Optimistic update: add expense to cache immediately
      onQueryStarted: async (body, { dispatch, queryFulfilled }) => {
        const tempId = `temp-${Date.now()}`;
        const patchResult = dispatch(
          expensesApi.util.updateQueryData("getExpenses", {}, (draft) => {
            draft.unshift({ id: tempId, ...body, created_at: new Date().toISOString() });
          })
        );

        try {
          const { data: newExpense } = await queryFulfilled;
          // Replace temp entry with real server data
          dispatch(
            expensesApi.util.updateQueryData("getExpenses", {}, (draft) => {
              const idx = draft.findIndex((e) => e.id === tempId);
              if (idx !== -1) draft[idx] = newExpense;
            })
          );
        } catch {
          // Revert on failure
          patchResult.undo();
        }
      },
      invalidatesTags: [{ type: "Expense", id: "LIST" }],
    }),

    // ── PUT /api/expenses/:id ──────────────────────────────────────────────
    updateExpense: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/expenses/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: "Expense", id }],
    }),

    // ── DELETE /api/expenses/:id ───────────────────────────────────────────
    deleteExpense: builder.mutation({
      query: (id) => ({
        url: `/expenses/${id}`,
        method: "DELETE",
      }),
      // Optimistic delete: remove from cache immediately
      onQueryStarted: async (id, { dispatch, queryFulfilled }) => {
        const patchResult = dispatch(
          expensesApi.util.updateQueryData("getExpenses", {}, (draft) => {
            const idx = draft.findIndex((e) => e.id === id);
            if (idx !== -1) draft.splice(idx, 1);
          })
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      invalidatesTags: (_result, _error, id) => [{ type: "Expense", id }],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetExpensesQuery,
  useAddExpenseMutation,
  useUpdateExpenseMutation,
  useDeleteExpenseMutation,
} = expensesApi;
