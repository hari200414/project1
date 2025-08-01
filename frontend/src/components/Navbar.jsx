// Navbar
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-bold text-blue-600 dark:text-white"
        >
          JobBoard
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6 text-gray-700 dark:text-gray-200">
          <Link to="/" className="hover:text-blue-500">
            Home
          </Link>
          <Link to="/jobs" className="hover:text-blue-500">
            Jobs
          </Link>
          <Link to="/admin" className="hover:text-blue-500">
            Admin
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-gray-700 dark:text-gray-200"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 px-4 pb-4 space-y-3">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block text-gray-700 dark:text-gray-200"
          >
            Home
          </Link>
          <Link
            to="/jobs"
            onClick={() => setMenuOpen(false)}
            className="block text-gray-700 dark:text-gray-200"
          >
            Jobs
          </Link>
          <Link
            to="/admin"
            onClick={() => setMenuOpen(false)}
            className="block text-gray-700 dark:text-gray-200"
          >
            Admin
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
