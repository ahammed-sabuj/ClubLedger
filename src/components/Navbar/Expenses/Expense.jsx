import { useOutletContext } from "react-router-dom";
import { useState, useEffect } from "react";

const Expense = () => {
  const { theme } = useOutletContext();
  const [navbarHeight, setNavbarHeight] = useState(0);

  // LocalStorage থেকে data load
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);

  useEffect(() => {
    setIncome(Number(localStorage.getItem("income")) || 0);
    setExpense(Number(localStorage.getItem("expense")) || 0);

    // navbar height detect
    const navbar = document.querySelector(".navbar");
    if (navbar) {
      setNavbarHeight(navbar.offsetHeight);
    }
  }, []);

  const balance = income - expense;

  return (
    <div
      className={`min-h-screen flex justify-center items-start ${
        theme === "light"
          ? "bg-gray-100 text-gray-800"
          : "bg-gray-900 text-white"
      }`}
    >
      {/* navbar height + extra gap */}
      <div
        className="w-full max-w-5xl px-4 sm:px-6 md:px-8"
        style={{ paddingTop: navbarHeight + 3 }}
      >
        {/* Cards Wrapper */}
        <div className="flex flex-col items-center gap-6">
          <ColorCard
            title="Total Income"
            value={`৳ ${income}`}
            gradient="from-green-500 to-emerald-500"
          />

          <ColorCard
            title="Total Expense"
            value={`৳ ${expense}`}
            gradient="from-orange-500 to-red-500"
          />

          <ColorCard
            title="Balance"
            value={`৳ ${balance}`}
            gradient="from-cyan-500 to-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

export default Expense;

/* ===== COMPONENT ===== */
const ColorCard = ({ title, value, gradient }) => (
  <div
    className={`rounded-xl shadow-md text-white bg-gradient-to-r ${gradient}
      flex flex-col justify-center items-center p-6`}
    style={{ minWidth: "260px", minHeight: "120px" }}
  >
    <p className="text-sm opacity-80">{title}</p>
    <h2 className="text-2xl font-bold mt-2">{value}</h2>
  </div>
);
