import site from "../content/site.json";

export type Exercise = {
  id: string;
  name: string;
  technique: string;
  dosage: string;
  isDemo: boolean;
};

export type Zone = {
  id: string;
  name: string;
  description: string;
  conditions: string[];
  exercises: Exercise[];
};

// Карточка выбранной зоны: теги состояний и 5 упражнений с техникой и дозировкой.
export default function ZoneCard({ zone }: { zone: Zone }) {
  const demoLabel = site.bodyMap.demoLabel;

  return (
    <article className="rounded-lg border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h3 className="text-2xl">{zone.name}</h3>
        {zone.conditions.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Состояния">
            {zone.conditions.map((condition) => (
              <li
                key={condition}
                className="rounded-md border border-warn-border bg-warn-bg px-2.5 py-1 text-sm font-semibold text-warn-text"
              >
                {condition}
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-2 text-base text-body">{zone.description}</p>

      <ol className="mt-5 space-y-4">
        {zone.exercises.map((exercise, index) => (
          <li
            key={exercise.id}
            className="rounded-md border border-line bg-bg p-4"
          >
            <div className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-base font-bold text-accent-contrast"
              >
                {index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h4 className="text-lg">{exercise.name}</h4>
                  {exercise.isDemo && (
                    <span className="rounded border border-line bg-surface px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-muted">
                      {demoLabel}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-base text-body">
                  {exercise.technique}
                </p>
                <p className="mt-2 text-base font-bold text-accent">
                  Дозировка: {exercise.dosage}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </article>
  );
}
