import {useCallback, useEffect, useMemo, useState} from "react";
import {Card} from "../components/card";
import Charts from "../components/charts";
import Insights from "../components/insights";
import TransactionModal from "../components/modals/addTransactionModal";
import SideBarItem from "../components/sideBarItem";
import TransactionsList from "../components/transactionsListComponent";
import {sideBarItems} from "../constants/sideBarItem";
import type {CardType} from "../types/card.type";
import type {Transaction} from "../types/transaction.type";

export default function Dashboard() {
  const [role, setRole] = useState("Admin");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<"All" | "Income" | "Expense">("All");
  const [sort, setSort] = useState<"Date" | "Amount">("Date");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);

  const itemsPerPage = useMemo(() => {
    return activeIndex === 0 ? 6 : 10;
  }, [activeIndex]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactionsData") || "[]");
    setTransactions(data);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, sort, debouncedSearch]);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        const matchesSearch =
          t.category.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
          t.type.toLowerCase().includes(debouncedSearch.toLowerCase());

        // 🎯 TYPE FILTER
        const matchesFilter =
          filter === "All" ||
          (filter === "Income" && t.type === "Income") ||
          (filter === "Expense" && t.type === "Expense");

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => {
        if (sort === "Date") {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        }
        if (sort === "Amount") {
          return b.amount - a.amount;
        }
        return 0;
      });
  }, [filter, sort, transactions, debouncedSearch]);

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);

  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredTransactions.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredTransactions, currentPage]);

  const handleAddTransactionOnClick = useCallback(() => {
    if (!isModalOpen) {
      setIsModalOpen(true);
    } else {
      setIsModalOpen(false);
      setEditingTransaction(null);
    }
  }, [isModalOpen]);

  const handleAddTransaction = (newTransaction: Transaction | null) => {
    if (!newTransaction) return;

    let updatedTransactions;

    if (editingTransaction) {
      // ✏️ UPDATE
      updatedTransactions = transactions.map((t) =>
        t.id === newTransaction.id ? newTransaction : t,
      );
    } else {
      // ➕ ADD
      updatedTransactions = [...transactions, newTransaction];
      setEditingTransaction(null);
    }

    setTransactions(updatedTransactions);
    localStorage.setItem(
      "transactionsData",
      JSON.stringify(updatedTransactions),
    );

    setEditingTransaction(null);
    setIsModalOpen(false);
  };

  const handleDeleteTransaction = (id: number) => {
    const updatedTransactions = transactions.filter((t) => t.id !== id);
    setTransactions(updatedTransactions);
    localStorage.setItem(
      "transactionsData",
      JSON.stringify(updatedTransactions),
    );
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const cardData = useMemo(() => {
    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
      if (t.type === "Income") {
        income += t.amount;
      } else {
        expense += t.amount;
      }
    });

    const balance = income - expense;

    const expensePercent = income ? ((expense / income) * 100).toFixed(1) : 0;
    const savingsPercent = income ? ((balance / income) * 100).toFixed(1) : 0;

    return [
      {
        id: 1,
        title: "Total Balance",
        value: `₹${balance.toLocaleString()}`,
        percentage: `${savingsPercent}%`,
        isIncrease: balance >= 0,
      },
      {
        id: 2,
        title: "Total Income",
        value: `₹${income.toLocaleString()}`,
        percentage: "100%",
        isIncrease: true,
      },
      {
        id: 3,
        title: "Total Expenses",
        value: `₹${expense.toLocaleString()}`,
        percentage: `${expensePercent}%`,
        isIncrease: false,
      },
    ];
  }, [transactions]);

  const handleSearchOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const handleFilterOnChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilter(e.target.value as "All" | "Income" | "Expense");
  };

  const handleSortOnChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSort(e.target.value as "Date" | "Amount");
  };

  const prevOnClick = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  const nextOnClick = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  return (
    <div className="flex flex-col md:flex-row bg-gray-100 min-h-screen">
      <div className="w-full md:w-64 bg-blue-400 text-white p-5 m-2 rounded-2xl">
        <div className="flex">
          <h1 className="text-2xl font-bold mb-8">Finance</h1>
        </div>
        <div className="flex md:flex-col gap-2 ">
          {sideBarItems.map((item, index) => (
            <SideBarItem
              key={index}
              Icon={item.Icon}
              text={item.text}
              clicked={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Dashboard</h2>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="border p-2 rounded "
          >
            <option>Viewer</option>
            <option>Admin</option>
          </select>
        </div>

        {activeIndex === 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-5 ">
            {cardData.map((card: CardType) => (
              <Card
                key={card.id}
                title={card.title}
                value={card.value}
                percentage={card.percentage}
                isIncrease={card.isIncrease}
              />
            ))}
          </div>
        )}

        {activeIndex === 0 && (
          <div className="w-full overflow-hidden">
            <Charts transactions={filteredTransactions} />
          </div>
        )}

        {isModalOpen && (
          <TransactionModal
            isOpen={isModalOpen}
            onClose={handleAddTransactionOnClick}
            onAdd={handleAddTransaction}
            editData={editingTransaction}
          />
        )}

        {(activeIndex === 0 || activeIndex === 1) && (
          <TransactionsList
            isAdmin={role === "Admin"}
            isRecent={activeIndex === 0}
            allTransactions={transactions}
            paginatedTransactions={paginatedTransactions}
            addTransactionOnClick={handleAddTransactionOnClick}
            search={search}
            searchOnChange={handleSearchOnChange}
            filter={filter}
            filterOnChange={handleFilterOnChange}
            sort={sort}
            handleEditTransaction={handleEditTransaction}
            sortOnChange={handleSortOnChange}
            handleDeleteTransaction={handleDeleteTransaction}
            prevOnClick={prevOnClick}
            nextOnClick={nextOnClick}
            currentPage={currentPage}
            totalPages={totalPages}
          />
        )}

        {(activeIndex === 0 || activeIndex === 2) && (
          <Insights transactions={transactions} />
        )}
      </div>
    </div>
  );
}
