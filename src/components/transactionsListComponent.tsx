import DeleteIcon from ".././assets/svgs/deleteIcon.svg";
import EditIcon from ".././assets/svgs/editIcon.svg";
import type {TransactionListProps} from "../types/transactionList.type";

export default function TransactionsList({
  isAdmin,
  paginatedTransactions,
  allTransactions,
  handleEditTransaction,
  isRecent,
  addTransactionOnClick,
  search,
  filter,
  sort,
  searchOnChange,
  filterOnChange,
  sortOnChange,
  handleDeleteTransaction,
  prevOnClick,
  nextOnClick,
  currentPage,
  totalPages,
}: TransactionListProps) {
  const handleExportCSV = () => {
    if (!allTransactions.length) return;

    const headers = ["Date", "Category", "Amount", "Type"];

    const rows = allTransactions.map((t) => [
      new Date(t.date).toLocaleDateString("en-IN"),
      t.category,
      t.amount,
      t.type,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], {type: "text/csv;charset=utf-8;"});

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "transactions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <div className="flex justify-between mb-3">
        <h3>{isRecent ? "Recent Transactions" : "All Transactions"}</h3>
        <div className="flex gap-2">
          {isAdmin && (
            <button
              onClick={addTransactionOnClick}
              className="bg-blue-600 text-white px-3 py-1 rounded hover:cursor-pointer hover:bg-blue-800 transition-all hover:scale-101"
            >
              + Add Transaction
            </button>
          )}
          {!isRecent && (
            <button
              onClick={handleExportCSV}
              className="bg-blue-600 text-white px-3 py-1 rounded hover:cursor-pointer hover:bg-blue-800 transition-all hover:scale-101"
            >
              Export CSV
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-3 mb-3">
        <input
          placeholder="Search"
          value={search}
          onChange={searchOnChange}
          className="border px-2 py-1 rounded w-1/3"
        />
        <select
          value={filter}
          onChange={filterOnChange}
          className="border px-2 py-1 rounded"
        >
          <option value="All">All</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>
        <select
          value={sort}
          onChange={sortOnChange}
          className="border px-2 py-1 rounded"
        >
          <option value="Date">Date</option>
          <option value="Amount">Amount</option>
        </select>
      </div>

      <table className="w-full text-left">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Date</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
            {isAdmin && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {paginatedTransactions.map((t) => (
            <tr key={t.id} className="border-t">
              <td className="p-2">{t.date}</td>
              <td>{t.category}</td>
              <td>₹{t.amount}</td>
              <td
                className={
                  t.type === "Income" ? "text-green-600" : "text-red-500"
                }
              >
                {t.type}
              </td>
              {isAdmin && (
                <td className="flex p-2 gap-2">
                  <img
                    src={EditIcon}
                    onClick={() => handleEditTransaction(t)}
                    alt="Edit Icon"
                    className="w-5 h-5 hover:cursor-pointer hover:scale-95 transition-all"
                  />
                  <img
                    src={DeleteIcon}
                    onClick={() => handleDeleteTransaction(t.id)}
                    alt="Delete Icon"
                    className="w-5 h-5 ml-2 hover:cursor-pointer hover:scale-95 transition-all"
                  />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-center items-center gap-3 mt-4">
        <button
          onClick={prevOnClick}
          disabled={currentPage === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="font-medium">
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={nextOnClick}
          disabled={currentPage === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {paginatedTransactions.length === 0 && (
        <div className="flex font-bold text-red-600 justify-center py-5">
          No transactions to display.
        </div>
      )}
    </div>
  );
}
