import React, { useState, useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const { theme } = useOutletContext();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn");
    if (isLoggedIn) navigate("/dashboard");
  }, []);

  const handleLogin = () => {
    if (!email || !password) {
      alert("Email এবং Password দিতে হবে");
      return;
    }

    if (email === "admin@gmail.com" && password === "123456") {
      localStorage.setItem("isAdminLoggedIn", "true");
      navigate("/dashboard");
    } else {
      alert("ভুল Email বা Password");
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center
      ${theme === "light" ? "bg-gray-200" : "bg-gray-900"}
    `}>
      <fieldset className={`fieldset border-base-300 rounded-box w-xs border p-6
        ${theme === "light" ? "bg-white text-gray-800" : "bg-gray-800 text-white border-gray-700"}
      `}>
        {/* Legend text color */}
        <legend className={`fieldset-legend px-11 my-11 font-bold text-lg
          ${theme === "light" ? "text-gray-800" : "text-white"}
        `}>
          Login
        </legend>

        {/* Labels */}
        <label className={`label mt-4 font-medium
          ${theme === "light" ? "text-gray-700" : "text-[#eae7e7]"}
        `}>
          Email
        </label>
        <input
          type="email"
          className={`input input-bordered
            ${theme === "light" ? "bg-white text-gray-800 border-gray-300" : "bg-gray-700 text-white border-gray-600"}
          `}
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className={`label mt-4 font-medium
          ${theme === "light" ? "text-gray-700" : "text-gray-300"}
        `}>
          Password
        </label>
        <input
          type="password"
          className={`input input-bordered
            ${theme === "light" ? "bg-white text-gray-800 border-gray-300" : "bg-gray-700 text-white border-gray-600"}
          `}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className={`btn mt-4 w-full
            ${theme === "light" ? "bg-blue-500 hover:bg-blue-600 text-white" : "bg-indigo-600 hover:bg-indigo-700 text-white"}
          `}
        >
          Login
        </button>
      </fieldset>
    </div>
  );
};

export default Login;
