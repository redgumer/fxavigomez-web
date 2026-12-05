# fxavigomez.es

Web personal de Xavier Gómez: portfolio, trayectoria y páginas públicas de sus apps (información, soporte y textos legales).

- **Producción:** https://fxavigomez.es
- **Alojamiento:** Cloudflare Pages, con despliegue automático desde la rama `main`
- **Tecnología:** HTML, CSS y JavaScript sin framework ni paso de compilación, más una Cloudflare Pages Function para el formulario de contacto

> Importante: Cloudflare Pages publica la raíz de este repositorio tal cual. Todo archivo que se suba aquí (este README incluido) se puede abrir desde la web, salvo `functions/` y `_headers`. No subas notas privadas, borradores ni datos personales.

## Estructura

```
/
├── index.html                  Portada (ES, CA, EN, TH desde assets/app.js)
├── 404.html                    Página de error propia (Cloudflare la sirve sola)
├── asistente-taxista-salou/    Landing de la app + privacidad, términos y eliminación de cuenta
├── placablava/                 Landing + privacidad y condiciones en castellano
│   └── ca/                     Las mismas páginas en catalán
├── assets/
│   ├── base.css                Tokens de diseño y estilos comunes (todas las páginas)
│   ├── home.css                Estilos de la portada
│   ├── app-pages.css           Estilos de las páginas de apps y legales
│   ├── app.js                  Traducciones y comportamiento de la portada
│   ├── fonts/                  Manrope y Noto Sans Thai (WOFF2, alojadas aquí)
│   └── images/                 Fotos, iconos y logos
├── functions/
│   ├── _middleware.js          Redirige fxavigomez-web.pages.dev al dominio propio
│   └── api/contact.js          POST /api/contact: valida, comprueba Turnstile y envía con Resend
├── _headers                    Cabeceras HTTP: política de seguridad (CSP), HSTS, etc.
├── robots.txt, sitemap.xml     Indexación
├── llms.txt                    Resumen del sitio para asistentes de IA
└── docs/DESIGN.md              Sistema de diseño (colores, tipografía, espaciado, movimiento)
```

## Desarrollo local

No hace falta instalar nada. Desde la raíz del repositorio:

```bash
python3 -m http.server 8787
```

y abre http://localhost:8787. Las rutas son absolutas (`/assets/...`), así que hay que servir la raíz, no abrir los archivos con doble clic.

En local el formulario no envía mensajes: Turnstile solo funciona en los dominios autorizados y `/api/contact` necesita el entorno de Cloudflare.

## Despliegue

Cada push a `main` se publica en fxavigomez.es en unos segundos. Para cambios grandes, trabaja en una rama y abre un pull request.

### Variables de entorno (Cloudflare Pages → Settings → Variables)

| Variable | Para qué |
|---|---|
| `TURNSTILE_SECRET_KEY` | Clave secreta de Cloudflare Turnstile, verifica que el formulario lo envía una persona |
| `RESEND_API_KEY` | Clave de la API de Resend para enviar el correo |
| `CONTACT_TO` | Dirección que recibe los mensajes del formulario |
| `CONTACT_FROM` | Remitente verificado en Resend |

La clave pública de Turnstile (sitekey) está en `index.html`, en el atributo `data-sitekey` del formulario.

### Política de seguridad

`_headers` define la CSP. Si añades un recurso externo (script, imagen, fuente, iframe), hay que permitir su dominio en la directiva correspondiente o el navegador lo bloqueará. Ahora mismo se permiten: Cloudflare Turnstile, Cloudflare Web Analytics y las insignias oficiales de App Store y Google Play.

## Tareas habituales

### Cambiar o añadir un texto de la portada

Los textos de la portada están en `assets/app.js`, en el objeto `tr`, con una clave por texto y un bloque por idioma (`es`, `ca`, `en`, `th`).

1. Añade la clave a los cuatro idiomas. Si falta en alguno, se muestra la versión en castellano.
2. En `index.html`, pon el texto en castellano dentro del elemento y la clave en `data-i18n="clave"`. Para etiquetas accesibles (`aria-label`) usa `data-i18n-aria="clave"`.

Un cambio de texto no está terminado hasta que está en los cuatro idiomas.

### Añadir una app nueva

1. Copia la carpeta de una app existente (por ejemplo `placablava/`) y adapta textos, metadatos (`<title>`, descripción, `og:*`, JSON-LD) y enlaces.
2. Cada página enlaza `base.css` y `app-pages.css`, y lleva el enlace "saltar al contenido" y `<main id="main">`.
3. Añade la tarjeta en la sección de proyectos de `index.html` (y sus textos en `app.js`), el enlace en el pie de la portada, las URLs en `sitemap.xml` y la entrada en `llms.txt`.

La cabecera y el pie de las páginas de apps están repetidos en cada archivo: si cambias uno, cambia todos.

### Imágenes

- Fotos en WebP, con una versión de 800 px y otra a tamaño completo (máximo 1600 px), usando `srcset` y `sizes`.
- Iconos de apps en WebP al doble del tamaño mostrado.
- Las imágenes para redes sociales (`og:image`) en JPG o PNG, a 1200×630.

Con `cwebp` (Homebrew): `cwebp -q 80 -resize 800 0 foto.jpg -o foto-800.webp`.

## Páginas públicas

| Ruta | Contenido |
|---|---|
| `/` | Portada |
| `/asistente-taxista-salou/` | Información y soporte |
| `/asistente-taxista-salou/privacidad/` | Política de privacidad |
| `/asistente-taxista-salou/terminos/` | Condiciones del servicio |
| `/asistente-taxista-salou/eliminar-cuenta/` | Eliminación de cuenta |
| `/placablava/` · `/placablava/ca/` | Información (castellano · catalán) |
| `/placablava/privacidad/` · `/placablava/ca/privacitat/` | Privacidad |
| `/placablava/condiciones/` · `/placablava/ca/condicions/` | Condiciones de uso |

Los textos legales de Asistente Taxista Salou se migraron de las páginas antiguas de Firebase Hosting. Firebase sigue siendo infraestructura técnica de la app; fxavigomez.es es su identidad pública.
