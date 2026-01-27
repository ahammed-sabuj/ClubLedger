import { createBrowserRouter } from "react-router-dom";
import Root from "../pages/Root";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import Member from "../components/Navbar/Member/Member";
import Expense from "../components/Navbar/Expenses/Expense";
import Home from "../components/Navbar/Home/Home";
import Payment from "../components/Navbar/Payment/Payment";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
       {
        index: true,          
        element: <Home/>,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "member",  
        element: (
          
            <Member />   
        ),
      },
      {
        path: "expense",  
        element: (
          
            <Expense/>   
        ),
      },
      {
        path: "payment",  
        element: (
          
            <Payment/>   
        ),
      },
    ],
  },
]);
