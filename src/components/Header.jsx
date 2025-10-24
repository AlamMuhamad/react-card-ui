import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="navbar">
      <div className="logo">JobFinder</div>

      <nav className="nav-links">
        <a href="#">Home</a>
        <a href="#">Jobs</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </nav>

      <button className="login-btn">Login</button>
    </header>
  );
}

export default Header;
