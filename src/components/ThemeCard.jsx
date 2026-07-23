import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import ThemeToggle from "./ThemeToggle";

function ThemeCard() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="theme-card">
      <h2>Current Theme</h2>

      <div className="theme-icon">
        {theme === "light" ? "☀️" : "🌙"}
      </div>

      <p className="theme-name">
        {theme === "light" ? "Light Mode" : "Dark Mode"}
      </p>

      <ThemeToggle />
    </div>
  );
}

export default ThemeCard;