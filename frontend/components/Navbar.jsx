import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-[#3e2f1c] text-white px-6 py-4 flex justify-between items-center shadow-lg">
      <h1 className="font-bold text-2xl">SmartCampus</h1>
      <ul className="flex gap-6">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/assignments">Assignments</Link></li>
        <li><Link to="/notes">Notes</Link></li>
        <li><Link to="/attendance">Attendance</Link></li>
        <li><Link to="/profile">Profile</Link></li>
      </ul>
      <div className="flex gap-4">
        <Link to="/login" className="bg-beige text-[#3e2f1c] px-3 py-1 rounded">Login</Link>
        <Link to="/signup" className="bg-white text-[#3e2f1c] px-3 py-1 rounded">Signup</Link>
      </div>
    </nav>
  );
}
