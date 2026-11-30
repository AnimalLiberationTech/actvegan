import Noise from "../components/Noise.jsx";
import SlideCommit from "../components/SlideCommit.jsx";
import { Link } from "react-router-dom";
import BrandLogo from "../components/BrandLogo.jsx";
import { brandCopy, brandTheme } from "../brand";
import "./Home.css";

function Home() {
  const isAuthenticated = Boolean(localStorage.getItem("token"));
  const { home, meta, nav } = brandCopy;
  const currentYear = new Date().getFullYear();

  // Navigate to the target route. In Telegram's webview, React Router's navigate()
  // called from inside a setTimeout/.then() chain can leave a blank frame because
  // the Noise canvas cleanup + route unmount happen in the same paint cycle.
  // Using window.location.href forces a full navigation that the SPA 404→index.html
  // trick resolves correctly, and Telegram renders it without the black-screen gap.
  const goNext = () => {
    const path = isAuthenticated ? "/dashboard" : "/register";
    // Use href so Telegram webview gets a clean page load — no blank frame.
    window.location.href = path;
  };

  return (
    <main className="home-page">
      <Noise
        patternSize={250}
        patternScaleX={1}
        patternScaleY={1}
        patternRefreshInterval={2}
        patternAlpha={18}
      />
      <nav className="home-nav">
        <div className="home-brand">
          <BrandLogo />
          <span>{meta.navTitle}</span>
        </div>
        <div className="home-nav-actions">
          <Link
            to="/stats"
            className="hidden text-sm text-[var(--brand-public-muted)] transition-colors hover:text-[var(--brand-public-text)] sm:block"
          >
            {nav.stats}
          </Link>
          <Link
            to="/donate"
            className="hidden text-sm text-[var(--brand-public-muted)] transition-colors hover:text-[var(--brand-public-text)] sm:block"
          >
            {nav.donate}
          </Link>
          <button type="button" onClick={() => { window.location.href = "/login"; }}>
            {nav.login}
          </button>
          <button
            type="button"
            className="home-nav-cta"
            onClick={() => { window.location.href = "/register"; }}
          >
            {nav.getStarted}
          </button>
        </div>
      </nav>

      <section className="home-hero">
        <div className="home-hero-copy">
          <h1>
            {home.hero.titlePrefix}
            <span className="color-muted">{home.hero.titleHighlight1}</span>
            {home.hero.titleMiddle}
            <span className="color-muted">{home.hero.titleHighlight2}</span>
            {home.hero.titleSuffix}
          </h1>
          <p className="home-description">
            {home.hero.description}
          </p>
          <div className="home-action">
            <SlideCommit
              label={isAuthenticated ? home.action.slideLabelAuth : home.action.slideLabelUnauth}
              doneLabel={home.action.slideDoneLabel}
              errorLabel={home.action.slideErrorLabel}
              onDone={goNext}
              width={390}
              height={58}
              trackColor={brandTheme.slide.trackColor}
              handleColor={brandTheme.slide.handleColor}
              successColor={brandTheme.slide.successColor}
            />
          </div>
        </div>

        <div className="home-hero-art" aria-hidden="true">
          <div className="home-orb home-orb-large" />
          <div className="home-orb home-orb-small" />
          <div className="home-note home-note-top">{home.art.noteTop}</div>
          <div className="home-note home-note-bottom">{home.art.noteBottom}</div>
          <div className="home-art-card">
            <BrandLogo size="lg" className="absolute -top-24 right-5 rotate-[12deg] opacity-95" />
            <span className="home-art-check">✓</span>
            <span>
              <strong>{home.art.cardBadge}</strong>
              <small>{home.art.cardSubtext}</small>
            </span>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <span></span>
        <span>{meta.copyright(currentYear)}</span>
      </footer>
    </main>
  );
}

export default Home;
