# Sistema de diseño de fxavigomez.es

Fuente única de los valores visuales del sitio. Los tokens viven en `public/assets/base.css` (variables CSS en `:root`); este documento explica qué significan y cómo usarlos. Si un valor no está aquí, no se inventa: se añade primero a este documento y a `base.css`.

## Principios

- **Una sola identidad** para la portada y todas las páginas de apps. Cada app muestra sus propios colores solo dentro de su icono y sus capturas.
- **Fondos lisos.** Nada de degradados ambientales. Los únicos degradados permitidos son el del titular principal y los velos sobre fotos para que el texto se lea.
- **Imágenes reales:** fotos propias y capturas reales de las apps. Nunca fotos de stock ni imágenes de relleno.
- **Accesible por defecto:** contraste WCAG AA, foco visible, navegación con teclado y respeto a `prefers-reduced-motion`.

## Tipografía

- **Manrope** para todo, alojada en `assets/fonts/` (la CSP solo permite fuentes del propio dominio). Pesos 400, 500, 600 y 700. Sin cursivas ni pesos por encima de 700.
- **Noto Sans Thai** solo cuando la página está en tailandés (`lang="th"`), porque Manrope no tiene glifos tailandeses.
- Cifras tabulares (`.nums`) en años y estadísticas.
- Titulares con `text-wrap: balance`; párrafos con `text-wrap: pretty` y un ancho máximo de unos 65 caracteres.
- Etiquetas en minúscula normal (sentence case), no en mayúsculas espaciadas.

### Escala

| Paso | Tamaño | Interlineado | Variable |
|---|---|---|---|
| xs | 12 px | 16 px | `--fs-xs` |
| sm | 14 px | 20 px | `--fs-sm` |
| base | 16 px | 24 px | `--fs-base` |
| lg | 18 px | 28 px | `--fs-lg` |
| xl | 20 px | 28 px | `--fs-xl` |
| 2xl | 24 px | 32 px | `--fs-2xl` |
| 3xl | 30 px | 36 px | `--fs-3xl` |
| 4xl | 36 px | 40 px | `--fs-4xl` |
| 5xl | 48 px | 1 | `--fs-5xl` |
| 6xl | 60 px | 1 | `--fs-6xl` |
| 7xl | 72 px | 1 | `--fs-7xl` |
| 8xl | 96 px | 1 | `--fs-8xl` |

Los titulares fluidos usan `clamp()` solo entre dos pasos de la escala, por ejemplo `clamp(var(--fs-4xl), 5vw, var(--fs-6xl))`.

## Color

Una familia de neutros cálidos y un único acento.

| Uso | Tema oscuro | Tema claro |
|---|---|---|
| Fondo base | `#14120F` | `#F5F3EE` |
| Superficie elevada | `#1C1A16` | `#ECE9E1` |
| Superficie más alta / hover | `#26231E` | `#E3DFD5` |
| Borde | `rgba(245,243,238,.12)` | `rgba(21,19,15,.12)` |
| Texto | `#F5F3EE` | `#15130F` |
| Texto secundario | `#A8A296` | `#5E5A52` |
| Acento (rellenos, foco) | `#E39B5B` | `#E39B5B` (solo rellenos) |
| Acento como texto sobre claro | — | `#8A5626` |

- El texto sobre un relleno de acento es `#15130F`.
- Todas las combinaciones de la tabla cumplen WCAG AA; la más justa es `#8A5626` sobre `#ECE9E1` (5,0:1).

### Excepción: el capítulo de buceo

La sección de Tailandia y SSI usa un azul profundo: `#0C1B2B` de fondo, `#132538` para superficies y `#9FB7CC` para texto secundario. Es un cambio de capítulo deliberado; el acento sigue siendo `#E39B5B`. Ninguna otra sección tiene paleta propia.

### Titular principal

Degradado de texto de izquierda a derecha: `#F5F3EE` → `#A8A296` sobre oscuro, `#15130F` → `#5E5A52` sobre claro.

## Superficies

- **Sombras** teñidas hacia el fondo, con una única fuente de luz desde arriba: `--shadow-light` (`0 20px 50px rgba(20,18,15,.10)`) y `--shadow-dark` (`0 20px 60px rgba(0,0,0,.35)`).
- **Grano:** la clase `.grain` añade un ruido sutil (opacidad 0,04) a las secciones oscuras.
- **Tarjetas:** solo color de fondo, sin borde y sin sombra en reposo; la sombra aparece al pasar el ratón.

## Espaciado

0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 y 128 px (128 solo para el padding de sección en escritorio). Botones principales: 12 px vertical y 20 px horizontal.

## Radios

6, 8, 12, 16 y 24 px, y redondo completo (`--r-sm` … `--r-2xl`, `--r-full`). Tarjetas 24 px, botones y campos 12 px, chips redondos. Si una forma va dentro de otra con menos de 32 px de margen, radio interior = radio exterior − margen (solo si el resultado es mayor que 2).

## Movimiento

- Curva base `cubic-bezier(0.22, 1, 0.36, 1)` (`--ease`).
- 500 ms para movimiento (`--t-move`), 300 ms para color y opacidad (`--t-fade`), nunca menos de 200 ms.
- Apariciones al hacer scroll con la clase `.reveal`: 700 ms, una sola vez por elemento, mediante `IntersectionObserver`.
- Con `prefers-reduced-motion: reduce`, solo fundidos y sin scroll suave.
- Animar solo `transform` y `opacity` (o sus propiedades sueltas `translate` y `scale`).

### Animación ligada al scroll

Va en el bloque "Motion" de `home.css`. Salvo el vídeo de fondo del buceo, es solo CSS (`animation-timeline: scroll()` / `view()`), sin JavaScript ni librerías. Está dentro de `@supports (animation-timeline: view())`: en los navegadores que no lo soportan, la página se ve estática y completa.

| Efecto | Dónde |
|---|---|
| Barra de progreso de lectura de 2 px, en acento | Borde superior de la ventana |
| La foto de portada baja más despacio que la página y el texto se eleva y se desvanece | Portada |
| La línea de cada etapa se dibuja al llegar (en escritorio, de izquierda a derecha como una sola línea) | Historia |
| La página "se hunde": la sección se tiñe de `#0C1B2B` mientras sale, y el capítulo de buceo empieza sin corte | Historia → buceo |
| De fondo, un buceador baja de la superficie a la arena al ritmo del scroll (hacia arriba, vuelve a subir), bajo un velo azul | Buceo |
| Burbujas que suben lentamente (decorativas, `aria-hidden`) | Buceo |
| Las fotos se desplazan un poco dentro del marco, salvo el diploma | Galería |
| La línea de cada área se dibuja en acento | Tecnología |

### Vídeo de fondo del capítulo de buceo

`.dive-bg`, dentro de la sección `#ssi` de `index.html`, con sus estilos en `home.css` y su comportamiento en `app.js`. El vídeo queda fijo en pantalla mientras pasa el capítulo y no se reproduce solo: `app.js` lo mueve al punto que corresponde según lo que se ha bajado dentro de la sección. Es decorativo (`aria-hidden`), sin sonido ni controles, y solo se descarga cuando el capítulo está cerca.

- Un velo de `#0C1B2B` al 75 % mantiene el contraste AA del texto encima, y los bordes superior e inferior se funden con el color del capítulo.
- `.diving` usa `overflow: clip` y no `hidden`: con `hidden`, el vídeo dejaría de quedarse fijo.
- `app.js` descarga el vídeo entero y lo reproduce desde memoria (`blob:`), porque Cloudflare Pages no atiende descargas parciales y sin ellas el navegador no puede saltar a un punto del vídeo. Por eso la CSP de `_headers` incluye `media-src 'self' blob:`.
- Con `prefers-reduced-motion: reduce`, con el ahorro de datos activado o sin JavaScript, se ve la imagen fija `descenso-poster.webp`.

El vídeo lo generó Veo (Google) a partir de un guion; el original y el recortado están en `media-src/`, que no se sube al repositorio. Para cambiarlo, codifícalo con un fotograma clave cada dos (si no, ir hacia atrás va a saltos):

```bash
ffmpeg -i original.mp4 -an -c:v libx264 -profile:v high -preset slow -crf 28 -g 2 -keyint_min 2 -sc_threshold 0 -pix_fmt yuv420p -movflags +faststart public/assets/video/descenso.mp4
```

Además, al cargar, los elementos de la portada entran escalonados (80 ms entre ellos) y las tarjetas de proyectos aparecen una tras otra.

### Transiciones entre páginas

`base.css` activa `@view-transition` para navegar entre la portada y las páginas de apps. La cabecera se mantiene en su sitio, y el icono de la app pasa de la tarjeta de la portada a la página de la app. Para eso, cada página tiene que tener como mucho una imagen de cada icono. Lo mismo pasa con los iconos de las fichas de `proyectos/` (`app-diveprelude`, `app-taxi-assistant`, `app-taxi-zone-mapper`). Si una app nueva necesita el mismo efecto, añade su selector junto a los demás.

Con `prefers-reduced-motion: reduce` no hay ninguna de estas animaciones, ni las transiciones entre páginas.

## Componentes

| Componente | Clase | Notas |
|---|---|---|
| Botón principal | `.btn .btn--accent` (portada), `.button` (páginas de apps) | Relleno de acento; al pulsar, `scale(.98)` |
| Enlace de texto | `.text-link` | Subrayado fino; color de acento como texto en secciones claras |
| Etiqueta de sección | `.kicker` (portada), `.eyebrow` y `.section-label` (páginas de apps) | 14 px, peso 600, color de acento |
| Estado de proyecto | `.status`, `.status--live` | Cuadrado de 8 px; en acento si está publicada |
| Cabecera | `.site-header` + `.bar` | Flotante, translúcida y redondeada; en móvil, menú a pantalla completa |
| Enlace "saltar al contenido" | `.skip-link` | Obligatorio en todas las páginas |
| Capturas en una ficha | `.project-shots` | Fila de capturas reales (WebP de 400 px) en las fichas de `proyectos/`; en móvil se reducen y se juntan |
| Datos de un proyecto | `.facts` | Lista de pares término y valor (tecnología, estado, fechas) en las fichas |
| Navegación entre fichas | `.project-nav` | Vuelta a la sección de proyectos de la portada |
| Capturas de app | `.shots` + `.shot` | Capturas reales de la app, a 400 px de ancho en WebP, con marco de 4 px y radio de 24 px. Asoman por el borde inferior de la tarjeta destacada y suben al hacer scroll |

## Iconos

Ahora mismo el sitio no usa iconos de interfaz. Si se añaden: Phosphor, insertado como SVG en el propio HTML (sin fuentes de iconos ni CDN), con un único grosor de trazo.

## Lo que no se usa en este sitio

Banner de cookies (Cloudflare Web Analytics no usa cookies), tablas de precios, testimonios, logos de clientes, pantallas de carga con esqueletos y FAQ en la portada.
