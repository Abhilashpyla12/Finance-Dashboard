import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {Transaction} from "../../types/transaction.type";

interface TransactionState {
  transactions: Transaction | null;
}

const initialState: TransactionState = {
  transactions: null,
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    // Add a new transaction
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.transactions = action.payload;
    },

    clearTransaction: (state) => {
      state.transactions = null;
    },
  },
});

export const {addTransaction} = transactionSlice.actions;

export default transactionSlice.reducer;
