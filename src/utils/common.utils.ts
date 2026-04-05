import type {Transaction} from "../types/transaction.type";

export const findLastIndex = (transactions: Transaction[]) => {
  if (transactions.length === 0) return 0;
  return transactions[transactions.length - 1].id + 1;
};
