import Journey from "@/components/Journey";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6">
      {/* Hero: una promesa, un CTA. Nada más compitiendo por atención. */}
      <section className="py-16 text-center sm:py-24">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent-ink">
          Educación financiera · 15 minutos
        </p>
        <h1 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
          Aprendé a invertir <span className="text-accent">sin humo</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted">
          Un recorrido guiado en 4 pasos: los conceptos que importan, tu perfil
          de riesgo, una cartera simulada a tu medida y la checklist para elegir
          broker.
        </p>
        <a
          href="#recorrido"
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-xl bg-accent px-8 py-3 text-sm font-semibold text-white shadow-[var(--shadow-raise)] transition-all duration-150 hover:bg-accent-hover active:scale-[0.98]"
        >
          Empezar el recorrido
        </a>
        <p className="mt-6 text-xs text-muted">
          100% educativo · Sin registro · Gratis y open source
        </p>
      </section>

      <Journey />

      <p className="mb-12 mt-4 rounded-xl border border-dashed border-border bg-surface p-4 text-xs text-muted">
        ⚠️ Todo el contenido de esta página es educativo. Los retornos y
        volatilidades son supuestos ilustrativos de largo plazo y no constituyen
        asesoramiento financiero, legal ni impositivo. Antes de invertir,
        verificá la regulación de tu broker (CNV en Argentina, SEC/FINRA en
        EE.UU.) y considerá consultar a un asesor matriculado.
      </p>
    </main>
  );
}
