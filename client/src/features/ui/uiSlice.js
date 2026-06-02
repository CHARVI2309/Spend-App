/**
 * UI Redux slice
 * Manages toast notifications, modals, and global UI state
 */

import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    toasts: [],
    budgetModalOpen: false,
    editingExpenseId: null,
  },
  reducers: {
    addToast: (state, action) => {
      const { message, type = "info", duration = 4000 } = action.payload;
      const id = Date.now().toString();
      state.toasts.push({ id, message, type, duration });
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    openBudgetModal: (state) => {
      state.budgetModalOpen = true;
    },
    closeBudgetModal: (state) => {
      state.budgetModalOpen = false;
    },
    setEditingExpense: (state, action) => {
      state.editingExpenseId = action.payload;
    },
    clearEditingExpense: (state) => {
      state.editingExpenseId = null;
    },
  },
});

export const {
  addToast,
  removeToast,
  openBudgetModal,
  closeBudgetModal,
  setEditingExpense,
  clearEditingExpense,
} = uiSlice.actions;

export const selectToasts = (state) => state.ui.toasts;
export const selectBudgetModalOpen = (state) => state.ui.budgetModalOpen;
export const selectEditingExpenseId = (state) => state.ui.editingExpenseId;

export default uiSlice.reducer;
