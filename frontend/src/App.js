import React, { useState } from "react";
import { FaUserGraduate, FaChalkboardTeacher, FaBug, FaMoon, FaSun } from "react-icons/fa";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import StudentView from './components/StudentView';
import TeacherDashboard from './components/TeacherDashboard';

function AppContent() {
  const [view, setView] = useState("student");
  const { theme, toggleTheme, themeStyles } = useTheme();

  return (
    <div className={`min-h-screen ${themeStyles.background} transition-all duration-500`}>
      <nav className={`${themeStyles.navbar} text-white p-4 flex justify-between items-center shadow-lg backdrop-blur-sm bg-opacity-90`}>
        <div className="flex items-center space-x-2">
          <FaBug className="text-2xl text-purple-400" />
          <h1 className="text-2xl font-bold tracking-wide text-gray-100">Error Explainer</h1>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={toggleTheme}
            className="p-3 rounded-full bg-gray-700 hover:bg-gray-600 transition-all duration-300 transform hover:scale-110"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <FaMoon className="text-xl" /> : <FaSun className="text-xl text-yellow-400" />}
          </button>
          <div className="flex space-x-2">
            <button
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                view === "student"
                  ? themeStyles.navbarButtonActive + " shadow-md"
                  : themeStyles.navbarButtonInactive
              }`}
              onClick={() => setView("student")}
            >
              <FaUserGraduate />
              <span>Student</span>
            </button>
            <button
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                view === "teacher"
                  ? themeStyles.navbarButtonActive + " shadow-md"
                  : themeStyles.navbarButtonInactive
              }`}
              onClick={() => setView("teacher")}
            >
              <FaChalkboardTeacher />
              <span>Teacher</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="p-8">
        <div className="max-w-6xl mx-auto">
          {view === "student" ? <StudentView /> : <TeacherDashboard />}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
