"use client";

import { useEffect, useRef } from "react";
import site from "../content/site.json";

type TelegramStubProps = {
  name: string;
  phone: string;
  interest: string;
  onReset: () => void;
};

// Заглушка отправки: показывает, что заявка «ушла бы» в Telegram, но ничего не отправляет.
export default function TelegramStub({
  name,
  phone,
  interest,
  onReset,
}: TelegramStubProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-lg border-2 border-accent bg-surface p-5 text-body sm:p-6"
    >
      <span
        aria-hidden="true"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-2xl font-extrabold text-accent"
      >
        ✓
      </span>

      <h3
        ref={titleRef}
        tabIndex={-1}
        className="mt-4 text-2xl text-ink focus:outline-none"
      >
        Заявка уйдёт в Telegram
      </h3>

      <p className="mt-3 text-base text-body">
        Спасибо, {name}! Это демо-прототип: заявка не отправляется и не
        сохраняется. В рабочей версии она ушла бы в Telegram{" "}
        <span className="font-semibold text-ink">
          {site.contacts.telegram}
        </span>
        .
      </p>

      <dl className="mt-5 space-y-2 rounded-md border border-line bg-bg p-4 text-base">
        <div className="flex flex-wrap gap-x-2">
          <dt className="font-semibold text-muted">Имя:</dt>
          <dd className="font-bold text-ink">{name}</dd>
        </div>
        <div className="flex flex-wrap gap-x-2">
          <dt className="font-semibold text-muted">Телефон:</dt>
          <dd className="font-bold text-ink">{phone}</dd>
        </div>
        <div className="flex flex-wrap gap-x-2">
          <dt className="font-semibold text-muted">Интерес:</dt>
          <dd className="font-bold text-ink">{interest}</dd>
        </div>
      </dl>

      <p className="mt-4 text-sm text-muted">
        Если удобнее позвонить: {site.contacts.phone}
      </p>

      <button
        type="button"
        onClick={onReset}
        className="mt-5 inline-flex min-h-touch w-full items-center justify-center rounded-md border-2 border-accent px-6 py-3 text-base font-semibold text-accent transition-colors hover:bg-accent-soft sm:w-auto"
      >
        Оставить ещё одну заявку
      </button>
    </div>
  );
}
