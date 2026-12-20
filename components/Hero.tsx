import site from "../content/site.json";
import zones from "../content/zones.json";

// Первый экран: крупный заголовок, два CTA и краткие факты доверия.
export default function Hero() {
  const exerciseCount = zones.reduce(
    (sum, zone) => sum + zone.exercises.length,
    0,
  );

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-line bg-surface"
    >
      <div className="mx-auto w-full max-w-page px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md bg-accent-soft px-3 py-2 text-sm font-semibold text-accent">
              <span aria-hidden="true">●</span>
              {site.city}
            </p>

            <h1 id="hero-title" className="mt-5 max-w-2xl">
              {site.hero.title}
            </h1>

            <p className="mt-5 max-w-xl text-lead text-body">
              {site.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#lead-form"
                className="inline-flex min-h-touch items-center justify-center rounded-md bg-accent px-6 py-3 text-center text-base font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
              >
                {site.hero.ctaPrimary}
              </a>
              <a
                href="#body-map"
                className="inline-flex min-h-touch items-center justify-center rounded-md border-2 border-accent px-6 py-3 text-center text-base font-semibold text-accent transition-colors hover:bg-accent-soft"
              >
                {site.hero.ctaSecondary}
              </a>
            </div>

            <p className="mt-5 text-sm text-muted">{site.hero.note}</p>
          </div>

          <dl className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-lg border border-line bg-bg p-5">
              <dt className="text-sm font-semibold text-muted">Зоны работы</dt>
              <dd className="mt-1 text-3xl font-extrabold text-ink">
                {zones.length}
              </dd>
            </div>
            <div className="rounded-lg border border-line bg-bg p-5">
              <dt className="text-sm font-semibold text-muted">Упражнений</dt>
              <dd className="mt-1 text-3xl font-extrabold text-ink">
                {exerciseCount}
              </dd>
            </div>
            <div className="col-span-2 rounded-lg border border-line bg-bg p-5">
              <dt className="text-sm font-semibold text-muted">Instagram</dt>
              <dd className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-xl font-extrabold text-ink sm:text-2xl">
                  {site.instagram.handle}
                </span>
                <span className="text-base font-semibold text-accent">
                  {site.instagram.followers} подписчиков
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
