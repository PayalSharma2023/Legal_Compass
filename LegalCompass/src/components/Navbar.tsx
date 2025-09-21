// src/components/Navbar.tsx
import React from "react";
import { useNavigate } from "react-router-dom";

interface NavbarProps {
  showAuthButtons?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ showAuthButtons }) => {
  const navigate = useNavigate();
  return (
    <nav className="w-full bg-white shadow px-4 py-3 flex justify-between items-center">
      <h1 className="font-bold text-xl cursor-pointer" onClick={() => navigate("/")}>
        Legal Compass
      </h1>
      {showAuthButtons && (
        <div className="space-x-4">
          <button className="btn-primary" onClick={() => navigate("/login")}>Login</button>
          <button className="btn-secondary" onClick={() => navigate("/signup")}>Sign Up</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
