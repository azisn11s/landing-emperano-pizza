import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  return (
    <nav className="sticky top-0 z-50 bg-primary/95 backdrop-blur-sm text-white py-4 shadow-lg border-b border-white/10">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <h1 className="font-display text-4xl tracking-widest">EMPERANO</h1>
        </div>
        <div className="hidden md:flex space-x-8 font-semibold text-sm uppercase tracking-wider">
          <Link className="hover:text-accent transition" to="/">Home</Link>
          <Link className="hover:text-accent transition" to="/menu">Menu</Link>
          <Link className="hover:text-accent transition" to="/locations">Locations</Link>
          <Link className="hover:text-accent transition" to="/about">Story</Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link 
            className="bg-accent hover:bg-red-700 text-white px-6 py-2 rounded-full font-bold transition transform hover:scale-105" 
            to="/menu"
          >
            ORDER NOW
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;