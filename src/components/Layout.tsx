import React, { useState } from 'react';
import { useNavigate, useLocation, Link, Outlet } from 'react-router-dom';
import { LayoutDashboard, FileText, Moon, Sun, User, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import logo from '/Transmena_Logo.png';
import logoWhite from '/Transmena_Logo_1.png';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex dark:bg-dark-900">
      {/* Sidebar */}
      <div className="w-[250px] bg-white dark:bg-dark-800 border-r border-gray-100 dark:border-dark-700 flex flex-col fixed h-full">
        <div className="p-6">
          <div className="flex items-center justify-center">
            <img 
              src={theme === 'dark' ? logoWhite : logo} 
              alt="TransMENA" 
              className="w-32 h-auto"
            />
          </div>
        </div>

        <div className="mt-2 px-3">
          <div className="text-xs font-medium text-gray-400 dark:text-dark-300 px-3 py-2">MENU</div>
          <nav className="space-y-1">
            <Link
              to="/dashboard"
              className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                isActive('/dashboard')
                  ? 'bg-black text-white dark:bg-white dark:text-black'
                  : 'text-gray-600 hover:bg-gray-50 dark:text-dark-200 dark:hover:bg-dark-700'
              }`}
            >
              <LayoutDashboard className="mr-3 h-5 w-5" />
              Dashboard
            </Link>
            <Link
              to="/quotations"
              className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium ${
                isActive('/quotations')
                  ? 'bg-black text-white dark:bg-white dark:text-black'
                  : 'text-gray-600 hover:bg-gray-50 dark:text-dark-200 dark:hover:bg-dark-700'
              }`}
            >
              <FileText className="mr-3 h-5 w-5" />
              Quotations
            </Link>
          </nav>
        </div>

        <div className="mt-auto p-4">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 dark:text-dark-200 dark:hover:bg-dark-700 w-full"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-[250px]">
        {/* Top Navigation Bar */}
        <div className="h-16 bg-white dark:bg-dark-800 border-b border-gray-100 dark:border-dark-700 flex items-center justify-end px-8 sticky top-0">
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-700"
              >
                <User className="h-5 w-5 text-gray-400 dark:text-dark-400" />
              </button>
              
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-800 rounded-lg shadow-lg border border-gray-100 dark:border-dark-700">
                  <div className="py-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-dark-200 hover:bg-gray-50 dark:hover:bg-dark-700 flex items-center"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Page Content */}
        <Outlet />
      </div>
    </div>
  );
}