export type TransactionType = "Income" | "Expense";

export type Transaction = {
  id: number;
  date: string;
  category: string;
  amount: number;
  type: TransactionType;
};
