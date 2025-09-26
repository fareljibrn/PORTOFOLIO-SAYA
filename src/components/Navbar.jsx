
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg ${isActive ? "bg-base-200" : "hover:bg-base-200"}`;
  return (
    <div className="navbar bg-gray-300 border-b sticky top-0 z-40">
      <div className="navbar-start">
        <Link to="/" className="btn btn-ghost text-xl">PORTOFOLIO SAYA</Link>
      </div>
        <div className="navbar-end hidden md:flex">
        <ul className="menu menu-horizontal px-1">
          <li className="px-1 py-2">
            <NavLink to="/" className={linkClass}>Tentang Saya</NavLink>
          </li>
          <li className="px-1 py-2">
            <NavLink to="/about" className={linkClass}>Kosong</NavLink>
          </li>
        </ul>
      </div>
      </div>
  );
}
