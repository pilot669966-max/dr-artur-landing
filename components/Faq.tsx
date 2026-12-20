import faq from "../content/faq.json";
import site from "../content/site.json";

// FAQ на нативных <details> — работает без JS и удобно нажимается пальцем.
export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="border-y border-line bg-surface py-12 md:py-16"
    >
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8">
        <h2 id="faq-title">{site.faq.title}</h2>

        <div className="mt-8 divide-y divide-line rounded-lg border border-line bg-surface">
          {faq.items.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-lg font-bold text-ink hover:bg-accent-soft [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl leading-none text-accent transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-base text-body">{item.answer}</p>
            </details>
          ))}
        </div>

        <aside
          role="note"
          aria-label="Дисклеймер"
          className="mt-8 rounded-md border-2 border-warn-border bg-warn-bg p-5 text-base font-medium text-warn-text"
        >
          {faq.disclaimer}
        </aside>
      </div>
    </section>
  );
}
