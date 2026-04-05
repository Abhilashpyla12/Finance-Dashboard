import {configureStore} from "@reduxjs/toolkit";
import transactionReducer from "./slices/transactionSlice"; // Adjust the path as needed

export const store = configureStore({
  reducer: {
    transactions: transactionReducer,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
