import React from "react";
import AssignmentCard from "../components/AssignmentCard";

export default function Assignments() {
  const assignments = [
    { title: "Math Homework", due: "Nov 10" },
    { title: "Science Report", due: "Nov 12" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#3e2f1c] mb-4">Assignments</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {assignments.map((a, i) => (
          <AssignmentCard key={i} title={a.title} due={a.due} />
        ))}
      </div>
    </div>
  );
}
