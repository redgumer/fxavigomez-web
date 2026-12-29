# WEB-ATS-01 R1 · Funcionalidades y fuentes de Asistente Taxista Salou

La revisión está en la rama local `feature/web-ats-01-r1`, a partir de `c7e1df78f736fa67d562fdc47a0549823130bb7c`. Las rutas de producción quedan previstas para después de la aceptación del propietario. La vista local se sirve con `python3 scripts/serve.py 8793`.

| Página | Vista previa local | URL prevista |
|---|---|---|
| Funcionalidades | [Revisar](http://127.0.0.1:8793/asistente-taxista-salou/funciones/) | [Ruta de funcionalidades](https://fxavigomez.es/asistente-taxista-salou/funciones/) |
| Fuentes | [Revisar](http://127.0.0.1:8793/asistente-taxista-salou/fuentes/) | [Ruta de fuentes](https://fxavigomez.es/asistente-taxista-salou/fuentes/) |
| Inicio de la app | [Revisar los accesos](http://127.0.0.1:8793/asistente-taxista-salou/) | [Inicio de la app](https://fxavigomez.es/asistente-taxista-salou/) |

## Inventario de fuentes

Comprobación del 29 de diciembre de 2026. Los 18 destinos operativos enlazados devolvieron HTTP 200 directamente y se contrastó el tema del destino. La ordenanza municipal es un PDF y se comprobó su contenido. Validar una referencia web acredita el destino y el tema de ese enlace. La fecha, cobertura, frecuencia de actualización y autorización de reutilización de cada conjunto de datos requieren su propia evidencia.

| Información | Destino verificado | Alcance de la fuente |
|---|---|---|
| Agenda | [Ayuntamiento de Salou, agenda en catalán](https://www.salou.cat/ca/agenda) | Calendario municipal y fichas publicadas. El contenido en la ficha puede cambiar. |
| Directorio de farmacias | [Ayuntamiento de Salou, Las farmacias](https://www.salou.cat/es/la-ciudad-por-temas/medio-ambiente-playas-y-salud/equipamientos-de-salud/las-farmacias) | Directorio municipal. El horario comercial se confirma con cada establecimiento. |
| Farmacias de guardia | [COFT, guardias de la provincia](https://www.coft.cat/font/guardies.php) | Selector de localidades. Se consulta Salou para el turno correspondiente. La referencia web es independiente del calendario incluido en el binario. |
| DEA | [Ayuntamiento de Salou, mapa municipal](https://www.salou.cat/ca/la-ciutat-per-temes/medi-ambient-platges-i-salut/equipaments-de-salut/salou-ciutat-cardioprotegida) | Emplazamientos públicos orientativos. |
| Centros médicos | [Ayuntamiento de Salou, hospitales y centros médicos](https://www.salou.cat/ca/la-ciutat-per-temes/medi-ambient-platges-i-salut/equipaments-de-salut/hospitals-i-centres-medics) | Referencia municipal de contraste de centros. Queda por documentar la procedencia individual de las demás filas del catálogo. |
| Trenes | [Rodalies](https://rodalies.gencat.cat/es/horaris) y [Renfe](https://www.renfe.com/es/es/viajar/informacion-util/horarios) | Consultas de horarios de los operadores. |
| Horario de base y tiempo real | [Renfe Data, GTFS de Cercanías](https://data.renfe.com/dataset/horarios-cercanias/resource/6f1523c6-a9e3-48e3-9ace-bb107a762be6) y [Renfe Data, actualizaciones de viajes](https://data.renfe.com/dataset/647fff62-b0a3-487c-a296-23508f79aa5b/resource/6e33c62e-0d84-420c-9ab1-54940c0f8aae) | Recursos distintos para horarios programados y actualizaciones operativas. La disponibilidad de incidencias depende de la cobertura y vigencia del feed. |
| Vuelos de Reus | [Aena, Infovuelos](https://www.aena.es/es/infovuelos.html) | Consulta por aeropuerto. Las franjas estimadas de recogida pertenecen a la aplicación. |
| PortAventura | [PortAventura World, horarios y calendario](https://www.portaventuraworld.com/horarios-calendario) | Fechas y horas según el parque y la temporada. |
| Aquopolis | [Aquopolis Costa Dorada, horarios de apertura](https://costa-dorada.aquopolis.es/precios-y-horarios/horarios-de-apertura) | Calendario informativo y avisos del parque. |
| Mercadillos | [Ayuntamiento de Reus, Mercat dels Marxants](https://www.reus.cat/node/20949) | Referencia municipal de Reus. Queda por cotejar cada mercadillo fuera de Reus con su ayuntamiento. |
| Tarifas urbanas | [Ordenanza del servicio urbano de taxi](https://seu.salou.cat/siac/Tablon_ver_doc.aspx?fichero=3560&id=3236) y [acuerdo de actualización de 2026](https://www.salou.cat/ca/noticies/salou-aprova-diversos-acords-plenaris-en-la-primera-sessio-de-lany) | Marco municipal y noticia del Pleno. Queda por acreditar el cuadro completo de importes vigentes y sus suplementos. |
| Cartografía | [OpenFreeMap](https://openfreemap.org/), [atribución y licencia de OpenStreetMap](https://www.openstreetmap.org/copyright) y [Mapas de Apple](https://www.apple.com/es/maps/) | Cartografía de las plataformas y condiciones de atribución. |
| Destinos y otros calendarios | Referencia por destino o calendario pendiente | El catálogo de destinos y los calendarios complementarios requieren procedencia acreditada por elemento antes de añadir enlaces concretos. Los cálculos propios y TaxiData se documentan aparte de las fuentes externas. |

### Enlace pendiente de comprobación directa

La [agenda municipal en español](https://www.salou.cat/es/agenda) aparece indexada como agenda. Las solicitudes directas acabaron en `/acl_users/credentials_cookie_auth/require_login`. La versión enlazada desde la web es la [agenda oficial en catalán](https://www.salou.cat/ca/agenda), que sí entregó el calendario directamente. Volver a probar el enlace español desde una sesión sin autenticar antes de utilizarlo.

Los enlaces existentes de App Store y Google Play devolvieron HTTP 200 con las fichas de Asistente Taxista Salou. Los enlaces sociales heredados devolvieron HTTP 200. YouTube añadió parámetros al redirigir y mostró el canal de Xavier Gómez.

## Imágenes y alcance por plataforma

- La cabecera comercial de taxi y VTC es la imagen `Header/TaxiSalou-Taxi-VTC-Header.png` del material Apple con aprobación visual de Xavi. El SHA-256 del original coincide con el inventario comercial. La web utiliza derivados WebP de 640 y 1280 px, sin metadatos de origen.
- La galería rotulada iPhone reutiliza las imágenes de Inicio y Trenes ya públicas en el sitio. El gráfico nuevo de Google Play, las capturas de simulador y las propuestas comerciales pendientes de aceptación quedan fuera de la entrega.
- Android móvil y tablets compatibles, iPhone, iPad y Wear OS tienen descripciones propias. El contenido distingue la disponibilidad según versión y permisos. Los nombres de las consultas y las capacidades se contrastaron con el material comercial, la ficha pública y las implementaciones integradas Android/Wear OS e iOS/iPadOS. El código integrado por sí solo no acredita la distribución de una versión concreta.
- Para incorporar capturas de Android, reusar la estructura de galería con un encabezado propio de plataforma después de la aceptación de los archivos. Comprobar procedencia, versión representada, ausencia de datos personales, alt, tamaño y peso. Conservar los originales y los paquetes comerciales fuera de `public/`.

## Validaciones

- HTML5, jerarquía, canónicas, metadescripciones, Open Graph, JSON-LD y sitemap comprobados. Los tres textos legales coinciden byte a byte con la rama base.
- Chrome a 320, 390, 820 y 1440 px, con los estilos servidos y sin desbordamiento horizontal ni errores de consola o de carga.
- Comprobadas 25 rutas internas y anclas distintas de las páginas revisadas. Verificados el salto al contenido y el acceso por teclado a la navegación de sección.
- axe-core no detectó incidencias automáticas de nivel WCAG A o AA en ambas páginas nuevas a 390 y 1440 px. La revisión incluyó contraste, textos alternativos y nombres accesibles.
- La carga inicial medida en Chrome para las páginas nuevas estuvo entre 75 y 251 KiB con la caché desactivada según el ancho. Las imágenes de galería se cargan de forma diferida. La disponibilidad en redes y dispositivos reales puede variar.
- No se detectaron enlaces a ZIP, expedientes, rutas privadas ni credenciales en las páginas revisadas.

## Mantenimiento propuesto

Revisar los enlaces y los destinos antes de cada publicación web o cambio importante de versión. Hacer una revisión adicional al cambiar el año de guardias y tarifas y al comenzar la temporada de los parques. Confirmar destino final, tema, disponibilidad en sesión pública y alcance temporal. Actualizar los accesos de tienda, la disponibilidad por plataforma y las capturas con la versión que se puede obtener en ese momento.

Mantener en el expediente de cada fuente la fecha de verificación, documento o recurso original, versión cubierta, licencia o autorización cuando proceda, transformaciones y comportamiento si el origen falla. Los enlaces públicos sirven para consultar al proveedor. Cualquier cambio de importación, caché o reutilización de los datos corresponde al proyecto de la aplicación.
