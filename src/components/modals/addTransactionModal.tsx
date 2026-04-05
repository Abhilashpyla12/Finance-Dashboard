import React, {useEffect, useState} from "react";
import type {Transaction} from "../../types/transaction.type";

export default function TransactionModal({
  isOpen,
  onClose,
  onAdd,
  editData,
}: {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (transaction: Transaction) => void;
  editData?: Transaction | null;
}) {
  const [formData, setFormData] = useState<Transaction>({
    id: 0,
    date: "",
    category: "Salary",
    type: "Expense",
    amount: 0,
  });

  if (!isOpen) return null;

  useEffect(() => {
    if (editData) {
      setFormData({
        amount: editData.amount,
        id: editData.id,
        category: editData.category,
        type: editData.type,
        date: editData.date,
      });
    }
  }, [editData]);

  const handleSubmit = (e: React.ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newTransaction = {
      id: editData ? editData.id : Date.now(),
      date: formData?.date ?? "",
      category: formData?.category ?? "",
      type: formData?.type ?? "Expense",
      amount: Number(formData?.amount),
    };

    onAdd(newTransaction);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />

      <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            {editData ? "Edit Transaction" : "Add Transaction"}
          </h2>
          <p className="text-sm text-gray-500">
            Enter your transaction details below.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Date
            </label>
            <input
              type="date"
              required
              className="w-full bg-gray-50 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
              value={formData?.date ?? ""}
              onChange={(e) =>
                setFormData((prev) => {
                  return {
                    ...prev!,
                    date: e.target.value,
                  };
                })
              }
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Category
            </label>
            <select
              className="w-full bg-gray-50 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none appearance-none"
              value={formData?.category}
              onChange={(e) =>
                setFormData((prev) => {
                  return {
                    ...prev!,
                    category: e.target.value,
                  };
                })
              }
            >
              <option value="Select" disabled className=" text-gray-400">
                Select any option below
              </option>
              <option value="Salary">Salary</option>
              <option value="Freelance">Freelance</option>
              <option value="Groceries">Groceries</option>
              <option value="Rent">Rent</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="College">College</option>
              <option value="Office">Office</option>
              <option value="Recharge">Recharge</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Amount (₹)
            </label>
            <input
              type="number"
              placeholder="0.00"
              required
              className="w-full bg-gray-50 border-none rounded-lg p-3 text-lg font-medium focus:ring-2 focus:ring-blue-500 transition-all outline-none"
              value={formData?.amount || ""}
              onChange={(e) =>
                setFormData((prev) => {
                  return {
                    ...prev!,
                    amount: Number(e.target.value),
                  };
                })
              }
            />
          </div>

          <div className="flex bg-gray-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() =>
                setFormData((prev) => {
                  return {
                    ...prev!,
                    type: "Income",
                  };
                })
              }
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all hover:cursor-pointer ${formData?.type === "Income" ? "bg-white text-green-600 shadow-sm" : "text-gray-500"}`}
            >
              Income
            </button>
            <button
              type="button"
              onClick={() =>
                setFormData((prev) => {
                  return {
                    ...prev!,
                    type: "Expense",
                  };
                })
              }
              className={`flex-1 py-2 text-sm font-bold hover:cursor-pointer rounded-lg transition-all ${formData?.type === "Expense" ? "bg-white text-red-600 shadow-sm" : "text-gray-500"}`}
            >
              Expense
            </button>
          </div>

          {/* Footer Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 text-sm font-bold text-gray-600 hover:cursor-pointer bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-3 text-sm font-bold text-white hover:cursor-pointer bg-blue-600 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
