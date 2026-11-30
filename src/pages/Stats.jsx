import { Link } from "react-router-dom";
import PublicNav from "../components/PublicNav.jsx";
import { brandCopy } from "../brand";

function Stats() {
  const { stats } = brandCopy;

  return (
    <main className="min-h-screen brand-public-page px-5 py-6 sm:px-10 lg:px-16">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl flex-col">
        <PublicNav />
        <section className="grid flex-1 items-center gap-12 py-20 lg:grid-cols-[1.05fr_.95fr]">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.18em] brand-public-muted">
              {stats.eyebrow}
            </p>
            <h1 className="text-5xl font-semibold leading-[.95] tracking-[-.07em] sm:text-7xl">
              {stats.title}{" "}
              <span className="block brand-accent-text">{stats.titleHighlight}</span>
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed brand-public-subtle">
              {stats.description}
            </p>
          </div>
          <div className="rounded-3xl brand-public-dark-card p-6 shadow-2xl sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[.16em] brand-accent-lime-text">
              {stats.whatWeMeasure}
            </p>
            <div className="mt-8 grid gap-7 sm:grid-cols-3 lg:grid-cols-1">
              {stats.metrics.map(({ label, value }) => (
                <div key={label} className="border-t border-white/15 pt-4">
                  <p className="text-2xl font-semibold">{label}</p>
                  <p className="mt-1 text-sm brand-public-light-muted">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="border-t border-black/10 py-12">
          <div className="grid gap-6 md:grid-cols-3">
            {stats.actionTypes.map((action) => (
              <article key={action.number} className="rounded-2xl bg-white/60 p-6">
                <p className="text-sm font-bold brand-accent-text">{action.number}</p>
                <h2 className="mt-8 text-xl font-semibold">{action.title}</h2>
                <p className="mt-3 leading-relaxed brand-public-subtle">{action.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-relaxed brand-public-subtle">
              {stats.footer}
            </p>
            <Link
              to="/donate"
              className="rounded-full brand-public-btn-primary px-5 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
            >
              {stats.cta}
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Stats;
