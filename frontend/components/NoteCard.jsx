import React from "react";

export default function NoteCard({ subject, file }) {
  return (
    <div className="p-4 border rounded-lg shadow hover:shadow-md bg-white">
      <h3 className="text-lg font-semibold text-[#3e2f1c]">{subject}</h3>
      <p className="text-sm text-gray-600">File: {file}</p>
      <button className="mt-2 bg-[#3e2f1c] text-white px-3 py-1 rounded">View</button>
    </div>
  );
}
