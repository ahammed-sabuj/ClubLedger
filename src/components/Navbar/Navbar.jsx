import { NavLink, useNavigate } from "react-router-dom";
import search_icon_night from '../../assets/search-w.png';
import search_icon_day from '../../assets/search-b.png';
import toggle_l from '../../assets/night.png';
import toggle_d from '../../assets/day.png';
import './Navbar.css';

const Navbar = ({ theme, setTheme, isAdminLoggedIn, setIsAdminLoggedIn }) => {
  const navigate = useNavigate();

  const toggle_mode = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    setIsAdminLoggedIn(false);
    navigate("/login");
  };

  return (
    <div className='navbar'>
      <h1><span className='club'>Club</span><span className='ledger'>Ledger</span></h1>
      <ul>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/member">Member</NavLink></li>
        <li><NavLink to="/payment">Payment</NavLink></li>
        <li><NavLink to="/event">Events</NavLink></li>
        <li><NavLink to="/expense">Expenses</NavLink></li>

        {!isAdminLoggedIn && <li><NavLink to="/login">Admin Login</NavLink></li>}
        {isAdminLoggedIn && <>
          <li><NavLink to="/dashboard">Dashboard</NavLink></li>
          <li><button onClick={handleLogout} className="logout-btn">Logout</button></li>
        </>}
      </ul>

      <div className='search-box'>
        <input type="text" placeholder='search' />
        <img src={theme === 'light' ? search_icon_night : search_icon_day} alt="search" />
      </div>

      <img onClick={toggle_mode} src={theme === 'light' ? toggle_l : toggle_d} alt="toggle" className='toggle-icon' />
    </div>
  );
};

export default Navbar;
