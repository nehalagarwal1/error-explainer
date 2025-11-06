import React from "react";

const Navbar = ({ setView, currentView }) => {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">Error Explainer</h1>
      <div className="space-x-4">
        <button
          className={`px-3 py-1 rounded ${currentView === "student" ? "bg-blue-800" : "bg-blue-600"}`}
          onClick={() => setView("student")}
        >
          Student
        </button>
        <button
          className={`px-3 py-1 rounded ${currentView === "teacher" ? "bg-blue-800" : "bg-blue-600"}`}
          onClick={() => setView("teacher")}
        >
          Teacher
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
