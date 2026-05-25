import { Link } from "react-router-dom";
import {
  FaHome,
  FaShoppingBag,
  FaShoppingCart,
  FaHistory,
  FaUserPlus,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <h2>Sports Store</h2>

      {/* LINKS */}

      <div className={menuOpen ? "links active" : "links"}>
        <Link to="/">
          <FaHome /> Home
        </Link>

        <Link to="/shop">
          <FaShoppingBag /> Shop
        </Link>

        <Link to="/cart">
          <FaShoppingCart /> Cart
        </Link>

        <Link to="/history">
          <FaHistory /> History
        </Link>

        <Link to="/login">Login</Link>

        <Link to="/register">
          <FaUserPlus /> Register
        </Link>
      </div>
       {/* HAMBURGER */}

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
};

export default Navbar;
