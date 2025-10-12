import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Expense {
  id: string;
  amount: number;
  description: string;
  category: string;
  receiptUri?: string | null;
  location?: {
    latitude: number;
    longitude: number;
  } | null;
  date: string;
}

interface ExpenseState {
  expenses: Expense[];
}

const initialState: ExpenseState = {
  expenses: [],
};

const expenseSlice = createSlice({
  name: 'expense',
  initialState,
  reducers: {
    addExpense: (state, action: PayloadAction<Expense>) => {
      state.expenses.push(action.payload);
    },
    deleteExpense: (state, action: PayloadAction<string>) => {
      state.expenses = state.expenses.filter((exp) => exp.id !== action.payload);
    },
    clearExpenses: (state) => {
      state.expenses = [];
    },
  },
});

export const { addExpense, deleteExpense, clearExpenses } = expenseSlice.actions;
export default expenseSlice.reducer;