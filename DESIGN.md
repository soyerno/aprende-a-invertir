# Sistema de diseño — "Calma"

Sistema de diseño de **Aprende a Invertir**. El dominio (finanzas personales
para principiantes) define el objetivo: **confianza sin fricción**. La gente
abandona las apps de inversión por ansiedad y sobrecarga, no por falta de
interés. Todo lo de abajo existe para bajar esa barrera.

## Principios

1. **Una decisión por pantalla.** El recorrido muestra un paso por vez
   (divulgación progresiva). Nunca dos tareas compitiendo por atención.
2. **El progreso siempre visible.** Stepper persistente, módulos leídos,
   checklist con barra: el usuario siempre sabe dónde está y cuánto falta.
3. **Confianza por defecto.** Disclaimer visible, sin dark patterns, sin
   urgencia artificial, terminología honesta ("riesgo mínimo", nunca "sin
   riesgo").
4. **Calma visual.** Neutros cálidos, un solo acento, sombras suaves, blancos
   generosos. Nada parpadea, nada grita.
5. **Reversible siempre.** Navegación libre hacia atrás, progreso guardado,
   reset explícito. Equivocarse no cuesta nada.

## Estrategias de neuromarketing / comportamiento aplicadas

| Estrategia | Qué dice | Dónde está aplicada |
|---|---|---|
| **Carga cognitiva (Sweller)** | La memoria de trabajo es finita | Un paso por pantalla; acordeón de apertura única; máx. 3 stat-cards simultáneas |
| **Ley de Hick** | Más opciones = más parálisis | Hero con **un** CTA; un botón primario por vista; quiz de opciones cerradas |
| **Efecto Von Restorff** | Lo distinto se recuerda | El verde sólido está reservado al único CTA primario de cada vista |
| **Gradiente de meta (Hull)** | Cerca de la meta, más empuje | Stepper con checks; "4/5 módulos leídos"; barra de checklist con conteo |
| **Progreso dotado (Nunes & Drèze)** | Progreso regalado engancha | Abrir un módulo ya lo marca leído; el paso se marca hecho al avanzar |
| **Ley de Miller (chunking)** | 4±1 unidades por vez | 4 pasos, 5 módulos, 5 preguntas, checklist agrupada en 5 bloques |
| **Anclaje comparativo** | Se decide comparando, no en absoluto | Casos A/B a 10 años lado a lado con el mismo ejemplo de aporte |
| **Aversión a la pérdida (Kahneman)** | Perder duele el doble | El caso cauteloso muestra el costo de oportunidad; el de crecimiento muestra las caídas esperables — ambos lados, sin sesgo |
| **Regla pico-final** | Se recuerda el pico y el cierre | Celebración al completar checklist y card de cierre "Recorrido completo" con próximo paso concreto |
| **Ley de Fitts** | Blanco grande = acción fácil | Targets ≥ 44px en botones, opciones del quiz, filas del stepper y checkboxes |
| **Efecto de ambigüedad** | Lo incierto se evita | Cada paso dice qué vas a obtener y cuánto toma ("15 minutos", "5 preguntas") |
| **Prueba social / autoridad honesta** | Confianza por señales | Referencias verificables (CNV, SEC/FINRA, Caja de Valores) en vez de testimonios inventados |

**Línea roja:** estas técnicas se usan para *reducir fricción de aprendizaje*,
nunca para inducir decisiones de inversión. Por eso no hay countdowns, badges
de "otros ya invirtieron", ni CTAs hacia productos.

## Tokens

Fuente de verdad: `app/globals.css`. Los componentes solo usan tokens
semánticos (nunca hex sueltos).

### Color

| Token | Claro | Oscuro | Rol |
|---|---|---|---|
| `--bg` | `#fafaf7` | `#0e1411` | Fondo de página (papel cálido) |
| `--surface` | `#ffffff` | `#131b17` | Cards y superficies |
| `--surface-2` | `#f3f4ef` | `#182219` | Wells, destacados suaves |
| `--ink` | `#17201b` | `#f2f4f1` | Texto principal |
| `--ink-soft` | `#2d362f` | `#dde0dc` | Texto secundario |
| `--muted` | `#68716a` | `#92978f` | Metadatos, ejes |
| `--border` / `--border-soft` | `#e3e5dd` / `#eff0ea` | `#232c26` / `#1b231e` | Hairlines |
| `--accent` | `#008859` | `#2dd68b` | **Solo** CTA primario, progreso, foco |
| `--accent-hover` | `#00744c` | `#4be0a0` | Hover del primario |
| `--accent-ink` / `--accent-light` | `#00472b` / `#e6f4ee` | `#dcf5e7` / `#14271e` | Texto/fondo de énfasis |

El verde es el único color de marca: en finanzas codifica crecimiento y
seguridad; usarlo solo para acción y progreso mantiene su significado. Los
neutros tienen tinte verde para que el conjunto se sienta cálido y no clínico.

### Data-viz

Paleta categórica de 6 slots (`--viz-1..6`) **validada para daltonismo**
(CVD ΔE adyacente ≥ 8, floor visión normal ≥ 15) contra ambas superficies.
El orden de slots es el mecanismo de seguridad — no reordenar. Identidad
siempre con etiqueta directa además del color.

### Tipografía

| Rol | Familia | Tamaño/peso |
|---|---|---|
| Display (h1 hero) | Quicksand 700 | 36–48px |
| Títulos (h2/h3) | Quicksand 700 | 24 / 16px |
| Cuerpo | Red Hat Display 400–500 | 14–16px |
| Meta / micro | Red Hat Display 500 | 12px |
| Números alineados | + `tabular-nums` | tablas y % |

### Espaciado, radios, elevación, movimiento

- **Espaciado:** escala 4pt (Tailwind). Secciones: 40–48px; dentro de cards: 12–20px.
- **Radios:** 8px (chips) · 12px (botones, inputs) · 16px (cards) · pill (badges).
- **Sombras:** `--shadow-card` (reposo) y `--shadow-raise` (hero CTA). Nunca más de dos niveles.
- **Movimiento:** `--t-fast` 150ms (hover) · `--t-base` 250ms (entrada de paso) con `--ease` estándar. Todo respeta `prefers-reduced-motion`.

## Componentes

| Componente | Reglas |
|---|---|
| `Button` | 3 variantes. **Un `primary` por vista.** Target ≥ 44px, `active:scale-[0.98]` como feedback táctil |
| `Stepper` | Estado hecho (✓ verde) / actual (anillo) / pendiente. Siempre clickeable hacia cualquier paso |
| Cards | `surface` + `border` + `shadow-card`; borde acento solo cuando el contenido está activo |
| `Pill` | solid (ids), outline (tags), featured (destacado) |
| Inputs / sliders | `accent-color` del sistema; labels arriba, unidades visibles |
| Acordeón (`Modulos`) | Apertura única; abrir = leído; check persistente |
| Charts (`ProyeccionChart`) | Línea 2px, banda al 14%, tooltip con crosshair, tabla accesible como alternativa |

## Accesibilidad

- Contraste AA en texto; los colores de viz sub-3:1 llevan etiqueta directa o tabla.
- `:focus-visible` global (anillo acento) — toda la app es operable por teclado.
- `prefers-reduced-motion` desactiva animaciones.
- Estados nunca comunicados solo por color (check + texto + posición).
- `aria-current`, `aria-expanded`, `role="progressbar"` y `role="status"` donde corresponde.

## Anti-patrones (prohibidos)

- Dos botones primarios en la misma vista.
- Countdown, urgencia o escasez artificial.
- Mostrar los 4 pasos expandidos a la vez.
- Números de retorno sin el disclaimer al alcance.
- Color como único portador de significado.
- Bloquear la navegación hacia atrás o esconder el reset.
