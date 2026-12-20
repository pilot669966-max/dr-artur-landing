"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import site from "../content/site.json";
import {
  ANKETA_LIMITS,
  calcBmi,
  classifyBmi,
  getStartVolume,
  validateAnketa,
  type AnketaErrors,
  type AnketaRaw,
  type BmiCategory,
  type StartVolume,
} from "../lib/bmi";

const EMPTY_FORM: AnketaRaw = { sex: "", age: "", heightCm: "", weightKg: "", fitness: "" };

const SEX_OPTIONS = [
  { value: "female", label: "Женский" },
  { value: "male", label: "Мужской" },
] as const;

const FITNESS_OPTIONS = [
  { value: "beginner", label: "Начинаю с нуля", hint: "Раньше почти не занимался(ась) или был(а) длительный перерыв" },
  { value: "sometimes", label: "Занимаюсь иногда", hint: "1–2 раза в неделю или нерегулярно" },
  { value: "regular", label: "Занимаюсь регулярно", hint: "Несколько раз в неделю на постоянной основе" },
] as const;

const NUMBER_FIELDS = [
  { name: "age", id: "anketa-age", label: "Возраст, лет", inputMode: "numeric", min: ANKETA_LIMITS.ageMin, max: ANKETA_LIMITS.ageMax, step: 1 },
  { name: "heightCm", id: "anketa-height", label: "Рост, см", inputMode: "decimal", min: ANKETA_LIMITS.heightMin, max: ANKETA_LIMITS.heightMax, step: 0.5 },
  { name: "weightKg", id: "anketa-weight", label: "Вес, кг", inputMode: "decimal", min: ANKETA_LIMITS.weightMin, max: ANKETA_LIMITS.weightMax, step: 0.5 },
] as const;

type Result = { bmi: number; category: BmiCategory; volume: StartVolume };

const TONE_CLASS: Record<BmiCategory["tone"], string> = {
  low: "border border-warn-border bg-warn-bg text-warn-text",
  normal: "border border-accent bg-accent-soft text-accent",
  elevated: "border border-warn-border bg-warn-bg text-warn-text",
  high: "border border-[#991b1b] bg-[#fee2e2] text-[#7f1d1d]",
};

function fieldBorder(hasError: boolean) {
  return hasError ? "border-[#991b1b]" : "border-line focus:border-accent";
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm font-semibold text-[#991b1b]">
      {message}
    </p>
  );
}

export default function Anketa() {
  const [form, setForm] = useState<AnketaRaw>(EMPTY_FORM);
  const [errors, setErrors] = useState<AnketaErrors>({});
  const [result, setResult] = useState<Result | null>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);

  const updateField = (field: keyof AnketaRaw, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { errors: nextErrors, data } = validateAnketa(form);
    setErrors(nextErrors);
    if (!data) {
      setResult(null);
      return;
    }
    const bmi = calcBmi(data.weightKg, data.heightCm);
    if (bmi === null) {
      setResult(null);
      return;
    }
    setResult({
      bmi,
      category: classifyBmi(bmi),
      volume: getStartVolume({ age: data.age, fitness: data.fitness, bmi }),
    });
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setResult(null);
  };

  return (
    <section id="anketa" aria-labelledby="anketa-title" className="py-12 md:py-16">
      <div className="mx-auto w-full max-w-page px-4 sm:px-6 lg:px-8">
        <h2 id="anketa-title">{site.anketa.title}</h2>
        <p className="mt-3 max-w-2xl text-lead text-body">{site.anketa.subtitle}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <form noValidate onSubmit={handleSubmit} className="rounded-lg border border-line bg-surface p-5 sm:p-6">
            <fieldset aria-describedby={errors.sex ? "anketa-sex-error" : undefined}>
              <legend className="text-base font-bold text-ink">Пол</legend>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {SEX_OPTIONS.map((option) => (
                  <label
                    key={option.value}
                    className={`flex min-h-touch cursor-pointer items-center gap-3 rounded-md border-2 px-4 py-3 text-base font-semibold transition-colors ${
                      form.sex === option.value
                        ? "border-accent bg-accent-soft text-accent"
                        : `bg-surface text-ink ${fieldBorder(Boolean(errors.sex))}`
                    }`}
                  >
                    <input
                      type="radio"
                      name="sex"
                      value={option.value}
                      checked={form.sex === option.value}
                      onChange={(e) => updateField("sex", e.target.value)}
                      className="h-5 w-5 shrink-0 accent-accent"
                    />
                    {option.label}
                  </label>
                ))}
              </div>
              <FieldError id="anketa-sex-error" message={errors.sex} />
            </fieldset>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {NUMBER_FIELDS.map((field) => (
                <div key={field.name}>
                  <label htmlFor={field.id} className="block text-base font-bold text-ink">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.name}
                    type="number"
                    inputMode={field.inputMode}
                    min={field.min}
                    max={field.max}
                    step={field.step}
                    value={form[field.name]}
                    onChange={(e) => updateField(field.name, e.target.value)}
                    aria-invalid={Boolean(errors[field.name])}
                    aria-describedby={errors[field.name] ? `${field.id}-error` : undefined}
                    className={`mt-1.5 min-h-touch w-full rounded-md border-2 bg-surface px-4 py-2 text-base text-ink ${fieldBorder(Boolean(errors[field.name]))}`}
                  />
                  <FieldError id={`${field.id}-error`} message={errors[field.name]} />
                </div>
              ))}
            </div>

            <fieldset className="mt-5" aria-describedby={errors.fitness ? "anketa-fitness-error" : undefined}>
              <legend className="text-base font-bold text-ink">Подготовка</legend>
              <div className="mt-2 space-y-3">
                {FITNESS_OPTIONS.map((option) => (
                  <label
                    key={option.value}
                    className={`flex min-h-touch cursor-pointer items-start gap-3 rounded-md border-2 p-3.5 transition-colors sm:p-4 ${
                      form.fitness === option.value
                        ? "border-accent bg-accent-soft"
                        : `bg-surface ${fieldBorder(Boolean(errors.fitness))}`
                    }`}
                  >
                    <input
                      type="radio"
                      name="fitness"
                      value={option.value}
                      checked={form.fitness === option.value}
                      onChange={(e) => updateField("fitness", e.target.value)}
                      className="mt-1 h-5 w-5 shrink-0 accent-accent"
                    />
                    <span>
                      <span className="block text-base font-bold text-ink">{option.label}</span>
                      <span className="mt-0.5 block text-sm text-muted">{option.hint}</span>
                    </span>
                  </label>
                ))}
              </div>
              <FieldError id="anketa-fitness-error" message={errors.fitness} />
            </fieldset>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="inline-flex min-h-touch flex-1 items-center justify-center rounded-md bg-accent px-6 py-3 text-base font-semibold text-accent-contrast transition-colors hover:bg-accent-hover"
              >
                {site.anketa.submit}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-touch items-center justify-center rounded-md border-2 border-accent px-6 py-3 text-base font-semibold text-accent transition-colors hover:bg-accent-soft"
              >
                Сбросить
              </button>
            </div>
          </form>

          <div aria-live="polite">
            {result ? (
              <div className="rounded-lg border-2 border-accent bg-surface p-5 sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-muted">Ваш индекс массы тела</p>
                <h3 ref={resultRef} tabIndex={-1} className="mt-1 text-4xl focus:outline-none">
                  {result.bmi.toFixed(1).replace(".", ",")}
                </h3>
                <p className={`mt-3 inline-block rounded-md px-3 py-1.5 text-base font-bold ${TONE_CLASS[result.category.tone]}`}>
                  {result.category.label}
                </p>

                <div className="mt-6 rounded-md border border-line bg-bg p-4 sm:p-5">
                  <p className="text-sm font-semibold uppercase tracking-wide text-muted">Стартовый объём занятий</p>
                  <h4 className="mt-1 text-xl">{result.volume.title}</h4>
                  <p className="mt-2 text-base text-body">{result.volume.description}</p>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-md bg-surface p-3">
                      <dt className="text-sm font-semibold text-muted">Частота</dt>
                      <dd className="mt-0.5 text-base font-bold text-ink">{result.volume.frequency}</dd>
                    </div>
                    <div className="rounded-md bg-surface p-3">
                      <dt className="text-sm font-semibold text-muted">Длительность</dt>
                      <dd className="mt-0.5 text-base font-bold text-ink">{result.volume.duration}</dd>
                    </div>
                  </dl>
                </div>

                <p className="mt-4 text-sm text-muted">
                  Расчёт ориентировочный и не является медицинской рекомендацией. Данные не сохраняются и никуда не отправляются.
                </p>
              </div>
            ) : (
              <div className="flex h-full min-h-[220px] items-center justify-center rounded-lg border-2 border-dashed border-line bg-surface p-6 text-center">
                <p className="max-w-sm text-base text-muted">
                  Заполните поля и нажмите «{site.anketa.submit}» — здесь появятся ваш ИМТ и рекомендуемый стартовый объём занятий.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
