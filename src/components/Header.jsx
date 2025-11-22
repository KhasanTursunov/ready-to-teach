import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <div className="flex justify-between bg-amber-500 p-2 items-center">
      <div>
        <h2>Logoo</h2>
      </div>

      <div>
        <ul className="flex items-center gap-4">
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
            to="/about"
          >
            About
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
            to="/contact"
          >
            Contact
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? "text-red-500" : "")}
            to="/blog"
          >
            Blog
          </NavLink>
        </ul>
      </div>

      <div>
        <button>Sign up</button>
      </div>
    </div>
  );
};

export default Header;
