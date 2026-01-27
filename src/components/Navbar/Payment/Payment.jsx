import { useOutletContext } from "react-router-dom";
import { useState, useEffect } from "react";

const Payment = () => {
  const { theme } = useOutletContext();
  const isDark = theme === "dark";

  const storedMembers = JSON.parse(localStorage.getItem("members")) || [];
  const [members] = useState(storedMembers);
  const [payments, setPayments] = useState(
    JSON.parse(localStorage.getItem("payments")) || []
  );

  const [form, setForm] = useState({ 
    member: "", 
    amount: "", 
    method: "", 
    trxId: "" 
  });

  useEffect(() => {
    localStorage.setItem("payments", JSON.stringify(payments));
  }, [payments]);

  const handleSubmit = () => {
    if (!form.member || !form.amount || !form.method || !form.trxId) {
      alert("সব ফিল্ড পূরণ করুন!");
      return;
    }

    const newPayment = {
      id: Date.now(),
      member: form.member,
      amount: Number(form.amount),
      method: form.method,
      trxId: form.trxId,
      date: new Date().toLocaleDateString('en-GB'),
      status: "pending",
    };

    setPayments([newPayment, ...payments]);
    setForm({ member: "", amount: "", method: "", trxId: "" });
  };

  const inputStyle = `input input-bordered w-full transition-all duration-300 
    ${isDark 
      ? "bg-slate-700 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500" 
      : "bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-primary"
    }`;

  const selectStyle = `select select-bordered w-full transition-all duration-300 
    ${isDark 
      ? "bg-slate-700 border-slate-600 text-white" 
      : "bg-white border-gray-300 text-gray-900"
    }`;

  return (
    <div className={`min-h-screen flex flex-col items-center justify-start py-28 px-4 transition-colors duration-500 ${isDark ? "bg-[#0f172a] text-white" : "bg-gray-50 text-gray-800"}`}>
      
      <div className="w-full max-w-5xl space-y-16"> {/* সেকশনগুলোর মাঝে বড় গ্যাপ (space-y-16) */}
        
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight">Payment Entry</h1>
          <p className={`mt-2 ${isDark ? "text-slate-400" : "text-gray-500"}`}>নতুন পেমেন্ট রেকর্ড করার জন্য নিচের ফর্মটি পূরণ করুন।</p>
        </div>

        {/* Input Card */}
        <div className={`card shadow-2xl p-10 border transition-all ${isDark ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            <div className="form-control w-full">
              <label className={`label font-bold text-sm uppercase tracking-wider ${isDark ? "text-slate-300" : "text-gray-600"}`}>Member Name</label>
              <input
                list="member-list"
                value={form.member}
                onChange={(e) => setForm({ ...form, member: e.target.value })}
                placeholder="Type or select member"
                className={inputStyle}
              />
              <datalist id="member-list">
                {members.map((m, i) => (
                  <option key={i} value={m.name} />
                ))}
              </datalist>
            </div>

            <div className="form-control w-full">
              <label className={`label font-bold text-sm uppercase tracking-wider ${isDark ? "text-slate-300" : "text-gray-600"}`}>Payment Method</label>
              <select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} className={selectStyle}>
                <option value="">Choose Method</option>
                <option value="bKash">bKash</option>
                <option value="Rocket">Rocket</option>
                <option value="Nagad">Nagad</option>
                <option value="Cash">Cash</option>
              </select>
            </div>

            <div className="form-control w-full">
              <label className={`label font-bold text-sm uppercase tracking-wider ${isDark ? "text-slate-300" : "text-gray-600"}`}>Amount (৳)</label>
              <input type="number" placeholder="e.g. 500" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className={inputStyle} />
            </div>

            <div className="form-control w-full">
              <label className={`label font-bold text-sm uppercase tracking-wider ${isDark ? "text-slate-300" : "text-gray-600"}`}>Transaction ID / Ref</label>
              <input type="text" placeholder="Enter TrxID" value={form.trxId} onChange={(e) => setForm({ ...form, trxId: e.target.value })} className={inputStyle} />
            </div>
          </div>

          {/* বাটনের নিচে বেশি গ্যাপ দেওয়া হয়েছে (mt-14) */}
          <button onClick={handleSubmit} className="btn btn-primary mt-14 w-full md:w-64 self-center shadow-lg hover:scale-105 transition-transform font-bold text-lg h-14">
            Confirm Payment
          </button>
        </div>

        {/* Recent Transactions Table */}
        {payments.length > 0 && (
          <div className="space-y-8 pt-10"> {/* টেবিলের উপরে অতিরিক্ত প্যাডিং (pt-10) */}
            <h2 className="text-2xl font-bold flex items-center justify-center gap-3">
              Recent Transactions 
              <span className="badge badge-primary badge-md">{payments.length}</span>
            </h2>
            
            <div className={`overflow-x-auto rounded-2xl border shadow-xl ${isDark ? "border-slate-700" : "border-gray-200"}`}>
              <table className={`table w-full ${isDark ? "bg-slate-800 text-slate-200" : "bg-white text-gray-800"}`}>
                <thead className={`${isDark ? "bg-slate-700 text-slate-300" : "bg-gray-100 text-gray-600"}`}>
                  <tr className="text-sm uppercase text-center h-16">
                    <th>#</th>
                    <th>Member</th>
                    <th>Method</th>
                    <th>TrxID</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody className={`text-center ${isDark ? "divide-y divide-slate-700" : "divide-y divide-gray-100"}`}>
                  {payments.map((p, i) => (
                    <tr key={p.id} className={`${isDark ? "hover:bg-slate-700/50" : "hover:bg-gray-50"} transition-colors h-14`}>
                      <td>{i + 1}</td>
                      <td className="font-bold">{p.member}</td>
                      <td><span className={`badge ${isDark ? "badge-ghost bg-slate-700" : "badge-ghost"} font-medium`}>{p.method}</span></td>
                      <td className="font-mono text-xs opacity-70">{p.trxId}</td>
                      <td className="text-primary font-bold">৳{p.amount}</td>
                      <td className="text-sm opacity-70">{p.date}</td>
                      <td>
                        <span className={`badge badge-sm font-bold p-3 uppercase ${p.status === "pending" ? "badge-warning" : "badge-success"}`}>
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payment;