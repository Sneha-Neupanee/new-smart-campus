import React from "react";

export default function Attendance() {
  const streak = 5;
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold text-[#3e2f1c] mb-4">Attendance</h2>
      <p>Your attendance streak: <strong>{streak}</strong> days ✅</p>
    </div>
  );
}
