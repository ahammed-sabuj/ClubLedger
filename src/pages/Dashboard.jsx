import { useNavigate, useOutletContext } from "react-router-dom";
import { useEffect, useState } from "react";

const Dashboard = () => {
  const navigate = useNavigate();
  const { theme } = useOutletContext();

  // LocalStorage থেকে initial load
  const storedMembers = JSON.parse(localStorage.getItem("members")) || [];
  const storedIncome = Number(localStorage.getItem("income")) || 0;
  const storedExpense = Number(localStorage.getItem("expense")) || 0;

  const [members, setMembers] = useState(storedMembers);
  const [form, setForm] = useState({ name: "", mobile: "", email: "" });
  const [income, setIncome] = useState(storedIncome);
  const [expense, setExpense] = useState(storedExpense);
  const [incomeInput, setIncomeInput] = useState("");
  const [expenseInput, setExpenseInput] = useState("");
  const [showAllMembers, setShowAllMembers] = useState(false);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("members", JSON.stringify(members));
    localStorage.setItem("income", income);
    localStorage.setItem("expense", expense);
  }, [members, income, expense]);

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/login");
  };

  const addMember = () => {
    if (!form.name || !form.mobile || !form.email) {
      alert("সব field পূরণ করো");
      return;
    }
    setMembers([...members, form]);
    setForm({ name: "", mobile: "", email: "" });
  };

  const deleteMember = (index) => {
    setMembers(members.filter((_, i) => i !== index));
  };

  const addIncome = () => {
    const value = Number(incomeInput);
    if (!value || value <= 0) return alert("সঠিক আয় সংখ্যা লিখুন");
    setIncome(income + value);
    setIncomeInput("");
  };

  const addExpense = () => {
    const value = Number(expenseInput);
    if (!value || value <= 0) return alert("সঠিক খরচ সংখ্যা লিখুন");
    setExpense(expense + value);
    setExpenseInput("");
  };

  const balance = income - expense;

  return (
    <div className={`min-h-screen flex justify-center ${theme === "light" ? "bg-gray-100 text-gray-800" : "bg-gray-900 text-white"}`}>
      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-8 py-6 md:py-8">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Admin Dashboard</h1>
          <button onClick={handleLogout} className="btn btn-sm btn-error">Logout</button>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <ColorCard title="Members" value={members.length} gradient="from-indigo-500 to-purple-500" />
          <ColorCard title="Income" value={`৳ ${income}`} gradient="from-green-500 to-emerald-500" />
          <ColorCard title="Expense" value={`৳ ${expense}`} gradient="from-orange-500 to-red-500" />
          <ColorCard title="Balance" value={`৳ ${balance}`} gradient="from-cyan-500 to-blue-500" />
        </div>

        {/* ADD MEMBER */}
        <Section theme={theme} title="Add Member" className="mt-6">
          <div className="flex flex-col gap-3 mb-3">
            <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="Mobile" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
            <Input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="flex flex-col items-center gap-2 mt-4">
            <button onClick={addMember} className="btn btn-primary w-1/4">Add Member</button>
            {/* SEE ALL MEMBERS BUTTON ALWAYS SHOW */}
            <button onClick={() => setShowAllMembers(!showAllMembers)} className="btn btn-secondary w-1/4">
              {showAllMembers ? "Hide All Members" : "See All Members"}
            </button>
          </div>
        </Section>

        {/* MEMBER LIST */}
        {showAllMembers && (
          <Section theme={theme} title="Member List" className="mt-6">
            {members.length === 0 ? (
              <p className="text-sm opacity-70">No members added</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="table table-sm w-full">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Mobile</th>
                      <th>Email</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((m, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{m.name}</td>
                        <td>{m.mobile}</td>
                        <td>{m.email}</td>
                        <td>
                          <button onClick={() => deleteMember(i)} className="btn btn-xs btn-error">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Section>
        )}

        {/* UPDATE FINANCE */}
        <Section theme={theme} title="Update Finance" className="mt-6">
          <div className="flex flex-col md:flex-row gap-3 mb-3">
            <div className="flex gap-2 items-center">
              <Input placeholder="Add Income" value={incomeInput} onChange={(e) => setIncomeInput(e.target.value)} />
              <button onClick={addIncome} className="btn btn-success btn-sm px-2 py-1">Add</button>
            </div>
            <div className="flex gap-2 items-center">
              <Input placeholder="Add Expense" value={expenseInput} onChange={(e) => setExpenseInput(e.target.value)} />
              <button onClick={addExpense} className="btn btn-error btn-sm px-2 py-1">Add</button>
            </div>
          </div>
        </Section>

      </div>
    </div>
  );
};

export default Dashboard;

/* ===== COMPONENTS ===== */
const ColorCard = ({ title, value, gradient }) => (
  <div className={`rounded-xl shadow-md text-white bg-gradient-to-r ${gradient} flex flex-col justify-center items-center p-4`} style={{ minHeight: "100px" }}>
    <p className="text-xs opacity-80">{title}</p>
    <h2 className="text-xl font-bold mt-2">{value}</h2>
  </div>
);

const Section = ({ title, children, theme, className }) => (
  <div className={`${theme === "light" ? "bg-white" : "bg-gray-800"} rounded-xl mb-6 ${className || ""}`}>
    <h2 className="font-semibold mb-3 pt-2">{title}</h2>
    <div className="p-4">{children}</div>
  </div>
);

const Input = (props) => (
  <input {...props} className="input input-sm input-bordered w-full" />
);
