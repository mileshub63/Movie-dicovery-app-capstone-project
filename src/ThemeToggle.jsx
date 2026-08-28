import { FaSun, FaMoon } from "react-icons/fa";
import { useTheme } from "./ThemeContext";
import "./ThemeToggle.css";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <span className={"theme-toggle-track" + (isDark ? " dark" : "")}>
        <span className="theme-toggle-thumb">
          {isDark ? <FaMoon /> : <FaSun />}
        </span>
      </span>
    </button>
  );
}

export default ThemeToggle;
