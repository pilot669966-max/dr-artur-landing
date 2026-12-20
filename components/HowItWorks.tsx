import site from "../content/site.json";

// Пошаговый сценарий: как клиент проходит путь от выбора зоны до заявки.
export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="py-12 md:py-16"
    >
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8">
        <h2 id="how-title">{site.howItWorks.title}</h2>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.howItWorks.steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-lg border border-line bg-surface p-5 sm:flex-col"
            >
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-accent text-xl font-extrabold text-accent-contrast"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg">{step.title}</h3>
                <p className="mt-2 text-base text-body">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
