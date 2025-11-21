import { NavLink } from 'react-router-dom';
import Taniti from '../assets/Taniti.svg';

function Navbar() {
  const linkClass = ({ isActive }) =>
    'nav-link' + (isActive ? ' nav-link--active' : '');

  return (
    <header className="nav">
      <div className="nav__brand">
        <img src={Taniti} alt="Taniti Logo" height={60} className='logo'/>
      </div>
      <nav className="nav__links">
        <NavLink to="/" className={linkClass} end>
          Home
        </NavLink>
        <NavLink to="/attractions" className={linkClass}>
          Attractions
        </NavLink>
        <NavLink to="/lodging" className={linkClass}>
          Lodging
        </NavLink>
        <NavLink to="/transportation" className={linkClass}>
          Transportation
        </NavLink>
        <NavLink to="/book" className="btn-primary">
          Book Now
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
