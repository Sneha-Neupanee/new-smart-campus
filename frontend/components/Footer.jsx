import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#3e2f1c] text-white text-center py-3">
      <p>© {new Date().getFullYear()} SmartCampus. All Rights Reserved.</p>
    </footer>
  );
}
