import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <Link to="/" style={{ textDecoration: "none", color: "#ff9800" }}>
          Cloud<span style={{ color: "#333" }}>Kitchen</span>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/payments">Payments</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>

        {/* Cart symbol only */}
        <Link
          to="/cart"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#ff9800",
            color: "#fff",
            padding: "6px 10px",
            borderRadius: "50%",
            textDecoration: "none",
            marginLeft: "10px",
            fontSize: "16px",
          }}
        >
          🛒
        </Link>

        {/* Login button */}
        <Link
          to="/login"
          style={{
            background: "#ff9800",
            color: "#fff",
            padding: "6px 14px",
            borderRadius: "20px",
            fontWeight: "600",
            textDecoration: "none",
            marginLeft: "10px",
          }}
        >
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
