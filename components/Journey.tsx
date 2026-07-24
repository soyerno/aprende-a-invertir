"use client";

import { useEffect, useState } from "react";
import {
  PERFILES,
  QUIZ,
  type CasoInversor,
  type PerfilRiesgo,
} from "@/lib/inversiones";
import Stepper, { type Step } from "./Stepper";
import Button from "./Button";
import Modulos from "./inversiones/Modulos";
import PerfilInversor from "./inversiones/PerfilInversor";
import CasosInversor from "./inversiones/CasosInversor";
import SimuladorCartera from "./inversiones/SimuladorCartera";
import BrokerChecklist from "./inversiones/BrokerChecklist";

const KEY = "aprende-invertir-journey";

const STEPS: Step[] = [
  { id: "conceptos", label: "Conceptos" },
  { id: "perfil", label: "Tu perfil" },
  { id: "simulador", label: "Simulador" },
  { id: "broker", label: "Broker" },
];

interface Progreso {
  step: number;
  done: boolean[];
  leidos: string[];
}

const INICIAL: Progreso = { step: 0, done: [false, false, false, false], leidos: [] };

/**
 * Recorrido en 4 pasos con divulgación progresiva: una sola tarea por
 * pantalla, progreso visible y persistido, navegación libre hacia atrás.
 * (Racional de diseño en DESIGN.md.)
 */
export default function Journey() {
  const [prog, setProg] = useState<Progreso>(INICIAL);
  const [asignacion, setAsignacion] = useState<Record<string, number>>({
    ...PERFILES[1].asignacion,
  });
  const [anios, setAnios] = useState(20);
  const [perfil, setPerfil] = useState<PerfilRiesgo | null>(null);
  // Lifted above `<section key={paso}>` (like `asignacion`/`anios`): the quiz
  // step remounts on every step change, so state kept inside PerfilInversor
  // itself was wiped by a simple back-and-forth in the Stepper.
  const [respuestas, setRespuestas] = useState<(number | null)[]>(
    QUIZ.map(() => null),
  );
  // True once the allocation came from an explicit choice (quiz result or a
  // preset case). Before that, the simulator is quietly showing a moderado
  // default with no indication it wasn't derived from anything the user did.
  const [personalizado, setPersonalizado] = useState(false);

  // Restaurar progreso post-hidratación (el SSR siempre pinta el paso 1).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setProg({ ...INICIAL, ...JSON.parse(raw) });
    } catch {
      /* ignore */
    }
  }, []);

  const persistir = (next: Progreso) => {
    setProg(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const irA = (step: number) => {
    persistir({ ...prog, step });
    document.getElementById("recorrido")?.scrollIntoView({ behavior: "smooth" });
  };

  const avanzar = () => {
    const done = prog.done.map((d, i) => (i === prog.step ? true : d));
    persistir({ ...prog, done, step: Math.min(prog.step + 1, STEPS.length - 1) });
    document.getElementById("recorrido")?.scrollIntoView({ behavior: "smooth" });
  };

  const marcarLeido = (id: string) => {
    if (prog.leidos.includes(id)) return;
    persistir({ ...prog, leidos: [...prog.leidos, id] });
  };

  const responder = (pregunta: number, puntos: number) => {
    setRespuestas((prev) => prev.map((r, i) => (i === pregunta ? puntos : r)));
  };

  const aplicarPerfil = (nueva: Record<string, number>, p: PerfilRiesgo) => {
    setAsignacion(nueva);
    setPerfil(p);
    setPersonalizado(true);
    avanzar();
  };

  const aplicarCaso = (caso: CasoInversor) => {
    setAsignacion({ ...caso.asignacion });
    setAnios(caso.horizonte);
    // La cartera ya no viene del quiz — sin esto el heading de abajo seguía
    // diciendo "partiste del perfil agresivo" sobre una asignación que en
    // realidad es la del caso, no la del perfil.
    setPerfil(null);
    setPersonalizado(true);
    document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" });
  };

  const completarChecklist = () => {
    persistir({ ...prog, done: prog.done.map((d, i) => (i === 3 ? true : d)) });
  };

  const HEADERS: { titulo: string; bajada: string }[] = [
    {
      titulo: "Los conceptos que importan",
      bajada:
        "Cinco módulos cortos, uno por vez. Con esto cubrís el 90% de lo que necesitás antes de poner un peso.",
    },
    {
      titulo: "Conocé tu perfil de riesgo",
      bajada:
        "Cinco preguntas para saber cuánta volatilidad tolerás de verdad. El resultado arma tu cartera de partida.",
    },
    {
      titulo: "Simulá tu cartera",
      bajada:
        "Empezá por un caso a 10 años o armá el tuyo: repartí 100% entre clases de activos y mirá riesgo y proyección.",
    },
    {
      titulo: "Elegí tu broker con checklist",
      bajada:
        "Regulación primero, costos después. Pasá cada candidato por los 17 filtros — el progreso queda guardado.",
    },
  ];

  const paso = prog.step;
  const todoListo = prog.done.every(Boolean);

  return (
    // scroll-mt clears the sticky header (h-[57px]) + sticky stepper nav
    // (~89px tall) — the old scroll-mt-16 (64px) left the target heading
    // scrolled to underneath both, confirmed live at both viewport sizes.
    <div id="recorrido" className="scroll-mt-[150px]">
      <Stepper steps={STEPS} current={paso} completed={prog.done} onSelect={irA} />

      <section key={paso} className="step-in mx-auto max-w-5xl py-10">
        <h2 className="font-display text-2xl font-bold text-ink">
          {HEADERS[paso].titulo}
        </h2>
        <p className="mt-1 mb-8 max-w-2xl text-sm text-muted">{HEADERS[paso].bajada}</p>

        {paso === 0 && <Modulos leidos={prog.leidos} onLeido={marcarLeido} />}

        {paso === 1 && (
          <div className="rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
            <PerfilInversor
              respuestas={respuestas}
              onResponder={responder}
              onAplicar={aplicarPerfil}
            />
          </div>
        )}

        {paso === 2 && (
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="mb-1 font-display text-base font-bold text-ink">
                Dos caminos a 10 años, lado a lado
              </h3>
              <p className="mb-4 max-w-2xl text-xs text-muted">
                No existe inversión &ldquo;sin riesgo&rdquo;: hasta el efectivo pierde
                contra la inflación. Compará el camino de riesgo mínimo con el de
                crecimiento y mirá qué cambia en 10 años. En un broker regulado
                argentino (una ALyC como Balanz, InvertirOnline o Bull Market)
                ambos se arman con FCI money market, bonos, CEDEARs y ETFs.
              </p>
              <CasosInversor onAplicar={aplicarCaso} />
            </div>
            <div id="simulador" className="scroll-mt-[150px]">
              <h3 className="mb-1 font-display text-base font-bold text-ink">
                Tu cartera
                {perfil && (
                  <span className="ml-2 text-sm font-medium text-muted">
                    (partiste del perfil {perfil.nombre.toLowerCase()})
                  </span>
                )}
              </h3>
              {!personalizado && (
                <p className="mb-3 text-xs text-muted">
                  Partiendo de una asignación moderada de referencia — todavía
                  no hiciste el quiz ni cargaste un caso.
                </p>
              )}
              <div className="mt-3 rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-card)]">
                <SimuladorCartera
                  asignacion={asignacion}
                  onChange={(id, v) => setAsignacion((prev) => ({ ...prev, [id]: v }))}
                  anios={anios}
                  onAniosChange={setAnios}
                />
              </div>
            </div>
          </div>
        )}

        {paso === 3 && (
          <div className="flex flex-col gap-6">
            <BrokerChecklist onComplete={completarChecklist} />
            {todoListo && (
              <div className="step-in rounded-xl border border-accent/40 bg-accent-light/60 p-6">
                <h3 className="font-display text-lg font-bold text-ink">
                  🎉 Recorrido completo
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-ink-soft">
                  Ya tenés la teoría, tu perfil, una cartera simulada y un broker
                  evaluado. El siguiente paso es real: abrí la cuenta, empezá con
                  un monto chico para probar el ciclo completo, y automatizá el
                  aporte mensual. Volvé cuando quieras a re-simular.
                </p>
              </div>
            )}
          </div>
        )}

        <div className="mt-10 flex items-center justify-between border-t border-border-soft pt-5">
          {paso > 0 ? (
            <Button variant="ghost" onClick={() => irA(paso - 1)}>
              ← {STEPS[paso - 1].label}
            </Button>
          ) : (
            <span />
          )}
          {paso < STEPS.length - 1 && (
            <Button onClick={avanzar}>Siguiente: {STEPS[paso + 1].label} →</Button>
          )}
        </div>
      </section>
    </div>
  );
}
