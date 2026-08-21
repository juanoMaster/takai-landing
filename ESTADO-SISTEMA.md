# ESTADO-SISTEMA — Takai Landing

> Fuente de verdad de `www.takai.cl`. Leer antes de editar y actualizar antes del commit final.

## Última actualización

2026-08-21 (auditoría completa: bugs, accesibilidad, seguridad y purga de datos duplicados)

## Propósito y alcance

Takai.cl es una landing comercial B2B dirigida exclusivamente a dueños de cabañas en Chile. Presenta el sistema de reservas y deriva la incorporación a WhatsApp o a `https://reservas.takai.cl/registro`.

La landing no contiene lógica de reservas ni es un portal para turistas. El panel, el registro y las páginas de los alojamientos viven en `owner-dashboard`. El directorio B2C, el agente IA y la agencia IA son productos separados y no se venden como funciones de Takai.cl.

## Modelo comercial publicado

Todos los montos están en pesos chilenos (CLP).

### Activación — pago único al incorporarse

| Cabañas | Precio |
|---|---:|
| 1 a 3 | $99.000 |
| 4 a 7 | $150.000 |
| 8 a 10 | $250.000 |
| Más de 11 | A cotizar |

### Anualidad — se cobra solo entre diciembre y marzo

| Cabañas | Precio |
|---|---:|
| 1 a 3 | $250.000 |
| 4 a 7 | $370.000 |
| 8 a 10 | $550.000 |
| Más de 11 | A cotizar |

Mensaje obligatorio junto a las tablas: **“De abril a noviembre no paga nada.”**

Takai cobra cero comisión por reserva. No se publican planes alternativos, equivalencias por mes ni cobros por reserva.

## Funciones que sí se comunican

- Página propia de reservas, lista en horas, con opción de dominio propio.
- Huéspedes que revisan disponibilidad y envían solicitudes a cualquier hora.
- Calendario que aparta las fechas al ingresar la solicitud.
- El dueño revisa y siempre confirma o rechaza la reserva.
- Panel autoadministrable: precios, fotos, bloqueos y reservas manuales.
- Precios por temporada.
- Anticipo por transferencia directa al propietario.
- Mercado Pago opcional para propietarios que ya lo tengan habilitado.

No se prometen respuestas automáticas por WhatsApp, aparición en Google, directorio turístico, sincronización iCal, integración SII, testimonios no verificados ni cifras de resultados.

## Estructura publicada

1. Hero B2B con WhatsApp y registro en línea.
2. Problema: consultas perdidas y fechas duplicadas.
3. Cómo funciona en tres pasos.
4. Casos reales y capturas del producto.
5. Funciones incluidas.
6. Tablas de activación y anualidad.
7. Alta en línea (`#registro`): el dueño puede inscribirse solo.
8. Preguntas frecuentes.
9. CTA final y footer legal.

El CTA principal es WhatsApp `+56 9 5523 0900`; el secundario es el registro en línea. El antiguo programa de partners está desactivado y `/afiliados` redirige permanentemente a `/`.

### Alta self-service visible

El registro autónomo en `https://reservas.takai.cl/registro` es una opción destacada y no un enlace secundario. Aparece en seis puntos, todos con `target="_blank"` y `rel="noopener noreferrer"`:

1. Navegación de escritorio: enlace «Regístrate» hacia `#registro`.
2. Hero: botón `Regístrate en línea` junto al de WhatsApp, más una línea que aclara que puede hacerlo solo y a cualquier hora.
3. Precios: botón junto a «Consultar por WhatsApp».
4. Sección `#registro`: banda oscura dedicada, con botón cobre y una tarjeta que anticipa los cuatro pasos reales del formulario.
5. CTA final y menú móvil (botón propio bajo el de WhatsApp; también en la navegación `noscript`).
6. Footer, bloque Contacto.

La sección declara que la página no se publica sola: Takai revisa los datos y la cuenta bancaria antes de activarla, que es el comportamiento real del alta (`tenants.active=false` hasta la aprobación).

### Aviso de nuevo registro

Cuando un potencial cliente envía el formulario, `owner-dashboard` (`app/api/registro/route.ts`) llama a `sendAlertEmail` y despacha por Resend un correo `[TAKAI ALERTA] Nueva solicitud de alta: <negocio>` desde `notificaciones@takai.cl` hacia `contacto@takai.cl`. La landing no implementa ese aviso ni recolecta datos: solo deriva al formulario.

**El aviso está confirmado funcionando.** Prueba de punta a punta ejecutada el 2026-08-11 con autorización de Juan: el alta respondió 200, calculó la activación en $99.000 para el tramo «1 a 3 cabañas» y creó tenant, cabaña, acceso, suscripción y cobro sin errores de runtime. Los registros de prueba fueron eliminados después. La entrega quedó verificada en la bandeja de `contacto@takai.cl`.

Infraestructura de correo verificada el 2026-08-11 desde DNS: MX de `takai.cl` en Zoho, SPF `v=spf1 include:zohomail.com ~all`, subdominio `send.takai.cl` con SPF de Amazon SES, DKIM `resend._domainkey.takai.cl` y DMARC `p=none` publicados.

Nota metodológica: ausencia de filas `signup_submitted` en `audit_log` **no** prueba ausencia de uso. Las limpiezas de pruebas borran también la auditoría; contrastar siempre contra la bandeja de alertas.

## Stack vigente

- Next.js 16.3.0, App Router. Sin `next.config`: no hace falta ninguna opción fuera del default.
- React y React DOM 19.2.8.
- TypeScript 5.9 en modo estricto.
- Estilos propios: clases semánticas `tk-` y CSS como strings en `app/styles/*.ts`, inyectado desde el layout. Tailwind no se usa.
- Fuentes autoalojadas con `next/font/google`: Fraunces, Archivo e IBM Plex Mono.
- Imágenes procesadas con Sharp; capturas visibles en WebP y banner social en JPEG.
- Vercel Analytics, sin píxeles publicitarios ni chats de terceros.
- Deploy automático de Vercel al pushear `main`.

## Arquitectura

```text
app/
  layout.tsx              fuentes, metadata, JSON-LD, marca data-js y estilos globales
  page.tsx                landing y FAQPage JSON-LD
  not-found.tsx           404 accesible
  robots.ts               robots.txt
  sitemap.ts              sitemap.xml de rutas indexables
  afiliados/page.tsx      redirect permanente a home
  blog/
    page.tsx              índice
    [slug]/page.tsx       artículos SSG, metadata y BlogPosting JSON-LD
  terminos/page.tsx       términos vigentes
  privacidad/page.tsx     privacidad y marco legal vigente
  components/             Nav, Footer, Reveal, FAQ y botón WhatsApp
  styles/
    base.ts               tokens de paleta, reset y accesibilidad global
    shell.ts              navegación, footer y componentes compartidos
    home.ts               landing responsive
    editorial.ts          blog y páginas legales
    noscript.ts           degradación usable y accesible sin JavaScript
lib/articles.ts           cinco artículos del blog
lib/commercial.ts         fuente única de precios y mensajes comerciales
lib/site.ts               fuente única de dominio, WhatsApp, correo, registro y redes
lib/json-ld.ts            serializador seguro de JSON-LD
public/                   logos, iconos, banner OG e imágenes optimizadas
scripts/                  generación de assets e iconos, y validación de estilos
vercel.json               CSP y headers de seguridad
```

### Fuentes únicas de dato

Nada de lo que se repite en varias páginas se escribe a mano dos veces:

- `lib/commercial.ts` — precios y mensajes comerciales. Los consumen home, términos y blog. Ya no queda ningún monto escrito a mano fuera de este archivo.
- `lib/site.ts` — `SITE_URL`, `SITE_LAST_UPDATED`, correo de contacto, número de WhatsApp (en formato E.164 y en formato visible), enlaces `wa.me` con su mensaje, URL de registro y redes. Antes vivían duplicados en ocho archivos.
- `lib/json-ld.ts` — `serializeJsonLd`, usado por los tres bloques JSON-LD del sitio.

Al agregar una página nueva, importar de ahí en vez de copiar el literal.

## SEO, accesibilidad y rendimiento

- `<html lang="es-CL">`, coherente con `locale: es_CL` y el `inLanguage` del JSON-LD.
- Canonical, Open Graph y Twitter por home, blog, artículos y páginas legales.
- Banner estático `og-takai.jpg` de 1200×630.
- Iconos cuadrados propios: `favicon-32.png`, `favicon-192.png` y `apple-touch-icon.png` de 180×180, generados con Sharp sobre fondo `--tk-noche`.
- JSON-LD de Organization, WebSite, Service, FAQPage y BlogPosting, todos serializados con escape de `<`, U+2028 y U+2029.
- `robots.txt` y `sitemap.xml`; `/afiliados` no se indexa en el sitemap.
- Fechas del blog formateadas en UTC y `dateModified` actualizado.
- Skip link operativo y con transferencia de foco en todas las páginas, foco visible, menú móvil con Escape y trampa de foco completa, acordeón con `details`/`summary` nativos y FAB fuera del tabulador cuando está oculto.
- La navegación, el contenido animado y las preguntas frecuentes siguen siendo utilizables sin JavaScript.
- Contraste WCAG AA verificado en toda la paleta, incluidos los estados hover.
- El H1 del hero no depende de hidratación para ser visible.
- Solo Fraunces y Archivo se precargan; IBM Plex Mono se difiere.
- Imágenes con `sizes` y dimensiones intrínsecas reales.
- Sin desborde horizontal a 320, 375, 414, 768, 1024, 1280 y 1440 px.
- CSP con `object-src 'none'`, `frame-src 'none'`, HSTS, `frame-ancestors 'none'`, `nosniff`, COOP `same-origin` y política de permisos restrictiva.
- Auditoría npm de producción y completa: cero vulnerabilidades al 2026-08-21.

## Legal

- A la fecha rige en Chile la Ley N° 19.628.
- La Ley N° 21.719 entra en vigor el 1 de diciembre de 2026.
- Términos y privacidad reflejan pagos directos, confirmación del dueño y los proveedores reales del flujo de reservas.

## Decisiones permanentes

- Año de fundación en footer: © 2025.
- SII/facturación electrónica: no implementar ni prometer.
- Importación iCal: descartada.
- No publicar estadísticas ni testimonios sin verificación y autorización.
- No cambiar precios ni modelo comercial sin instrucción explícita de Juan.
- No presentar productos separados como funciones de la landing.

## Memoria y gobierno del repositorio

- `AGENTS.md` contiene las reglas permanentes y el contrato comercial que debe respetar cualquier agente.
- `ESTADO-SISTEMA.md` es la única memoria operativa mutable y registra estado, riesgos y pendientes reales.
- `CLAUDE.md` es solo un puntero de compatibilidad hacia los dos archivos anteriores; no duplica reglas ni precios.

## Auditoría del 2026-08-21

Revisión completa del sitio: código, estilos, accesibilidad, seguridad, SEO y enlaces. Todo lo encontrado quedó corregido en la misma pasada.

### Fallos corregidos

1. **La página podía quedar en blanco si el JavaScript cargaba pero se rompía.** Las 28 secciones animadas parten en `opacity: 0` y solo se muestran cuando un `IntersectionObserver` les agrega la clase. El bloque `<noscript>` no cubría el caso real y más probable: JavaScript habilitado pero el bundle caído por un proxy, un bloqueador o un chunk que no llega. El estado oculto ahora vive detrás de `:where([data-js=on])` y un script mínimo en el `<head>` pone esa marca. Sin la marca, todo el contenido se ve. `:where()` deja la especificidad en 0,1,0 para que la regla de `prefers-reduced-motion` siga ganando; `<html>` lleva `suppressHydrationWarning` porque el atributo se agrega antes de la hidratación.
2. **Dos fallos de contraste WCAG AA en la sección `#registro`**, que se coló al crearla y no heredó el arreglo que ya tenía `.tk-features`. El eyebrow cobre claro sobre fondo tinta daba 3.99:1 (mínimo 4.5:1) y el hover del botón contorneado bajaba al mismo valor. El eyebrow pasa a crema profunda (11.6:1) y el hover conserva el texto crema cambiando solo el borde.
3. **El foco se escapaba del menú móvil.** Si el foco quedaba fuera de la trampa —por ejemplo al hacer clic en una zona vacía del panel—, `indexOf` devolvía −1 y un Tab hacia adelante saltaba al skip link y seguía por la página tapada. El caso hacia atrás ya estaba cubierto por accidente; ahora los dos son explícitos.
4. **JSON-LD sin escapar en el layout y en la home.** Solo el blog usaba un serializador seguro. Los datos de hoy son inocuos, pero cualquier texto futuro con `</script`, U+2028 o U+2029 habría cerrado la etiqueta antes de tiempo. El serializador se centralizó en `lib/json-ld.ts` y lo usan los tres bloques.
5. **Precios escritos a mano en un artículo del blog.** La guía 2026 repetía los montos de activación en texto plano en vez de leerlos de `lib/commercial.ts`: al primer cambio de tarifa habría quedado un precio viejo publicado.
6. **Favicon deformado y sin icono para iOS.** El favicon era `takai-logo.png`, de 166×128: al no ser cuadrado, el navegador lo aplastaba en cada pestaña, y no existía `apple-touch-icon`. `scripts/generate-assets.mjs` ahora genera tres iconos cuadrados con Sharp.
7. **Hover invisible en el botón cobre del blog.** `.tk-editorial-button-copper:hover` declaraba exactamente el mismo fondo que el estado normal. Se señala con un halo cobre; aclarar el fondo habría bajado el contraste a 4.31:1.
8. **Dimensiones intrínsecas falsas.** Las tres apariciones del halcón declaraban 687×400 cuando el archivo es de 256×149, y los `sizes` del footer y del cierre pedían una imagen más chica que la mostrada.

### Riesgos de divergencia cerrados

- El número de WhatsApp, el dominio, el correo, la URL de registro y las redes estaban copiados en ocho archivos. Ahora salen de `lib/site.ts`.
- `app/styles/home.ts` traía los colores de marca como hex literales mientras el resto del sitio usaba las variables `--tk-*`: cambiar la paleta habría partido el sitio en dos esquemas. Se convirtieron los 76 hex y los dos `cubic-bezier` a variables, sin cambio visual.
- La fecha del sitemap estaba escrita a mano dentro de `sitemap.ts`. Ahora es `SITE_LAST_UPDATED` en `lib/site.ts`.
- Se eliminaron los tokens muertos `--tk-humo`, `--font-serif` y `--font-sans`, y se agregó `--tk-wa-deep` para el verde del aviso de reserva.

### Endurecimiento de seguridad

`vercel.json` suma `Cross-Origin-Opener-Policy: same-origin`, `X-Permitted-Cross-Domain-Policies: none`, `frame-src 'none'` en la CSP y una `Permissions-Policy` ampliada que además desactiva `browsing-topics` e `interest-cohort`, coherente con lo que declara la política de privacidad.

`script-src` mantiene `'unsafe-inline'`: el App Router necesita scripts inline para el payload RSC y pasar a nonces obligaría a renderizar en cada request, perdiendo el prerender estático. El sitio no tiene formularios, no recibe entrada de usuario y no lee ninguna variable de entorno, así que la superficie real de XSS es nula.

### Limpieza

- Se eliminó `public/ia/`, un directorio vacío y sin versionar que sobraba de la marca `ia.takai.cl`. Esa marca vive en otro proyecto de Vercel.
- La memoria persistente del asistente quedó corregida: afirmaba que este repo manejaba también la agencia, y arrastraba como abiertos dos problemas de `owner-dashboard` que ya están resueltos.

### Revisado y descartado a propósito

- **Next 16.3.2 está disponible y no se subió.** Sus arreglos son de rutas catch-all, workers de Turbopack con asset prefix y caché remota de Turborepo: nada de eso lo usa este sitio, y no trae parches de seguridad. `npm audit` da cero en 16.3.0. Subir una versión fijada a mano sin beneficio era el camino más riesgoso.
- **`@types/node` 26 y TypeScript 7 son saltos mayores** y no se tocaron.
- **`Access-Control-Allow-Origin: *`** lo agrega Vercel a los assets estáticos. Es superficie innecesaria pero inofensiva —no hay contenido privado, cookies ni sesiones— y sobrescribirlo arriesga romper las peticiones RSC.

### Qué se verificó y cómo

Con peticiones reales contra producción, no por lectura de código:

| Destino | Resultado |
|---|---|
| `/`, `/blog`, `/terminos`, `/privacidad`, los cinco artículos, `robots.txt`, `sitemap.xml` | 200 |
| `/afiliados` | 308 a `/` |
| `https://takai.cl` | 308 a `https://www.takai.cl/` |
| Ruta inexistente | 404 |
| `reservas.takai.cl/registro` | 200 |
| Las tres páginas de casos reales | 200, y el `<title>` trae el nombre de cada negocio |
| `wa.me/56955230900` | 302 al destino oficial de WhatsApp |
| Instagram `takai.ia` y Facebook | 200 |

En local, sobre el build de producción: `npx tsc --noEmit`, `npm run build`, `npm run check:styles`, `npm audit` y `npm audit --omit=dev` pasan sin errores ni advertencias. Las seis rutas devuelven el canonical, el `robots`, el `lang` y el JSON-LD esperados; los 28 elementos animados se comportan bien en los tres estados de la marca `data-js`; ningún `target="_blank"` queda sin `rel="noopener"`; ninguna imagen queda sin `alt`; y no hay desborde horizontal en 21 combinaciones de ruta por ancho.

**Lo que no se pudo verificar en local:** el pane del navegador de este entorno está oculto y no compone frames, así que no corren `requestAnimationFrame` ni los callbacks de `IntersectionObserver` y no se pueden tomar capturas. La animación de entrada y el foco inicial del menú móvil dependen de ambos y quedaron sin ejercitar; su código no cambió, solo el selector CSS que los gobierna, y ese selector sí quedó comprobado en sus tres estados. La hidratación, el foco por teclado, Escape y la trampa de foco sí se probaron y funcionan. Conviene una mirada visual en el deploy.

## Pendientes

No quedan fallos conocidos dentro del código de esta landing. Siguen abiertas dos acciones externas o de observabilidad:

1. GitHub Support debe completar la eliminación de vistas cacheadas del historial saneado. Ticket abierto: `#4654270`.
2. Falta medir Core Web Vitals reales con Lighthouse o datos de campo. No se inventaron valores de LCP, CLS ni INP.

## Hallazgos en `owner-dashboard` (fuera del alcance de este repo)

De los cuatro problemas detectados el 2026-08-11 al probar el alta, **dos ya están resueltos**, comprobado en vivo el 2026-08-21:

- Un slug inexistente responde 404 de verdad; ya no hay soft-404.
- `reservas.takai.cl/robots.txt` sirve un robots real en `text/plain`, con `Disallow` de `/api/`, `/admin`, `/dashboard/` y otras rutas privadas.

Quedan dos sin volver a verificar desde el 2026-08-11, así que no deben darse por vigentes sin probarlos de nuevo: un tenant con `active=false` exponía el nombre del negocio en su página pública, y `sendAlertEmail` se tragaba los errores en silencio.

## Configuración de dominios vigente

Todo bajo los nameservers de Vercel, dominio registrado con un tercero:

| Host | Proyecto | Estado |
|---|---|---|
| `www.takai.cl` | `takai-landing` | producción |
| `takai.cl` | `takai-landing` | 308 → www |
| `reservas.takai.cl`, `panel.takai.cl`, `*.takai.cl` | `owner-dashboard` | producción |
| `ag.takai.cl`, `*.ag.takai.cl` | `takai-agent-web` | producción |
| `ia.takai.cl` | `ia-takai-agencia` | producción |

El comodín `*.takai.cl` apunta a `owner-dashboard`: cualquier subdominio nuevo debe declararse explícitamente antes de que el comodín lo absorba.

El redirect del apex es **308** y se configura desde Vercel → proyecto `takai-landing` → Domains → fila `takai.cl` → Edit. No es configurable desde este repositorio.

## Remediación histórica de privacidad

Juan autorizó la reescritura el 2026-08-11. Se ejecutó `git-filter-repo` 2.47 con `--sensitive-data-removal` para retirar `public/imagenes/reserva-resumen.png` de todo el historial y se publicó el resultado con force-push protegido por lease:

- 61 de 66 commits fueron reescritos; primer commit cambiado reportado: `afc788844ccbb3443ff4fdb3cd3d44170c7c0579`.
- `main` remoto pasó de `e1656e1e8bb277d0a393fbe2da70212e1d7ea9e2` a `af67f2660a71dd0064425c7425ab4cf404686c36`.
- Cero pull requests, forks o tags afectados; Git LFS no estaba en uso.
- La ruta y el blob sensible ya no existen en ninguna referencia ni objeto local del clon saneado, y la URL publicada de la captura responde 404.

GitHub Support recibió el ticket `#4654270`. Cualquier clon previo no controlado debe descartarse y clonarse de nuevo; no debe fusionar la historia antigua con `main`.

La limpieza local irreversible fue autorizada por Juan y ejecutada el 2026-08-11 con `git reflog expire --expire=now --all` y `git gc --prune=now`. No queda ninguna acción local de purga.

También se retiró de Vercel una `RESEND_API_KEY` huérfana del endpoint de contacto eliminado: esta landing no lee ninguna variable de entorno.

## Historial reciente

- 2026-08-21: auditoría completa del sitio. Se cerró el modo de falla que dejaba la página en blanco si el JavaScript se rompía; dos fallos de contraste AA en `#registro`; el escape del foco en el menú móvil; el JSON-LD sin escapar; los precios escritos a mano en el blog; el favicon deformado y la falta de `apple-touch-icon`; el hover invisible del botón del blog; y las dimensiones intrínsecas falsas del halcón. Se centralizaron las constantes del sitio en `lib/site.ts`, se pasó `home.ts` a las variables de paleta, se endurecieron los headers y se purgó lo que sobraba.
- 2026-08-11 (segunda pasada): el alta self-service pasó de enlace secundario a opción destacada; se documentó el aviso por correo que dispara `owner-dashboard`; se verificaron en vivo enlaces, rutas, 404, redirect de `/afiliados` e infraestructura de correo; el apex quedó en 308 permanente y se publicó DMARC.
- 2026-08-11: fuente comercial única; degradación completa sin JavaScript; FAQ nativo; memoria consolidada; reescritura integral al modelo comercial vigente; retiro del programa de partners y de los claims no implementados; captura con datos personales retirada del sitio y del historial; migración a Next 16/React 19; estilos migrados fuera de Tailwind.
- 2026-07: rediseño visual con la paleta crema, tinta y cobre y las fuentes Fraunces, Archivo e IBM Plex Mono.
- 2026-06-20: creación de esta memoria y primera auditoría estructural del sitio.
