
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-6 text-center max-w-7xl">
        <div className="mb-4">
          <Link to="/offers" className="text-gray-300 hover:text-white mx-2">Offers</Link>
          <Link to="/about" className="text-gray-300 hover:text-white mx-2">About</Link>
          <Link to="/contact" className="text-gray-300 hover:text-white mx-2">Contact</Link>
        </div>
        <p>&copy; {currentYear} cataloguethisweek.com – All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
