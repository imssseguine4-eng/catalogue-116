
import React from 'react';
import { NavLink, Link } from 'react-router-dom';

const Header: React.FC = () => {
  const activeLinkClass = "text-white bg-blue-600";
  const inactiveLinkClass = "text-gray-600 hover:bg-gray-200 hover:text-gray-800";

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center max-w-7xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 sm:mb-0">
          <Link to="/">
            cataloguethisweek.com Blog
          </Link>
        </h1>
        <nav>
          <ul className="flex space-x-2">
            <li>
              <NavLink to="/" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/offers" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}>
                Offers
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => `${isActive ? activeLinkClass : inactiveLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}>
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
