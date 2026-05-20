import React from 'react';
import Logo1 from '../assets/Logo1.png';
import { Link } from 'react-router-dom';

const Navbar = ({ isLoggedIn, username, toggleDropdown }) => {
  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Features', href: '/#features' },
    { name: 'Services', href: '/#services' },
    { name: 'Explore', href: '/explore' }
  ];

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-md py-4 px-6 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center space-x-4">
          <img src={Logo1} alt="Logo" className="h-20" />
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-8 text-xl font-semibold text-gray-700">
          {navLinks.map(link =>
            link.name === 'Explore'
              ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="hover:text-green-600 border-b-2 border-transparent hover:border-green-600 pb-1"
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-green-600 border-b-2 border-transparent hover:border-green-600 pb-1"
                >
                  {link.name}
                </a>
              )
          )}
        </nav>

        {/* Login / Account Button */}
        {isLoggedIn ? (
          <button
            onClick={toggleDropdown}
            className="px-6 py-3 text-base font-semibold text-green-700 rounded-lg hover:bg-green-100 transition-colors"
          >
            Account
          </button>
        ) : (
          <Link
            to="/login"
            className="px-6 py-3 text-base font-semibold text-green-700 rounded-lg hover:bg-green-100 transition-colors"
          >
            Log In
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;