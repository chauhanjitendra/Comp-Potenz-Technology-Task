import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

const Navbar = () => {
  const { token, user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <div>
        <Link to="/" className="font-bold text-lg">My Store</Link>
      </div>
      <div className="flex items-center gap-4">
        {token ? (
          <>
            <Link to="/products" className="hover:underline">Products</Link>
            <Link to="/profile" className="hover:underline">Profile</Link>
            <span className="text-sm">Hi, {user?.firstName || user?.username}</span>
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="bg-blue-600 text-white px-3 py-1 rounded">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
