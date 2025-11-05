import React from "react";

export default function AssignmentCard({ title, due }) {
  return (
    <div className="p-4 border rounded-lg shadow hover:shadow-md bg-white">
      <h3 className="text-lg font-semibold text-[#3e2f1c]">{title}</h3>
      <p className="text-sm text-gray-600">Due: {due}</p>
    </div>
  );
}
