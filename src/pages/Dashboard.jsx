import { useNavigate, useOutletContext } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";

const Dashboard = () => {
  const navigate = useNavigate();
  const { theme } = useOutletContext();
  const isDark = theme === "dark";

  /* ===== LocalStorage Load ===== */
  const [members, setMembers] = useState(
    JSON.parse(localStorage.getItem("members")) || []
  );
  const [payments, setPayments] = useState(
    JSON.parse(localStorage.getItem("payments")) || []
  );
  const [expense, setExpense] = useState(
    Number(localStorage.getItem("expense")) || 0
  );

  const [expenseInput, setExpenseInput] = useState("");
  const [showAllMembers, setShowAllMembers] = useState(false);
  const [form, setForm] = useState({ name: "", mobile: "", email: "" });

  /* ===== Calculations ===== */
  const approvedIncome = useMemo(() => {
    return payments
      .filter(p => p.status === "approved")
      .reduce((acc, curr) => acc + Number(curr.amount), 0);
  }, [payments]);

  const balance = approvedIncome - expense;

  /* ===== Persist Data ===== */
  useEffect(() => localStorage.setItem("members", JSON.stringify(members)), [members]);
  useEffect(() => localStorage.setItem("payments", JSON.stringify(payments)), [payments]);
  useEffect(() => localStorage.setItem("expense", expense), [expense]);

  /* ===== Actions ===== */
  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/login");
  };

  const addMember = () => {
    if (!form.name || !form.mobile || !form.email) return alert("সব ফিল্ড পূরণ করো");
    setMembers(prev => [...prev, form]);
    setForm({ name: "", mobile: "", email: "" });
  };

  const deleteMember = (index) => {
    if (window.confirm("মেম্বারটি ডিলিট করতে চান?")) {
      setMembers(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleStatus = (id, status) => {
    setPayments(prev => prev.map(p => (p.id === id ? { ...p, status } : p)));
  };

  const addExpense = () => {
    const value = Number(expenseInput);
    if (!value || value <= 0) return alert("সঠিক খরচ সংখ্যা লিখুন");
    setExpense(prev => prev + value);
    setExpenseInput("");
  };

  const pendingPayments = payments.filter(p => p.status === "pending");

  return (
    <div className={`min-h-screen transition-all duration-300 ${isDark ? "bg-[#0f172a] text-slate-200" : "bg-gray-100 text-gray-800"}`}>
      <div className="max-w-[1400px] mx-auto p-6 md:p-10">

        {/* HEADER */}
        <div className={`flex flex-col md:flex-row justify-between items-center p-8 mb-8 border ${isDark ? "bg-slate-800 border-slate-700 shadow-xl" : "bg-white border-gray-200 shadow-sm"}`}>
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-black uppercase tracking-tighter">Admin Dashboard</h1>
            <p className={`text-xs mt-1 font-bold ${isDark ? "text-slate-400" : "text-gray-500"}`}>PANEL CONTROL & FINANCIAL OVERVIEW</p>
          </div>
          <button onClick={handleLogout} className="mt-4 md:mt-0 btn btn-error btn-square w-32 font-bold">LOGOUT</button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatBox title="Total Members" value={members.length} border="border-indigo-500" isDark={isDark} />
          <StatBox title="Approved Income" value={`৳ ${approvedIncome}`} border="border-emerald-500" isDark={isDark} />
          <StatBox title="Total Expense" value={`৳ ${expense}`} border="border-rose-500" isDark={isDark} />
          <StatBox title="Net Balance" value={`৳ ${balance}`} border="border-cyan-500" isDark={isDark} />
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* LEFT */}
          <div className="lg:col-span-8 space-y-8">

            {/* Pending Approval */}
            <Section title="Pending Approval Requests" theme={theme}>
              {pendingPayments.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="table w-full border-collapse">
                    <thead>
                      <tr className={`border-b-2 ${isDark ? "border-slate-700 text-slate-400" : "border-gray-200 text-gray-600"}`}>
                        <th className="py-4 px-2 text-xs uppercase">Member</th>
                        <th className="text-xs uppercase">Amount</th>
                        <th className="text-xs uppercase">TrxID</th>
                        <th className="text-xs uppercase text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pendingPayments.map(p => (
                        <tr key={p.id} className={`border-b ${isDark ? "border-slate-700/50 hover:bg-slate-700/30" : "border-gray-100 hover:bg-gray-50"}`}>
                          <td className="py-4 px-2 font-bold">{p.member}</td>
                          <td className="text-emerald-500 font-black">৳{p.amount}</td>
                          <td className="font-mono text-xs opacity-60">{p.trxId}</td>
                          <td className="flex justify-center gap-2 py-4">
                            <button onClick={() => handleStatus(p.id, "approved")} className="btn btn-success btn-xs rounded-none px-3">Approve</button>
                            <button onClick={() => handleStatus(p.id, "rejected")} className="btn btn-error btn-xs rounded-none px-3">Reject</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-10 opacity-40 italic font-medium">No pending requests available.</div>
              )}
            </Section>

            {/* Member List */}
            {showAllMembers && (
              <Section title="Registered Member List" theme={theme}>
                <table className="table w-full">
                  <thead>
                    <tr className={`border-b-2 ${isDark ? "border-slate-700 text-slate-400" : "border-gray-200 text-gray-600"}`}>
                      <th>#</th>
                      <th>Name</th>
                      <th>Mobile</th>
                      <th className="text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((m, i) => (
                      <tr key={i} className="border-b">
                        <td>{i + 1}</td>
                        <td className="font-bold uppercase">{m.name}</td>
                        <td className="font-mono">{m.mobile}</td>
                        <td className="text-center">
                          <button onClick={() => deleteMember(i)} className="text-rose-500 text-xs font-bold uppercase hover:underline">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Section>
            )}
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-4 space-y-8">

            <Section title="Manage Members" theme={theme}>
              <Field label="Full Name" isDark={isDark}>
                <SquareInput isDark={isDark} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </Field>
              <Field label="Mobile" isDark={isDark}>
                <SquareInput isDark={isDark} value={form.mobile} onChange={e => setForm({ ...form, mobile: e.target.value })} />
              </Field>
              <Field label="Email" isDark={isDark}>
                <SquareInput isDark={isDark} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </Field>
              <button onClick={addMember} className="btn btn-primary rounded-none w-full font-bold uppercase mt-4">Add Member</button>
              <button onClick={() => setShowAllMembers(!showAllMembers)} className="btn btn-outline rounded-none text-xs w-full mt-2">
                {showAllMembers ? "Hide Member List" : "Show All Members"}
              </button>
            </Section>

            <Section title="Finance Control" theme={theme}>
              <Field label="Add Expense" isDark={isDark}>
                <SquareInput isDark={isDark} value={expenseInput} onChange={e => setExpenseInput(e.target.value)} />
              </Field>
              <button onClick={addExpense} className="btn btn-error rounded-none w-full font-bold uppercase mt-4">Add Expense</button>
            </Section>

          </div>
        </div>
      </div>
    </div>
  );
};

/* ===== UI Components ===== */
const StatBox = ({ title, value, border, isDark }) => (
  <div className={`p-6 border-l-4 ${border} shadow-md ${isDark ? "bg-slate-800 text-white" : "bg-white text-gray-800"}`}>
    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">{title}</p>
    <h2 className="text-2xl font-black mt-1">{value}</h2>
  </div>
);

const Section = ({ title, children, theme }) => (
  <div className={`p-8 border shadow-lg ${theme === "dark" ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"}`}>
    <h2 className="text-lg font-black uppercase tracking-widest mb-8 flex items-center gap-2">
      <span className="w-2 h-2 bg-blue-600"></span> {title}
    </h2>
    {children}
  </div>
);

const Field = ({ label, isDark, children }) => (
  <div className="mb-4">
    <label className={`block mb-2 text-[10px] font-black uppercase tracking-[0.2em] ${isDark ? "text-slate-500" : "text-gray-400"}`}>{label}</label>
    {children}
  </div>
);

const SquareInput = ({ isDark, ...props }) => (
  <input
    {...props}
    className={`w-full h-12 px-4 border-2 font-bold outline-none ${
      isDark
        ? "bg-slate-900 border-slate-700 text-white focus:border-blue-500"
        : "bg-gray-50 border-gray-200 text-gray-900 focus:border-black"
    }`}
  />
);

export default Dashboard;
