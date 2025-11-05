import React from "react";

export default function Signup() {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-center text-[#3e2f1c] mb-6">Signup</h2>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Full Name" className="border p-2 rounded" />
        <input type="email" placeholder="Email" className="border p-2 rounded" />
        <input type="password" placeholder="Password" className="border p-2 rounded" />
        <select className="border p-2 rounded">
          <option>Student</option>
          <option>Teacher</option>
        </select>
        <button className="bg-[#3e2f1c] text-white py-2 rounded hover:bg-[#5c3d23]">
          Create Account
        </button>
      </form>
    </div>
  );
}
