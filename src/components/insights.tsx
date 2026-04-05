import {useMemo} from "react";
import type {Transaction} from "../types/transaction.type";

export default function Insights({
  transactions,
}: {
  transactions: Transaction[];
}) {
  const insights = useMemo(() => {
    let income = 0;
    let expense = 0;

    const categoryMap: Record<string, number> = {};

    transactions.forEach((t) => {
      if (t.type === "Income") {
        income += t.amount;
      } else {
        expense += t.amount;
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      }
    });

    const savings = income - expense;

    const topCategory = Object.entries(categoryMap).sort(
      (a, b) => b[1] - a[1],
    )[0];

    const lastTransaction = transactions[transactions.length - 1];

    const expenseRatio = income ? ((expense / income) * 100).toFixed(1) : "0";

    return [
      {
        title: "Top Spending",
        value: topCategory ? topCategory[0] : "N/A",
        sub: topCategory ? `₹${topCategory[1]}` : "",
      },
      {
        title: "Savings",
        value: `₹${savings}`,
        sub:
          savings >= 0 ? "Positive"
          : savings < 0 ? "Negative"
          : "Overspending",
      },
      {
        title: "Expense Ratio",
        value: `${expenseRatio}%`,
        sub: "of income spent",
      },
      {
        title: "Last Transaction",
        value: lastTransaction ? `₹${lastTransaction.amount}` : "No data",
        sub: lastTransaction ? lastTransaction.category : "",
      },
    ];
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
      {insights.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-md p-4 hover:shadow-xl transition-all duration-300"
        >
          <p className="text-sm text-gray-400 font-medium">{item.title}</p>
          <h2 className="text-2xl font-bold mt-1">{item.value}</h2>
          <p className="text-xs text-gray-500 mt-1">{item.sub}</p>
        </div>
      ))}
    </div>
  );
}
