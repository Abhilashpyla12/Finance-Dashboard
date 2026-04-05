import {useMemo} from "react";
import {
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {categoryColors} from "../constants/graphData";
import type {Transaction} from "../types/transaction.type";

export default function Charts({transactions}: {transactions: Transaction[]}) {
  const lineData = useMemo(() => {
    const monthlyMap: Record<string, number> = {};

    transactions.forEach((t) => {
      const month = new Date(t.date).toLocaleString("default", {
        month: "short",
      });

      if (!monthlyMap[month]) {
        monthlyMap[month] = 0;
      }

      if (t.type === "Income") {
        monthlyMap[month] += t.amount;
      } else {
        monthlyMap[month] -= t.amount;
      }
    });
    let runningBalance = 0;
    return Object.keys(monthlyMap)
      .sort(
        (a, b) =>
          new Date(`1 ${a} 2024`).getTime() - new Date(`1 ${b} 2024`).getTime(),
      )
      .map((month) => {
        runningBalance += monthlyMap[month];
        return {
          name: month,
          value: runningBalance,
        };
      });
  }, [transactions]);

  const pieData = useMemo(() => {
    const categoryMap: Record<string, number> = {};

    transactions.forEach((t) => {
      if (t.type === "Expense") {
        if (!categoryMap[t.category]) {
          categoryMap[t.category] = 0;
        }
        categoryMap[t.category] += t.amount;
      }
    });

    return Object.keys(categoryMap).map((category) => ({
      name: category,
      value: categoryMap[category],
      fill: categoryColors[category] || "#64748b",
    }));
  }, [transactions]);

  const hasExpenses = useMemo(
    () => transactions.some((t) => t.type === "Expense"),
    [transactions],
  );

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-white p-4 shadow rounded-xl h-64 sm:h-72">
          <h3 className="mb-2 font-semibold">Balance Over Time</h3>
          {transactions.length === 0 ?
            <div className="h-48 flex items-center justify-center">
              <p
                className="text-2xl font-bold font-sans text-red-600
              "
              >
                No transactions yet
              </p>
            </div>
          : <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={lineData}
                margin={{top: 10, right: 20, left: 10, bottom: 20}}
              >
                <Tooltip />
                <Line
                  name="balance"
                  type="monotone"
                  dataKey="value"
                  stroke="#4f46e5"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          }
        </div>

        <div className="bg-white p-4 shadow rounded-xl h-64 sm:h-72">
          <h3 className="mb-2 font-semibold text-sm sm:text-base">
            Spending Breakdown
          </h3>
          {!hasExpenses ?
            <div className="h-full flex items-center justify-center text-center px-2">
              <p
                className="text-2xl font-bold font-sans text-red-600
              "
              >
                No expense data to display
              </p>
            </div>
          : <ResponsiveContainer
              width="100%"
              height="90%"
              className="hover:cursor-pointer"
            >
              <PieChart>
                <Pie
                  className="hover:cursor-pointer "
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  dataKey="value"
                  nameKey="name"
                  stroke="none"
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          }
        </div>
      </div>
    </div>
  );
}
