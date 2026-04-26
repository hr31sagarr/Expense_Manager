import { useState } from "react";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = () => {
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((item) => item.id !== id));
  };

  const total = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">
          Expense Manager
        </h1>

        {/* Input Fields */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Title"
            className="border p-2 rounded w-1/2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Amount"
            className="border p-2 rounded w-1/2"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        {/* Add Button */}
        <button
          onClick={addExpense}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Add Expense
        </button>

        {/* Total */}
        <h2 className="text-lg font-semibold mt-4 text-center">
          Total: ₹{total}
        </h2>

        {/* Expense List */}
        <ul className="mt-4 space-y-2">
          {expenses.map((item) => (
            <li
              key={item.id}
              className="flex justify-between items-center bg-gray-50 p-2 rounded"
            >
              <span>
                {item.title} - ₹{item.amount}
              </span>
              <button
                onClick={() => deleteExpense(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;