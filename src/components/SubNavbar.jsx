import React, { useState } from "react";
import { Link } from "react-router-dom"; // Import Link for navigation
import useUserData from './hooks/useUserData';

const SubNavbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { userData, loading, error } = useUserData();
  const isAuth = !!userData; // Assuming userData is null or undefined when not authenticated

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <nav className="bg-gray-100 border-t border-gray-200 dark:bg-gray-800 dark:border-gray-700 py-2">
      <div className="max-w-screen-xl mx-auto flex justify-center space-x-8">
        {/* Home link */}
        <Link 
          to={isAuth ? "/dashboard" : "/"} 
          className="text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          Home
        </Link>

        {/* Tips link */}
        <Link 
          to={isAuth ? "/dashboard/tips" : "/tips"} 
          className="text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          Tips
        </Link>

        {/* Shops link */}
        <Link 
         to={isAuth ? "/dashboard/shops" : "/shops"}
          className="text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          Shops
        </Link>

        {/* Services with Dropdown */}
        <div className="relative">
          <button
            onClick={toggleDropdown}
            className="flex items-center text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            Categories
            <svg
              className="w-2.5 h-2.5 ml-1"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 10 6"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m1 1 4 4 4-4"
              />
            </svg>
          </button>
          {isDropdownOpen && (
            <div
              className={`absolute left-1/2 transform -translate-x-1/2 mt-2 w-96 p-4  shadow-lg border border-gray-200 rounded-md z-10 bg-neutral-500 dark:bg-slate-200 dark:border-gray-600 transition-all duration-300 ease-in-out ${isDropdownOpen ? 'opacity-100 max-h-screen' : 'opacity-0 max-h-0 overflow-hidden'}`}
            >
              <div className="grid grid-cols-2 gap-4">
                <ul>
                  <li>
                    <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-red-100">
                      <div className="font-semibold">Online Stores</div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        Connect with third-party tools that you're already using.
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <div className="font-semibold">Product</div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        Explore the wide range of products.
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <div className="font-semibold">Marketing CRM</div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        Manage relationships with ease.
                      </span>
                    </a>
                  </li>
                </ul>
                <ul>
                  <li>
                    <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <div className="font-semibold">Analytics</div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        Gain insights into customer behavior.
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <div className="font-semibold">Automation</div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        Streamline your workflow.
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className="block p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                      <div className="font-semibold">Support</div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        Provide better customer service.
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
        
        <Link to={isAuth ? "/dashboard/products" : "/products"}  className="text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
          Products
        </Link>
        <a href="#" className="text-gray-700 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
          Help
        </a>
      </div>
    </nav>
  );
};

export default SubNavbar;
