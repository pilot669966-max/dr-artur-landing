import site from "../content/site.json";
import tariffs from "../content/tariffs.json";

// Два тарифа с крупной ценой-плейсхолдером и способами оплаты.
export default function Tariffs() {
  return (
    <section
      id="tariffs"
      aria-labelledby="tariffs-title"
      className="border-y border-line bg-surface py-12 md:py-16"
    >
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8">
        <h2 id="tariffs-title">{site.tariffs.title}</h2>
        <p className="mt-3 max-w-2xl text-lead text-body">
          {site.tariffs.subtitle}
        </p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {tariffs.map((tariff) => (
            <article
              key={tariff.id}
              className="flex flex-col rounded-lg border-2 border-line bg-bg p-6 md:p-7"
            >
              <h3 className="text-2xl">{tariff.name}</h3>
              <p className="mt-3 text-base text-body">{tariff.description}</p>

              <p className="mt-6 text-3xl font-extrabold text-ink">
                {tariff.price}
              </p>
              <p className="mt-1 text-sm text-muted">{tariff.priceNote}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {tariff.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-base text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-contrast"
                    >
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-base text-body">
                Оплата: {tariff.payment.join(" или ")}.
              </p>

              <a
                href="#lead-form"
                className="mt-6 inline-flex min-h-touch w-full items-center justify-center rounded-md bg-accent px-6 py-3 text-center text-base font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
              >
                {site.tariffs.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
