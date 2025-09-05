import { useEffect, useState } from "react";

function Toggle() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <>
      <label className="relative md:flex md:justify-start cursor-pointer">
        <input
          className="sr-only peer"
          type="checkbox"
          checked={darkMode}
          onChange={() => setDarkMode(!darkMode)}
        />
        <div className="w-16 h-8 max-md:w-12 max-md:h-6 rounded-full bg-gradient-to-r from-yellow-300 to-orange-400 peer-checked:from-blue-400 peer-checked:to-indigo-500 transition-all duration-500 after:content-['☀️'] after:absolute after:top-0 after:right-9 max-md:after:right-[140px] after:bg-white after:rounded-full after:h-8 max-md:after:h-6 after:w-8 max-md:after:w-6 after:flex after:items-center after:justify-center after:transition-all after:duration-500 peer-checked:after:translate-x-10 max-md:peer-checked:after:translate-x-8 peer-checked:after:content-['🌙'] after:shadow-md after:text-lg"></div>
      </label>
    </>
  );
}

export default Toggle;
