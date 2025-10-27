import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./index.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <img
          src="/image/chutnee-logo.png"
          alt="chutnee-logo"
          className="logo-img"
        />
      </div>

      {/* Menu Icon for Mobile */}
      <div className="menu-icon" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Navigation Links */}
      <ul className={`list-container ${menuOpen ? "active" : ""}`}>
        <li className="list-item">OUR STORY</li>
        <li className="list-item">MENU</li>
        <li className="list-item">AFTERNOON TEA</li>
        <li className="list-item">EVENTS</li>
        <li className="list-item">CHUTNEE FAMILY</li>
        <li className="list-item">CONTACT</li>
      </ul>

      {/* Reservation Button */}
      <button className="reserve-btn">RESERVATION ＞</button>
    </nav>
  );
};

export default Navbar;
