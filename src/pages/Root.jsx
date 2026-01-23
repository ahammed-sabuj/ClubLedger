import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import { Outlet } from "react-router-dom";

const Root = () => {
  const current_theme = localStorage.getItem("current_theme");
  const [theme, setTheme] = useState(current_theme ? current_theme : "light");
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(localStorage.getItem("isAdminLoggedIn"));

  useEffect(() => {
    localStorage.setItem("current_theme", theme);
  }, [theme]);

  return (
    <div className={`container ${theme}`}>
      <Navbar
        theme={theme}
        setTheme={setTheme}
        isAdminLoggedIn={isAdminLoggedIn}
        setIsAdminLoggedIn={setIsAdminLoggedIn}
      />
      <Outlet context={{ theme, setTheme, isAdminLoggedIn, setIsAdminLoggedIn }} />
    </div>
  );
};

export default Root;
