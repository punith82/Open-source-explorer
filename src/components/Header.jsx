import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { currentUser, logout, signInWithGoogle } = useAuth();

  const handleAuthAction = () => {
    if (currentUser) {
      logout();
    } else {
      signInWithGoogle();
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo/Title */}
        <Link
          to="/"
          className="text-3xl font-extrabold text-indigo-600 hover:text-indigo-800 transition duration-150"
        >
          GitHub Explorer
        </Link>

        {/* Auth/User Section */}
        <div className="flex items-center space-x-4">
          {currentUser && (
            <span className="text-gray-600 text-sm hidden sm:inline">
              Welcome, {currentUser.displayName || "Explorer"}!
            </span>
          )}

          {/* Login/Logout Button */}
          <button
            onClick={handleAuthAction}
            className={`px-4 py-2 rounded-full font-semibold transition duration-150 ease-in-out 
              ${
                currentUser
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white"
              }`}
          >
            {currentUser ? "Logout" : "Sign in with Google"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
