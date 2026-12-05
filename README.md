# fxavigomez.es

Web personal de Xavier Gómez: portfolio, trayectoria y páginas públicas de sus apps (información, soporte y textos legales).

- **Producción:** https://fxavigomez.es
- **Alojamiento:** Cloudflare Pages, con despliegue automático desde la rama `main`
- **Tecnología:** HTML, CSS y JavaScript sin framework ni paso de compilación, más una Cloudflare Pages Function para el formulario de contacto

> Importante: Cloudflare Pages publica solo la carpeta `public/`, tal cual. Todo lo que pongas ahí se puede abrir desde la web. La documentación, este README y cualquier nota van fuera de `public/`.

## Estructura

```
/
├── public/                         Todo lo que se publica en fxavigomez.es
│   ├── index.html                  Portada (ES, CA, EN, TH)
│   ├── 404.html                    Página de error propia (Cloudflare la sirve sola)
│   ├── privacidad/                 Política de privacidad de la web (formulario, anti-bots, estadística)
│   ├── asistente-taxista-salou/    Landing de la app + privacidad, términos y eliminación de cuenta
│   ├── placablava/                 Landing + privacidad y condiciones en castellano
│   │   └── ca/                     Las mismas páginas en catalán
│   ├── proyectos/                  Fichas de los proyectos sin página propia de app
│   │   ├── diveprelude/            App de buceo (en desarrollo), con versión en inglés en en/
│   │   ├── taxi-assistant/
│   │   ├── taxi-zone-mapper/
│   │   └── cuestionarioapp/
│   ├── assets/
│   │   ├── base.css                Tokens de diseño y estilos comunes, incluido el pie de página
│   │   ├── home.css                Estilos de la portada
│   │   ├── app-pages.css           Estilos de las páginas de apps y legales
│   │   ├── i18n.js                 Textos de la portada en los cuatro idiomas
│   │   ├── app.js                  Comportamiento de la portada (idioma, menú, formulario…)
│   │   ├── fonts/                  Manrope y Noto Sans Thai (WOFF2)
│   │   ├── video/                  Vídeo de fondo del capítulo de buceo y su imagen fija
│   │   └── images/                 Fotos, iconos, logos e insignias de las tiendas
│   ├── _headers                    Cabeceras HTTP: política de seguridad (CSP), HSTS, etc.
│   ├── robots.txt, sitemap.xml     Indexación
│   └── llms.txt                    Resumen del sitio para asistentes de IA
├── functions/                      Cloudflare Pages Functions (no se publican como archivos)
│   ├── _middleware.js              Redirige fxavigomez-web.pages.dev al dominio propio
│   └── api/contact.js              POST /api/contact: valida, comprueba Turnstile y envía con Resend
├── docs/DESIGN.md                  Sistema de diseño (colores, tipografía, espaciado, movimiento)
├── media-src/                      Originales de vídeo (no se suben al repositorio, ver .gitignore)
├── scripts/version-assets.py      Pone la versión (?v=) a los enlaces de CSS y JS
├── scripts/serve.py               Servidor local como Cloudflare (cabeceras, 404, descargas parciales)
└── README.md
```

## Desarrollo local

No hace falta instalar nada. Desde la raíz del repositorio:

```bash
python3 -m http.server 8787 --directory public
```

y abre http://localhost:8787. Las rutas son absolutas (`/assets/...`), así que hay que servir la carpeta `public/`, no abrir los archivos con doble clic. Este servidor no aplica `_headers` ni admite descargas parciales, así que no detecta problemas de la política de seguridad y el vídeo de fondo del buceo no avanza con el scroll. Para probar eso, usa `python3 scripts/serve.py 8788`, que aplica `_headers`, sirve la página 404 y admite descargas parciales como Cloudflare.

En local el formulario no envía mensajes: Turnstile solo funciona en los dominios autorizados y `/api/contact` necesita el entorno de Cloudflare.

## Despliegue

Cada push a `main` se publica en fxavigomez.es en unos segundos. Para cambios grandes, trabaja en una rama y abre un pull request.

Configuración del proyecto en Cloudflare Pages (Settings → Builds & deployments):

| Opción | Valor |
|---|---|
| Rama de producción | `main` |
| Comando de compilación | ninguno |
| Directorio de salida | `public` |
| Directorio raíz | el del repositorio (vacío) |

`functions/` tiene que quedarse en la raíz del repositorio, no dentro de `public/`.

### Variables de entorno (Cloudflare Pages → Settings → Variables)

| Variable | Para qué |
|---|---|
| `TURNSTILE_SECRET_KEY` | Clave secreta de Cloudflare Turnstile, verifica que el formulario lo envía una persona |
| `RESEND_API_KEY` | Clave de la API de Resend para enviar el correo |
| `CONTACT_TO` | Dirección que recibe los mensajes del formulario |
| `CONTACT_FROM` | Remitente verificado en Resend |

La clave pública de Turnstile (sitekey) está en `index.html`, en el atributo `data-sitekey` del formulario.

### Política de seguridad

`_headers` define la CSP. Si añades un recurso externo (script, imagen, fuente, iframe), hay que permitir su dominio en la directiva correspondiente o el navegador lo bloqueará. Ahora mismo solo se permiten Cloudflare Turnstile y Cloudflare Web Analytics; todo lo demás (fuentes, imágenes, insignias de las tiendas, el vídeo) se sirve desde el propio dominio. El vídeo de fondo del buceo se reproduce desde memoria, por eso `media-src` permite también `blob:`. Los estilos solo pueden venir de archivos CSS: no uses `style="..."` ni bloques `<style>` en el HTML.

## Tareas habituales

### Después de cambiar un CSS o un JS

Cloudflare indica a los navegadores que guarden los archivos de `assets/` durante horas. Para que los visitantes reciban la versión nueva justo después de publicar, los enlaces llevan una versión calculada a partir del contenido del archivo (`/assets/home.css?v=d473073df8`). Antes de hacer commit, ejecuta:

```bash
python3 scripts/version-assets.py
```

Actualiza solo los enlaces de los archivos que han cambiado, en todas las páginas. Si lo olvidas, nada se rompe, pero quien ya haya visitado la web puede ver los estilos antiguos durante unas horas.

### Cambiar o añadir un texto de la portada

Los textos de la portada están en `public/assets/i18n.js`, con una clave por texto y un bloque por idioma (`es`, `ca`, `en`, `th`).

1. Añade la clave a los cuatro idiomas. Si falta en alguno, se muestra la versión en castellano.
2. En `public/index.html`, pon el texto en castellano dentro del elemento y la clave en `data-i18n="clave"`. Para etiquetas accesibles (`aria-label`) usa `data-i18n-aria="clave"`.

Un cambio de texto no está terminado hasta que está en los cuatro idiomas.

### Añadir una app nueva

1. Copia la carpeta de una app existente (por ejemplo `public/placablava/`) y adapta textos, metadatos (`<title>`, descripción, `og:*`, JSON-LD) y enlaces.
2. Cada página enlaza `base.css` y `app-pages.css`, y lleva el enlace "saltar al contenido" y `<main id="main">`.
3. Añade la tarjeta en la sección de proyectos de `index.html` (y sus textos en `i18n.js`), el enlace en el pie de página, las URLs en `sitemap.xml` y la entrada en `llms.txt`.

### Añadir la ficha de un proyecto

Para un proyecto que todavía no tiene web propia (en desarrollo, de uso personal o de la universidad), copia una carpeta de `public/proyectos/` y adapta el contenido. La ficha cuenta qué es, por qué existe, cómo está hecha (bloque `.facts`) y en qué estado está, con capturas reales si las hay (`.project-shots`). Usa datos sacados del propio repositorio del proyecto: no inventes cifras ni funciones. Después, enlázala desde su tarjeta de la portada (`data-i18n="projectLink"`), el pie de página, `sitemap.xml` y `llms.txt`. Si el icono del proyecto tiene que viajar de la tarjeta a la ficha, añade su selector de `view-transition-name` en `base.css`.

La cabecera y el pie de página están repetidos en cada HTML (17 archivos). Si cambias uno, cambia todos: por ejemplo, un enlace nuevo en el pie va en la portada, en las 10 páginas de apps, en las 4 fichas de `proyectos/`, en `privacidad/` y en `404.html`.

### Imágenes

- Fotos en WebP, con una versión de 800 px y otra a tamaño completo (máximo 1600 px), usando `srcset` y `sizes`.
- Iconos de apps en WebP al doble del tamaño mostrado.
- Las imágenes para redes sociales (`og:image`) en JPG o PNG, a 1200×630. Cada app tiene la suya (`og-asistente-taxista-salou.jpg`, `og-placablava.jpg`, `og-placablava-ca.jpg` y `og-diveprelude.jpg`), compartida por todas sus páginas, y lo mismo cada ficha de `proyectos/` (`og-taxi-assistant.jpg`, `og-taxi-zone-mapper.jpg`, `og-cuestionarioapp.jpg`). Se generan a partir de una página HTML de 1200×630 con el mismo estilo de la web, capturada con Chrome sin interfaz:

  ```bash
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 --screenshot=og.png plantilla.html
  sips -s format jpeg -s formatOptions 82 og.png --out og.jpg
  ```

### Datos estructurados (Google)

Cada página lleva JSON-LD en el `<head>`: la portada, `Person` y `WebSite`; las páginas principales de las apps, `MobileApplication` (con enlaces a las tiendas, capturas y precio, si está publicada); y todas las páginas interiores, `BreadcrumbList` (Inicio › App › Página). Si cambias el nombre, la descripción o las tiendas de una app, actualiza también su JSON-LD. Para comprobarlo: https://search.google.com/test/rich-results

Con `cwebp` (Homebrew): `cwebp -q 80 -resize 800 0 foto.jpg -o foto-800.webp`.

### Privacidad

`/privacidad/` describe lo que hace de verdad la web: el formulario reenvía el mensaje por correo (Resend) sin guardarlo, Turnstile verifica que es una persona y Cloudflare Web Analytics cuenta visitas sin cookies. Si añades algo que trate datos (cookies, un boletín, otro servicio externo), actualiza esa página y su fecha antes de publicarlo. El aviso corto junto al formulario está en `i18n.js` (`privacy` y `privacyLink`).

## Páginas públicas

| Ruta | Contenido |
|---|---|
| `/` | Portada |
| `/privacidad/` | Política de privacidad de la web |
| `/asistente-taxista-salou/` | Información y soporte |
| `/asistente-taxista-salou/privacidad/` | Política de privacidad |
| `/asistente-taxista-salou/terminos/` | Condiciones del servicio |
| `/asistente-taxista-salou/eliminar-cuenta/` | Eliminación de cuenta |
| `/placablava/` · `/placablava/ca/` | Información (castellano · catalán) |
| `/placablava/privacidad/` · `/placablava/ca/privacitat/` | Privacidad |
| `/placablava/condiciones/` · `/placablava/ca/condicions/` | Condiciones de uso |
| `/proyectos/diveprelude/` · `/proyectos/diveprelude/en/` | Ficha de DivePrelude (castellano · inglés) |
| `/proyectos/taxi-assistant/` · `/proyectos/taxi-zone-mapper/` · `/proyectos/cuestionarioapp/` | Fichas del resto de proyectos |

Los textos legales de Asistente Taxista Salou se migraron de las páginas antiguas de Firebase Hosting. Firebase sigue siendo infraestructura técnica de la app; fxavigomez.es es su identidad pública.
