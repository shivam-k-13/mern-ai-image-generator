import React, { useEffect, useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Home, CreatePost } from "./page";

const App = () => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    if (theme === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <BrowserRouter>
      {/* HEADER */}
      <header className="w-full bg-card border-b border-borderColor">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          {/* ⬇⬇ CLICKABLE LOGO + TITLE ⬇⬇ */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-pink-400 shadow-lg" />
            <h1 className="text-xl font-bold tracking-wide text-textPrimary">
              IMAGE GENERATOR
            </h1>
          </Link>
          {/* ⬆⬆ THIS WHOLE THING IS NOW A HOME LINK ⬆⬆ */}

          <div className="flex items-center gap-3">
            <Link
              to="/create-post"
              className="px-4 py-2 rounded-md text-black font-semibold bg-accentYellow hover:opacity-90 transition"
            >
              Create
            </Link>

            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-md bg-accentBlue text-white text-sm font-medium hover:opacity-90 transition"
            >
              {theme === "dark" ? "Light Theme" : "Dark Theme"}
            </button>
          </div>
        </div>
      </header>

      <main className="min-h-[calc(100vh-64px)] w-full bg-app text-textPrimary">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create-post" element={<CreatePost />} />
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  );
};

export default App;
