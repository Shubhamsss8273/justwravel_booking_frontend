import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const location = useLocation();

  const isActive = (path: string) =>
    location.pathname === path ? "active" : "";

  return (
    <nav className="main-header">
      <div className="nav-brand">
        <Link to="/">
          JustWravel<span>.Shubham</span>
        </Link>
      </div>
      <ul className="nav-links">
        <li>
          <Link to="/" className={isActive("/")}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/list" className={isActive("/list")}>
            All Bookings
          </Link>
        </li>
        <li>
          <Link to="/create" className={`nav-cta ${isActive("/create")}`}>
            + New Booking
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Header;
