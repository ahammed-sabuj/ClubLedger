import { useOutletContext } from "react-router-dom";
import { useState, useEffect } from "react";

const Expense = () => {
  const { theme } = useOutletContext();
  const isDark = theme === "dark";

  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  const loadFinance = () => {
    const payments = JSON.parse(localStorage.getItem("payments")) || [];
    const approvedIncome = payments
      .filter(p => p.status === "approved")
      .reduce((sum, p) => sum + Number(p.amount), 0);
    setIncome(approvedIncome);

    const storedExpense = Number(localStorage.getItem("expense")) || 0;
    setExpense(storedExpense);
  };

  useEffect(() => {
    // Initial load
    loadFinance();

    // Listener for Dashboard updates
    const updateHandler = () => loadFinance();
    window.addEventListener("local-storage-update", updateHandler);

    return () => window.removeEventListener("local-storage-update", updateHandler);
  }, []);

  const balance = income - expense;

  return (
    <div
      className={`min-h-screen flex justify-center items-start ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
      }`}
    >
      <div className="w-full max-w-5xl px-4 sm:px-6 md:px-8 py-10 space-y-6">
        <h1 className="text-2xl font-black mb-6">Finance Overview</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ColorCard title="Total Income" value={`৳ ${income}`} gradient="from-green-500 to-emerald-500" />
          <ColorCard title="Total Expense" value={`৳ ${expense}`} gradient="from-orange-500 to-red-500" />
          <ColorCard title="Balance" value={`৳ ${balance}`} gradient="from-cyan-500 to-blue-500" />
        </div>
      </div>
    </div>
  );
};

const ColorCard = ({ title, value, gradient }) => (
  <div
    className={`rounded-xl shadow-md text-white bg-gradient-to-r ${gradient} flex flex-col justify-center items-center p-6`}
    style={{ minWidth: "260px", minHeight: "120px" }}
  >
    <p className="text-sm opacity-80">{title}</p>
    <h2 className="text-2xl font-bold mt-2">{value}</h2>
  </div>
);

export default Expense;
