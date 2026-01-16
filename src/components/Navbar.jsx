import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuth = useSelector(state => state.auth.isAuth);
  const userEmail = useSelector(state => state.auth.user?.email);

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/");
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/products" className="nav-logo" onClick={() => setIsOpen(false)}>
          <span className="logo-text">Product<span className="logo-highlight">Hub</span></span>
        </NavLink>

        <button className={`menu-toggle ${isOpen ? 'active' : ''}`} onClick={toggleMenu} aria-label="Toggle navigation">
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <ul className={`nav-links ${isOpen ? "navbar-opened" : ""}`}>
          <li>
            <NavLink 
              to="/products" 
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </NavLink>
          </li>
          
          <li>
            <NavLink 
              to="/add" 
              className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
              onClick={() => setIsOpen(false)}
            >
              Add Product
            </NavLink>
          </li>

          <li className="nav-divider"></li>

          <li>
            {isAuth ? (
              <div className="user-section">
                <span className="user-email">{userEmail?.split('@')[0]}</span>
                <button 
                  className="nav-item btn-logout"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            ) : (
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                onClick={() => setIsOpen(false)}
              >
                Login
              </NavLink>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
