import type {Transaction} from "./transaction.type";

export type TransactionListProps = {
  isAdmin: boolean;
  isRecent: boolean;
  paginatedTransactions: Transaction[];
  allTransactions: Transaction[];
  addTransactionOnClick: () => void;
  search: string;
  searchOnChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  filter: "All" | "Income" | "Expense";
  filterOnChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  sort: "Date" | "Amount";
  sortOnChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  handleDeleteTransaction: (id: number) => void;
  prevOnClick: () => void;
  nextOnClick: () => void;
  handleEditTransaction: (t: Transaction) => void;
  currentPage: number;
  totalPages: number;
};
