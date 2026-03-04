import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import WatchListIcon from "../../assets/watchlistLogo.png";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav className="flex items-center justify-between px-6 md:px-10 py-4 bg-gray-100 shadow-md">
        <div className="text-xl md:text-2xl font-bold text-blue-600">
          <Link to="/">E-Commerce Website</Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-10">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                `font-medium transition-all duration-200 pb-1 
             ${isActive ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600 hover:text-blue-500"}`
              }
            >
              Home
            </NavLink>
          </li>
        </ul>

        <div className="hidden md:flex items-center space-x-6">
          <NavLink to="/watchlist">
            <img
              src={WatchListIcon}
              alt="Watchlist"
              className="h-8 w-auto object-contain"
            />
          </NavLink>
          <button className="overflow-hidden border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition-all">
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `block px-6 py-2 font-medium ${
                  isActive ? "bg-blue-600 text-white" : "text-blue-600"
                }`
              }
            >
              Login
            </NavLink>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 hover:text-blue-600 focus:outline-none"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden bg-gray-100 border-t border-gray-200 shadow-lg absolute w-full left-0 py-4 px-6 space-y-4 flex flex-col items-center">
          <NavLink
            to="/"
            onClick={() => setIsOpen(false)}
            className="text-gray-600 hover:text-blue-600 font-medium w-full text-center py-2"
          >
            Home
          </NavLink>
          <NavLink
            to="/watchlist"
            onClick={() => setIsOpen(false)}
            className="flex justify-center items-center space-x-2 text-gray-600 hover:text-blue-600 font-medium w-full py-2"
          >
            <span>Watchlist</span>
            <img src={WatchListIcon} alt="Watchlist" className="h-6 w-auto" />
          </NavLink>
          <NavLink
            to="/login"
            onClick={() => setIsOpen(false)}
            className="bg-blue-600 text-white px-8 py-2 rounded-lg font-medium w-full text-center"
          >
            Login
          </NavLink>
        </div>
      )}
    </header>
  );
};
