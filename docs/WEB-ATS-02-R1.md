# WEB-ATS-02 R1 · Actualización de privacidad — expediente de revisión

**Fecha:** 31/12/2026 · **Estado:** propuesta técnica y editorial, pendiente de aceptación del propietario.  
**Rama:** `web-ats-02-r1-privacy-review-20261231` · **Producción:** sin cambios. **No realizar merge/despliegue antes de la aceptación.**

## 1. Alcance y archivos

- `public/asistente-taxista-salou/privacidad/index.html`: metadatos de descripción, fecha, bloque editorial visible de privacidad, correos, ubicación y Wear OS; renumeración de las secciones existentes.
- `public/sitemap.xml`: se actualiza exclusivamente el `lastmod` de la política de privacidad a `2026-12-31`.
- `docs/WEB-ATS-02-R1.md`: este expediente de revisión.

**No intervenidos:** política general `public/privacidad/`, términos, eliminación de cuenta, funciones, fuentes, portada, aplicaciones, Firebase, tiendas y datos personales de usuarios.

## 2. Comparación editorial

| Aspecto | Antes (11/12/2026) | Candidata R1 (31/12/2026) |
| --- | --- | --- |
| Resumen visible | Sin declaración introductoria diferenciada. | Recuadro «Tu ubicación es privada», con reserva explícita sobre paquetes anteriores y terceros. |
| Ubicación | Un apartado común y breve con referencia histórica a proximidad DEA. | Explica permisos precisos, aproximados y en segundo plano retirados de los clientes nuevos; ausencia de lectura de GPS, rastreo y envío de coordenadas del usuario; diferencia los permisos históricos. |
| Mapas y terceros | MapLibre/OpenFreeMap/MapKit, IP y navegación. | Conserva los proveedores y aclara que la IP de red y la zona visible pueden tratarse externamente; las coordenadas enviadas por «Cómo llegar» son públicas del destino, no del usuario. |
| Wear OS | Mencionado como plataforma, sin explicación de Data Layer. | Apartado propio: teléfono vinculado, snapshots, catálogo DEA, preferencias de avisos, caché temporal, frescura y cierre de sesión. |
| Correos | Sin sección dedicada a comunicaciones salientes. | Finalidades necesarias frente a comunicaciones voluntarias; bases RGPD/LSSI, condiciones de consentimiento o excepción contractual, destinatarios, CCO/individualización, baja por «BAJA», independencia de la eliminación de cuenta. |
| Apartados existentes | Firebase, TaxiData, derechos, conservación, seguridad, etc. | Conservados sin cambios sustantivos; renumerados para integrar los nuevos apartados. |
| Metadatos | Descripción genérica. | Descripción con términos de ubicación, relojes y comunicaciones; canonical intacto. |

## 3. Evidencias técnicas inspeccionadas

**Android y Wear OS (repositorio de referencia, solo lectura):**
- [Manifiesto Android](https://github.com/redgumer/TaxiSalou/blob/master/app/src/main/AndroidManifest.xml): declaraciones `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION` y `ACCESS_BACKGROUND_LOCATION` con `tools:node="remove"` en el código fuente actual.
- [Manifiesto Wear](https://github.com/redgumer/TaxiSalou/blob/master/wear/src/main/AndroidManifest.xml): retirada análoga y `standalone=false`.
- [Matriz de ubicación](https://github.com/redgumer/TaxiSalou/blob/master/docs/location-free-cross-platform-matrix-2026-12.md): distingue candidatos y paquetes antiguos de Wear 34/37, con advertencia de verificar las pistas.
- [Implementación Wear](https://github.com/redgumer/TaxiSalou/blob/master/docs/Wear/IMPLEMENTATION.md): teléfono como fuente operativa, Data Layer, caché, preferencias, avisos y límite de frescura.
- [WearSnapshotStore](https://github.com/redgumer/TaxiSalou/blob/master/wear/src/main/java/com/taxisalou/app/wear/sync/WearSnapshotStore.kt): al recibir cierre de sesión escribe `signed_out` y preserva `alertPreferences`; el catálogo público DEA tiene almacenamiento separado.
- [WearSnapshotPublisher](https://github.com/redgumer/TaxiSalou/blob/master/app/src/main/java/com/taxisalou/app/wear/WearSnapshotPublisher.kt): publica vuelos, trenes, farmacia, mercadillos y preferencias; catálogo público separado.
- [Borrador Data Safety](https://github.com/redgumer/TaxiSalou/blob/master/docs/data_safety_draft.md): advertencias sobre identificadores Firebase y declaraciones Play.

**iOS/iPadOS (referencia solo lectura):**
- [Privacidad iOS](https://github.com/redgumer/TaxiSalouMac/blob/main/docs/app-store/PRIVACY.md): decisión de no localizar al usuario; distingue tratamiento externo de IP y verificación pendiente de App Privacy.
- [Manifest PrivacyInfo.xcprivacy](https://github.com/redgumer/TaxiSalouMac/blob/main/TaxiSalouMac/PrivacyInfo.xcprivacy): declara identificador, nombre, correo y soporte, sin tracking propio; no equivale por sí solo al Privacy Report del binario distribuido.
- [Info.plist](https://github.com/redgumer/TaxiSalouMac/blob/main/TaxiSalouMac/Info.plist): modos de background y callback OAuth.
- [Script de control iOS](https://github.com/redgumer/TaxiSalouMac/blob/main/tooling/scripts/check_ios_no_user_location.sh): verificación de uso de APIs de ubicación en código.

**Reserva esencial:** la inspección del repositorio no verifica el APK/AAB final de cada pista, el IPA de App Store, sus dependencias transitivas ni las respuestas en las consolas. El estado de producción iPhone/iPad y el estado pendiente Android/Wear son los facilitados por el propietario; no se han corroborado las consolas en esta intervención.

## 4. Normativa y fuentes externas

- [RGPD (UE) 2016/679](https://eur-lex.europa.eu/eli/reg/2016/679/oj/spa): arts. 5, 6, 7, 13 y 21.
- [LO 3/2018](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673): art. 11, transparencia.
- [Ley 34/2002](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758): arts. 21 y 22, comunicaciones por correo y baja.
- [AEPD: publicidad no deseada](https://www.aepd.es/areas-de-actuacion/publicidad-no-deseada), [bases de legitimación](https://www.aepd.es/preguntas-frecuentes/2-tus-obligaciones-como-responsable-del-tratamiento/5-bases-legitimadoras-del-tratamiento/FAQ-0214-cuales-son-las-bases-de-legitimacion-para-el-tratamiento-de-datos), [oposición](https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos/derecho-de-oposicion).
- [OpenFreeMap Privacy Policy](https://openfreemap.org/privacy/), revisada 30/12/2026: peticiones contienen IP y área visible; logs de acceso sin IP por defecto, pero posibles logs de error e incidentes con IP y procesamiento por CDN.
- [Firebase Privacy](https://firebase.google.com/support/privacy): autenticación e identificadores técnicos de proveedores.

**Criterio jurídico aplicado:** comunicaciones promocionales por email exigen autorización previa o todos los requisitos de la excepción contractual estricta del art. 21.2 LSSI, además de base del RGPD. El registro no implica consentimiento; publicar una política no lo crea. La baja ha de ser sencilla y gratuita. 

## 5. Obligaciones pendientes de comunicaciones por correo

1. **Antes de realizar campañas informativas que no sean estrictamente necesarias:** confirmar y documentar finalidad, base RGPD, relación contractual previa cuando se invoque, compatibilidad del mensaje con la excepción del art. 21.2 LSSI o consentimiento granular demostrable.
2. **Recogida de direcciones:** informar en ese momento del uso voluntario del email, diferenciarlo del acceso a la app, y habilitar oposición en la recogida cuando se pretenda usar la excepción comercial.
3. **Gestión de bajas:** diseñar un procedimiento operativo fiable para atender `BAJA` y el email de soporte, registrar exclusivamente la dirección o clave imprescindible de exclusión y su fecha, aplicar la exclusión a futuras campañas y comprobarlo antes de cada envío. No se ha verificado un backend de listas de exclusión ni un opt-in de marketing; no se implementan aquí.
4. **Protección de destinatarios:** preferir mensajes individualizados o CCO en envíos manuales; comprobar el proveedor efectivo y sus contratos/transferencias antes de redactar su nombre en la política.
5. **No confundir categorías:** una novedad, un anuncio de nuevas funciones o una newsletter puede ser promoción aunque sea gratuita o relacionada con la aplicación. La cancelación voluntaria no debe causar pérdida de acceso ni eliminación de cuenta.
6. **No reutilizar emails sin base:** ni un aviso de privacidad nuevo ni la existencia previa de una cuenta acredita consentimiento retroactivo.

## 6. Revisión de tiendas y mecanismos pendientes

- **Google Play:** revisar la declaración de permisos de ubicación según TODOS los artefactos distribuidos por pista (especialmente Wear históricos) y la sección Data Safety, incluyendo identificadores Firebase, IP/proveedores y exclusión de permisos en nuevas versiones. Tras retirar cada versión antigua, conciliar declaraciones. No cambiar Console en este encargo.
- **App Store Connect:** comparar el formulario App Privacy con el binario iOS 1.3 build 8 y el informe de privacidad de sus SDKs, incluido Google Sign-In con declaración de coarse location. Revisar si la actualización de la política necesita que el formulario se corrija. No asumir que `PrivacyInfo.xcprivacy` equivale a toda la ficha de tienda.
- **App/backend:** se requiere un mecanismo auditable de consentimiento u oposición y de exclusión para campañas voluntarias si se pretende realizarlas. No ha sido acreditado en la aplicación o backend; no está implementado aquí.

## 7. Validaciones y límites

- Verificación estructural de la fuente: 16 secciones numeradas consecutivas, un `h1`, un `main`, enlace «Saltar al contenido», IDs únicos, bloque editorial titulado y canonical sin cambios.
- La política mantiene enlaces internos a la portada, términos y eliminación. Las páginas `funciones/` y `fuentes/` se inspeccionaron para coherencia sin modificaciones.
- No se añaden scripts, cookies, analítica, servicios de terceros ni permisos.
- CSS añadido solo dentro de la página de privacidad, con relleno fluido y ajuste de `640px`. Se mantiene el diseño global.
- Actualización única de `lastmod` del sitemap; no se alteran otros URLs.
- **Pendiente de comprobación en navegador con recursos reales:** W3C validator, contrastes instrumentados, pruebas de teclado de extremo a extremo, capturas fieles móvil/escritorio y ausencia de desbordamiento en todas las anchuras. No dar por ejecutadas esas pruebas si no constan capturas y resultados reales.
- **Previsualización de referencia:** se generaron capturas **ilustrativas** en Chromium (móvil de 390 px y escritorio de 1440 px) y una maqueta HTML local con los primeros apartados. Las capturas son de una recreación visual, **no** de una compilación fiel de la rama ni de Cloudflare; en esa maqueta no se observó desbordamiento horizontal en ninguno de los dos anchos. Para comprobar el CSS y el HTML reales queda pendiente servir `public/` desde un checkout y repetir las capturas.
- **Contraste calculado en el nuevo bloque:** texto `#15130F` sobre `#F3F8F4`, **17,27:1**; acento `#8A5626` sobre `#F3F8F4`, **5,68:1** (contraste de color, no auditoría integral de accesibilidad).
- **Vista previa real de Cloudflare:** no creada ni desplegada. Requiere revisión de la rama antes de aceptación; no desplegar en Cloudflare Pages.

## 8. Condición de aceptación

La aceptación de este texto **no autoriza** envío de mensajes, modificación de configuración de Firebase, cambios en las tiendas ni despliegue. Hacer revisión editorial/legal de la excepción contractual y de los mecanismos reales de baja; confirmar la comparación de versiones/artefactos; efectuar validación visual y técnica reproducible de la rama; solicitar aceptación expresa antes de merge.
