"use client";

export interface Step {
  id: string;
  label: string;
}

/**
 * Navegación del recorrido: 4 pasos con estado hecho/actual/pendiente.
 * Gradiente de meta (goal gradient): ver el progreso empuja a completar.
 * Siempre navegable hacia atrás — el usuario nunca queda encerrado.
 */
export default function Stepper({
  steps,
  current,
  completed,
  onSelect,
}: {
  steps: Step[];
  current: number;
  completed: boolean[];
  onSelect: (index: number) => void;
}) {
  return (
    <nav aria-label="Pasos del recorrido" className="sticky top-[57px] z-[5] -mx-6 border-b border-border-soft bg-bg/90 px-6 py-3 backdrop-blur">
      <ol className="mx-auto flex max-w-3xl items-center gap-1 sm:gap-2">
        {steps.map((s, i) => {
          const isDone = completed[i];
          const isCurrent = i === current;
          return (
            <li key={s.id} className="flex min-w-0 flex-1 items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={s.label}
                className={`flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-lg px-1 py-1.5 transition-colors duration-150 sm:justify-start sm:px-2 ${
                  isCurrent ? "bg-accent-light" : "hover:bg-surface-2"
                }`}
              >
                <span
                  aria-hidden
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold transition-colors duration-150 ${
                    isDone
                      ? "bg-accent text-white"
                      : isCurrent
                        ? "border-2 border-accent text-accent-ink"
                        : "border border-border text-muted"
                  }`}
                >
                  {isDone ? "✓" : i + 1}
                </span>
                <span
                  className={`hidden truncate text-xs sm:block ${
                    isCurrent ? "font-semibold text-accent-ink" : "text-muted"
                  }`}
                >
                  {s.label}
                </span>
              </button>
              {i < steps.length - 1 && (
                <span
                  aria-hidden
                  className={`h-px w-2 shrink-0 sm:w-4 ${isDone ? "bg-accent" : "bg-border"}`}
                />
              )}
            </li>
          );
        })}
      </ol>
      <p className="mx-auto mt-1 max-w-3xl text-xs text-muted sm:hidden">
        Paso {current + 1} de {steps.length}: {steps[current].label}
      </p>
    </nav>
  );
}
