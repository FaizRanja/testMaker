import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-8">
            <Link to="/dashboard" className="text-2xl font-black text-blue-600 tracking-tight">TestMaker</Link>
            <div className="hidden md:flex items-center gap-6">
              <Link to="/dashboard" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">Dashboard</Link>
              <Link to="/generate-paper" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">Generate Paper</Link>
              <Link to="/my-papers" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">My Papers</Link>
              <Link to="/questions" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">Question Bank</Link>
              <Link to="/upload" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">Upload PDF</Link>

            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-black text-gray-400 uppercase leading-none">Logged in as</p>
              <p className="text-sm font-bold text-gray-900">{user.name}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-gray-50 text-gray-700 px-4 py-2 rounded-xl text-sm font-black hover:bg-red-50 hover:text-red-600 transition-all border border-gray-100"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
