"use client";

import { useState, type FormEvent } from "react";
import site from "../content/site.json";
import tariffs from "../content/tariffs.json";
import zones from "../content/zones.json";
import TelegramStub from "./TelegramStub";

type LeadValues = {
  name: string;
  phone: string;
  interest: string;
};

type LeadErrors = Partial<Record<keyof LeadValues, string>>;

const EMPTY_LEAD: LeadValues = { name: "", phone: "", interest: "" };

const INTEREST_OPTIONS = [
  ...tariffs.map((tariff) => tariff.name),
  ...zones.map((zone) => `Комплекс упражнений: ${zone.name}`),
  "Пока не определился(ась)",
];

function validateLead(values: LeadValues): LeadErrors {
  const errors: LeadErrors = {};
  const name = values.name.trim();

  if (name.length < 2) {
    errors.name = "Укажите имя (не менее 2 букв).";
  }

  const phone = values.phone.trim();
  const digits = phone.replace(/\D/g, "");
  if (phone === "") {
    errors.phone = "Укажите телефон.";
  } else if (!/^[+\d\s()-]+$/.test(phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Проверьте номер: от 7 до 15 цифр, можно с + и пробелами.";
  }

  if (values.interest === "") {
    errors.interest = "Выберите, что вас интересует.";
  }

  return errors;
}

export default function LeadForm() {
  const [values, setValues] = useState<LeadValues>(EMPTY_LEAD);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [submitted, setSubmitted] = useState<LeadValues | null>(null);

  const updateField = (field: keyof LeadValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateLead(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted({
      name: values.name.trim(),
      phone: values.phone.trim(),
      interest: values.interest,
    });
  };

  const handleReset = () => {
    setValues(EMPTY_LEAD);
    setErrors({});
    setSubmitted(null);
  };

  const fieldBorder = (hasError: boolean) =>
    hasError ? "border-[#991b1b]" : "border-line focus:border-accent";

  return (
    <section
      id="lead-form"
      aria-labelledby="lead-form-title"
      className="bg-accent py-12 text-white md:py-16"
    >
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <h2 id="lead-form-title" className="text-white">
              {site.leadForm.title}
            </h2>
            <p className="mt-4 max-w-md text-lead text-slate-100">
              {site.leadForm.subtitle}
            </p>
            <p className="mt-4 max-w-md text-base text-slate-200">
              Телефон для связи:{" "}
              <span className="font-bold text-white">{site.contacts.phone}</span>
            </p>
            <p className="mt-2 text-sm text-slate-200">
              Нажимая «{site.leadForm.submit}», вы соглашаетесь на обработку
              данных. В прототипе они не сохраняются.
            </p>
          </div>

          <div>
            {submitted ? (
              <TelegramStub
                name={submitted.name}
                phone={submitted.phone}
                interest={submitted.interest}
                onReset={handleReset}
              />
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="rounded-lg bg-surface p-5 text-body shadow-sm sm:p-6"
              >
                <div>
                  <label htmlFor="lead-name" className="block text-base font-bold text-ink">
                    Имя
                  </label>
                  <input
                    id="lead-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "lead-name-error" : undefined}
                    placeholder="Как к вам обращаться"
                    className={`mt-1.5 min-h-touch w-full rounded-md border-2 bg-surface px-4 py-2 text-base text-ink placeholder:text-muted ${fieldBorder(Boolean(errors.name))}`}
                  />
                  {errors.name && (
                    <p id="lead-name-error" role="alert" className="mt-1.5 text-sm font-semibold text-[#991b1b]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="mt-4">
                  <label htmlFor="lead-phone" className="block text-base font-bold text-ink">
                    Телефон
                  </label>
                  <input
                    id="lead-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "lead-phone-error" : undefined}
                    placeholder="+375 (29) 000-00-00"
                    className={`mt-1.5 min-h-touch w-full rounded-md border-2 bg-surface px-4 py-2 text-base text-ink placeholder:text-muted ${fieldBorder(Boolean(errors.phone))}`}
                  />
                  {errors.phone && (
                    <p id="lead-phone-error" role="alert" className="mt-1.5 text-sm font-semibold text-[#991b1b]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="mt-4">
                  <label htmlFor="lead-interest" className="block text-base font-bold text-ink">
                    Что вас интересует?
                  </label>
                  <select
                    id="lead-interest"
                    name="interest"
                    value={values.interest}
                    onChange={(e) => updateField("interest", e.target.value)}
                    aria-invalid={Boolean(errors.interest)}
                    aria-describedby={errors.interest ? "lead-interest-error" : undefined}
                    className={`mt-1.5 min-h-touch w-full rounded-md border-2 bg-surface px-4 py-2 text-base text-ink ${fieldBorder(Boolean(errors.interest))}`}
                  >
                    <option value="">Выберите вариант</option>
                    {INTEREST_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.interest && (
                    <p id="lead-interest-error" role="alert" className="mt-1.5 text-sm font-semibold text-[#991b1b]">
                      {errors.interest}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex min-h-touch w-full items-center justify-center rounded-md bg-accent px-6 py-3 text-base font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
                >
                  {site.leadForm.submit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
