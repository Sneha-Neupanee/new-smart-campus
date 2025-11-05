import React from "react";
import homeImg from "../assets/images/home.png";  // ✅ import your image here

export default function Home() {
  return (
    <section className="text-center py-20">
      <h1 className="text-4xl font-bold text-[#3e2f1c]">Welcome to SmartCampus 🎓</h1>
      <p className="mt-4 text-[#5c3d23]">
        A digital platform connecting teachers and students for seamless assignments, attendance, and notes sharing.
      </p>
      <img
        src={homeImg}  // ✅ use the imported variable here
        alt="SmartCampus"
        className="mx-auto mt-8 rounded-xl shadow-lg w-2/3"
      />
    </section>
  );
}
