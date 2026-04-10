import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/dashboard" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">EL</span>
          </div>
          <span className="text-xl font-bold text-gray-900">Employee Leave</span>
        </Link>

        <div className="flex items-center space-x-6">
          <div className="text-sm">
            <p className="text-gray-900 font-medium">{user?.name}</p>
            <p className="text-gray-600 text-xs capitalize">{user?.role}</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn-secondary"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
