"use client";

import {
  ASSET_CLASSES,
  CASOS_10A,
  proyectar,
  type CasoInversor,
} from "@/lib/inversiones";
import Button from "@/components/Button";

const fmt = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });
const EJEMPLO = { inicial: 1000, aporte: 100 };

function retornoPonderado(asignacion: Record<string, number>): number {
  const total = Object.values(asignacion).reduce((a, b) => a + b, 0) || 1;
  return ASSET_CLASSES.reduce(
    (s, a) => s + ((asignacion[a.id] ?? 0) / total) * a.retorno,
    0,
  );
}

/**
 * Dos caminos a 10 años, lado a lado con pros/contras y resultado del
 * mismo ejemplo ($1.000 + $100/mes). Anclaje comparativo: ver ambos
 * números juntos comunica el costo de oportunidad mejor que cualquier
 * texto. Cada caso se carga en el simulador con un click.
 */
export default function CasosInversor({
  onAplicar,
}: {
  onAplicar: (caso: CasoInversor) => void;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {CASOS_10A.map((caso) => {
        const ret = retornoPonderado(caso.asignacion);
        const serie = proyectar(EJEMPLO.inicial, EJEMPLO.aporte, caso.horizonte, ret);
        const final = serie[caso.horizonte];
        const aportado = EJEMPLO.inicial + EJEMPLO.aporte * 12 * caso.horizonte;
        return (
          <article
            key={caso.id}
            className="flex flex-col rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)]"
          >
            <h3 className="font-display text-base font-bold text-ink">
              {caso.nombre}
            </h3>
            <p className="mt-1 text-sm text-muted">{caso.bajada}</p>

            <div
              className="mt-4 flex h-3 w-full gap-0.5 overflow-hidden rounded-md"
              role="img"
              aria-label={ASSET_CLASSES.filter((a) => (caso.asignacion[a.id] ?? 0) > 0)
                .map((a) => `${a.nombre} ${caso.asignacion[a.id]}%`)
                .join(", ")}
            >
              {ASSET_CLASSES.filter((a) => (caso.asignacion[a.id] ?? 0) > 0).map(
                (a) => (
                  <span
                    key={a.id}
                    className="h-full rounded-[2px]"
                    style={{
                      flexGrow: caso.asignacion[a.id],
                      flexBasis: 0,
                      background: `var(${a.colorVar})`,
                    }}
                    title={`${a.nombre}: ${caso.asignacion[a.id]}%`}
                  />
                ),
              )}
            </div>
            <p className="mt-2 text-xs text-muted">
              {ASSET_CLASSES.filter((a) => (caso.asignacion[a.id] ?? 0) > 0)
                .map(
                  (a) =>
                    `${a.nombre.replace(/ \(.*/, "").replace(/ \/.*/, "")} ${caso.asignacion[a.id]}%`,
                )
                .join(" · ")}
            </p>

            <div className="mt-4 rounded-lg bg-surface-2 p-3 text-sm">
              <p className="text-xs text-muted">
                Ejemplo: ${fmt.format(EJEMPLO.inicial)} inicial + $
                {fmt.format(EJEMPLO.aporte)}/mes durante {caso.horizonte} años
              </p>
              <p className="mt-1 font-display text-xl font-bold text-ink">
                ≈ ${fmt.format(final)}{" "}
                <span className="text-sm font-medium text-muted">
                  esperado (aportás ${fmt.format(aportado)})
                </span>
              </p>
            </div>

            <div className="mt-4 grid flex-1 gap-3 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-accent-ink">A favor</p>
                <ul className="mt-1 flex flex-col gap-1.5 text-xs text-ink-soft">
                  {caso.pros.map((p) => (
                    <li key={p} className="flex gap-1.5">
                      <span aria-hidden className="text-accent">+</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted">A tener en cuenta</p>
                <ul className="mt-1 flex flex-col gap-1.5 text-xs text-ink-soft">
                  {caso.contras.map((c) => (
                    <li key={c} className="flex gap-1.5">
                      <span aria-hidden className="text-muted">−</span>
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Button
              variant="secondary"
              onClick={() => onAplicar(caso)}
              className="mt-5 w-full"
            >
              Cargar este caso en el simulador ↓
            </Button>
          </article>
        );
      })}
    </div>
  );
}
