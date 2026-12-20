import site from "../content/site.json";

// Футер: контакты-плейсхолдеры, Instagram и пометка про прототип.
export default function Footer() {
  return (
    <footer className="bg-footer py-10 text-slate-100">
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-xl font-extrabold text-white">{site.brand}</p>
            <p className="mt-2 text-base text-slate-200">{site.city}</p>
            <p className="mt-4 text-sm text-slate-300">{site.footer.note}</p>
          </div>

          <div>
            <h2 className="text-lg text-white">Контакты</h2>
            <ul className="mt-4 space-y-2 text-base text-slate-100">
              <li>
                Телефон:{" "}
                <span className="font-semibold">{site.contacts.phone}</span>
              </li>
              <li>
                Адрес:{" "}
                <span className="font-semibold">{site.contacts.address}</span>
              </li>
              <li>
                Instagram:{" "}
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-touch items-center font-semibold text-white underline decoration-2 underline-offset-4 hover:text-accent-soft"
                >
                  {site.instagram.handle}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
