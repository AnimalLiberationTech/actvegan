import { Link } from "react-router-dom";
import PublicNav from "../components/PublicNav.jsx";
import { brandCopy } from "../brand";

function Donate() {
  const { donate } = brandCopy;

  return (
    <main className="min-h-screen brand-public-page px-5 py-6 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <PublicNav />
        <section className="grid gap-12 py-20 lg:grid-cols-[1fr_.8fr] lg:items-center">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] brand-public-muted">
              {donate.eyebrow}
            </p>
            <h1 className="text-5xl font-semibold leading-[.95] tracking-[-.07em] sm:text-7xl">
              {donate.title}{" "}
              <span className="block brand-accent-text">{donate.titleHighlight}</span>
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed brand-public-subtle">
              {donate.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#ways-to-help"
                className="rounded-full brand-public-btn-primary px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              >
                {donate.seeWaysButton}
              </a>
              <Link
                to="/stats"
                className="rounded-full border border-black/15 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/60"
              >
                {donate.seeApproachButton}
              </Link>
            </div>
          </div>
          <aside className="rounded-3xl brand-accent-sage-bg p-7 sm:p-10">
            <p className="text-4xl font-semibold leading-tight tracking-[-.05em]">
              {donate.asideQuote}
            </p>
            <div className="mt-10 border-t border-[var(--brand-public-text)]/15 pt-5 text-sm leading-relaxed brand-public-muted">
              {donate.asideSubtext}
            </div>
          </aside>
        </section>
        <section id="ways-to-help" className="border-t border-black/10 py-12">
          <p className="text-xs font-bold uppercase tracking-[.18em] brand-public-muted">
            {donate.sectionTitle}
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {donate.waysToHelp.map((way) => (
              <article key={way.title} className="flex flex-col rounded-2xl bg-white/70 p-6">
                <h2 className="text-xl font-semibold">{way.title}</h2>
                <p className="mt-3 flex-1 leading-relaxed brand-public-subtle">{way.text}</p>
                <button
                  type="button"
                  className="mt-8 self-start rounded-full brand-public-btn-primary px-4 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
                  onClick={() => window.alert(`${way.action} options are coming soon.`)}
                >
                  {way.action}
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default Donate;
