import './Navbar.css'
import search_icon_night from '../../assets/search-w.png'
import search_icon_day from '../../assets/search-b.png'
import toggle_l from '../../assets/night.png'
import toggle_d from '../../assets/day.png'

const Navbar = ({theme, setTheme}) => {
    const toggle_mode=()=>{
        theme == 'light' ? setTheme('dark') : setTheme('light') 
    }
    return (
        <div className='navbar'>
            <h1><span className='club'>Club</span><span className='ledger'>Ledger</span></h1>
            <ul className={open ? 'show' : ''}>
                <li>Home</li>
                <li>Member</li>
                <li>Payment</li>
                <li>Events</li>
                <li>Expenses</li>
            </ul>
            <div className='search-box'>
                <input type="text" placeholder='search' />
                <img src={theme == 'light' ? search_icon_night : search_icon_day} alt="" />
            </div>
            <img onClick={toggle_mode} src={theme === 'light' ? toggle_l : toggle_d} alt=""className='toggle-icon'/>


        </div>
    );
};

export default Navbar;