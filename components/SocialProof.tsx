import site from "../content/site.json";

// Блок доверия: профиль Instagram и заявление о пользе контента.
export default function SocialProof() {
  return (
    <section
      id="social-proof"
      aria-labelledby="social-title"
      className="py-12 md:py-16"
    >
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-xl border border-line bg-surface p-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:p-8">
          <div>
            <h2 id="social-title">{site.socialProof.title}</h2>
            <p className="mt-4 text-lead text-body">{site.socialProof.text}</p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-touch items-center justify-center rounded-md bg-accent px-6 py-3 text-center text-base font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
            >
              {site.socialProof.cta}
            </a>
          </div>

          <div className="rounded-lg bg-accent-soft p-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">
              Instagram
            </p>
            <p className="mt-2 text-2xl font-extrabold text-accent">
              {site.instagram.handle}
            </p>
            <p className="mt-2 text-base font-semibold text-ink">
              {site.instagram.followers} подписчиков
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
