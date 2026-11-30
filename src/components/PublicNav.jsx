import { Link, NavLink, useNavigate } from "react-router-dom";
import BrandLogo from "./BrandLogo.jsx";
import { brandCopy } from "../brand";

function PublicNav() {
  const navigate = useNavigate();

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4">
      <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
        <BrandLogo />
        <span>{brandCopy.meta.shortName}</span>
      </Link>
      <div className="flex items-center gap-4 text-sm">
        <NavLink
          to="/stats"
          className={({ isActive }) =>
            `transition-colors ${isActive ? "font-bold text-[var(--brand-public-text)]" : "text-[var(--brand-public-muted)] hover:text-[var(--brand-public-text)]"}`
          }
        >
          {brandCopy.nav.stats}
        </NavLink>
        <NavLink
          to="/donate"
          className={({ isActive }) =>
            `transition-colors ${isActive ? "font-bold text-[var(--brand-public-text)]" : "text-[var(--brand-public-muted)] hover:text-[var(--brand-public-text)]"}`
          }
        >
          {brandCopy.nav.donate}
        </NavLink>
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="hidden border-0 bg-transparent text-inherit sm:block cursor-pointer"
        >
          {brandCopy.nav.login}
        </button>
        <button
          type="button"
          onClick={() => navigate("/register")}
          className="rounded-full bg-[var(--brand-public-text)] px-4 py-2 font-semibold text-[var(--brand-public-bg)] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          {brandCopy.nav.getStarted}
        </button>
      </div>
    </nav>
  );
}

export default PublicNav;
