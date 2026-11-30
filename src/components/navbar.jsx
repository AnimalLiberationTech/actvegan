import { NavLink } from "react-router-dom";
import BrandLogo from "./BrandLogo.jsx";
import { brandCopy } from "../brand";

function Navbar({ onLogout, username, darkMode, setDarkMode, isAdmin }) {
  return (
    <nav className="app-nav">
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-2 sm:gap-4">
        <div className="app-logo shrink-0">
          <BrandLogo className="size-8 sm:size-9" />
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:flex-initial sm:gap-3.5">
          <NavLink
            to={isAdmin ? "/admin" : "/dashboard"}
            className="nav-link shrink-0"
          >
            {brandCopy.nav.dashboard}
          </NavLink>
          <div className="nav-user min-w-0 truncate" title={username}>👤 {username}</div>
          <button
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className="nav-button shrink-0"
            aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
          >
            {darkMode ? "☀️" : "🌙"}
            <span className="hidden sm:inline"> {darkMode ? "Light" : "Dark"}</span>
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="nav-button nav-logout shrink-0"
          >
            {brandCopy.nav.logout}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;