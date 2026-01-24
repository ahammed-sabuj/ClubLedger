import { useOutletContext } from "react-router-dom";
import { useState, useEffect } from "react";

const Member = () => {
  const { theme } = useOutletContext();

  
  const storedMembers = JSON.parse(localStorage.getItem("members")) || [];
  const [members] = useState(storedMembers);
  const [showAllMembers, setShowAllMembers] = useState(false);

 
  const [navbarHeight, setNavbarHeight] = useState(0);
  useEffect(() => {
    const navbarElement = document.querySelector(".navbar");
    if (navbarElement) {
      setNavbarHeight(navbarElement.offsetHeight);
    }
  }, []);

  return (
    <div
      className={`min-h-screen flex justify-center items-start ${
        theme === "light" ? "bg-gray-100 text-gray-800" : "bg-gray-900 text-white"
      }`}
    >
      <div
        className="w-full max-w-4xl px-4 sm:px-6 md:px-8"
        style={{ paddingTop: navbarHeight + 32 }} 
      >

        
        <div className="flex flex-col items-center gap-6 mb-10">
         
          <ColorCard
            title="Total Members"
            value={members.length}
            gradient="from-indigo-500 to-purple-500"
          />

          
          <button
            onClick={() => setShowAllMembers(!showAllMembers)}
            className="btn btn-secondary w-1/4"
          >
            {showAllMembers ? "Hide All Members" : "See All Members"}
          </button>
        </div>

        {showAllMembers && (
          <div className="overflow-x-auto mt-6">
            {members.length === 0 ? (
              <p className="text-sm opacity-70 text-center">No members found</p>
            ) : (
              <table className="table table-sm w-full">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Mobile</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{m.name}</td>
                      <td>{m.mobile}</td>
                      <td>{m.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default Member;

/* ===== COMPONENTS ===== */
const ColorCard = ({ title, value, gradient }) => (
  <div
    className={`rounded-xl shadow-md text-white bg-gradient-to-r ${gradient} flex flex-col justify-center items-center p-6`}
    style={{ minWidth: "250px", minHeight: "120px" }}
  >
    <p className="text-sm opacity-80">{title}</p>
    <h2 className="text-2xl font-bold mt-2">{value}</h2>
  </div>
);
