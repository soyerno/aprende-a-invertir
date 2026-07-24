"use client";

import { useState } from "react";
import { MODULOS } from "@/lib/inversiones";

/**
 * Módulos educativos: acordeón de apertura única (un solo foco de lectura
 * por vez = menos carga cognitiva) con progreso de lectura persistido.
 * Abrir un módulo lo marca leído (progreso dotado: el avance se regala,
 * no se pide).
 */
export default function Modulos({
  leidos,
  onLeido,
}: {
  leidos: string[];
  onLeido: (id: string) => void;
}) {
  const [abierto, setAbierto] = useState<string | null>(null);

  const toggle = (id: string) => {
    const next = abierto === id ? null : id;
    setAbierto(next);
    if (next) onLeido(next);
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs font-medium text-muted" role="status">
        {leidos.length} de {MODULOS.length} módulos leídos
        {leidos.length === MODULOS.length && " · ¡completaste la teoría! ✓"}
      </p>
      {MODULOS.map((m) => {
        const isOpen = abierto === m.id;
        const isLeido = leidos.includes(m.id);
        return (
          <article
            key={m.id}
            className={`rounded-xl border bg-surface shadow-[var(--shadow-card)] transition-colors duration-150 ${
              isOpen ? "border-accent/40" : "border-border"
            }`}
          >
            {/* h3 wraps the button (standard accessible-accordion pattern):
                a heading can't legally sit inside a <button> (phrasing
                content only), but the button can sit inside a heading. */}
            <h3>
              <button
                type="button"
                onClick={() => toggle(m.id)}
                aria-expanded={isOpen}
                className="flex min-h-11 w-full items-center gap-3 p-5 text-left"
              >
                <span
                  aria-hidden
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${
                    isLeido ? "bg-accent text-white" : "border border-border text-muted"
                  }`}
                >
                  {isLeido ? "✓" : MODULOS.indexOf(m) + 1}
                </span>
                <span className="flex-1 font-display text-base font-bold text-ink">
                  {m.titulo.replace(/^\d+ · /, "")}
                </span>
                <span
                  aria-hidden
                  className={`text-muted transition-transform duration-150 ${isOpen ? "rotate-90" : ""}`}
                >
                  ›
                </span>
              </button>
            </h3>
            {isOpen && (
              <div className="step-in px-5 pb-6 pl-14">
                <p className="max-w-2xl text-sm text-ink-soft">{m.intro}</p>
                <ul className="mt-3 flex max-w-2xl list-disc flex-col gap-2 pl-5 text-sm text-ink-soft">
                  {m.puntos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
