import React from "react";
import NoteCard from "../components/NoteCard";

export default function Notes() {
  const notes = [
    { subject: "Physics", file: "wave_notes.pdf" },
    { subject: "Math", file: "calculus_notes.pdf" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-[#3e2f1c] mb-4">Notes</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {notes.map((n, i) => (
          <NoteCard key={i} subject={n.subject} file={n.file} />
        ))}
      </div>
    </div>
  );
}
