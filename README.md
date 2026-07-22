# Aprende a Invertir

App educativa interactiva para aprender a invertir y diversificar. Un
**recorrido guiado en 4 pasos** (un paso por pantalla, progreso persistido):

1. **Conceptos** — 5 módulos con seguimiento de lectura: la base antes de
   invertir, diversificación, cómo elegir y contratar un broker, mantenimiento
   de la cartera y errores comunes.
2. **Quiz de perfil de riesgo** — 5 preguntas → conservador / moderado /
   agresivo; el resultado arma la cartera de partida del simulador.
3. **Simulador de cartera** — dos casos comparados a 10 años (riesgo mínimo
   vs. crecimiento, con pros y contras) cargables como preset, más la cartera
   propia: 6 clases de activos, retorno/riesgo ponderados y proyección
   compuesta hasta 40 años (escenarios, tooltip, tabla accesible).
4. **Checklist de broker** — 17 filtros en 5 grupos (regulación, costos,
   productos, operativa, impuestos), con progreso persistido en `localStorage`.

El sistema de diseño (tokens, componentes y las estrategias de
comportamiento/neuromarketing aplicadas para bajar la carga cognitiva) está
documentado en [`DESIGN.md`](DESIGN.md).

> ⚠️ Todo el contenido es educativo, con supuestos ilustrativos. No es
> asesoramiento financiero.

## Stack

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript. Sin backend:
todo corre en el cliente y la página se prerenderiza estática. Tema
claro/oscuro/auto persistido. Paleta de gráficos de 6 colores validada para
daltonismo (CVD ΔE adyacente ≥ 8) en ambos temas.

## Desarrollo

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # build de producción
pnpm typecheck  # tsc --noEmit
```

## Deploy en Vercel

1. En [vercel.com/new](https://vercel.com/new), importá este repo
   (`soyerno/aprende-a-invertir`).
2. Framework preset: Next.js (autodetectado). Deploy.

Cada push a `main` redeploya automáticamente.

## Origen

Extraída de la sección `/inversiones` de
[`soyerno/bitacora`](https://github.com/soyerno/bitacora)
([spec](https://github.com/soyerno/bitacora/blob/main/openspec/specs/inversiones.md) ·
[tests](https://github.com/soyerno/bitacora/blob/main/tests/specs/inversiones.test.js) —
la lógica de `lib/inversiones.ts` está testeada allá).
