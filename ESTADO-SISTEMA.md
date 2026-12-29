# ESTADO-SISTEMA — takai-landing (www.takai.cl)

Última actualización: 2026-12-29.

## Estado

En producción y al día con el sistema. Explica qué hace Takai, muestra los precios y lleva a WhatsApp (`+56 9 5523 0900`) o al registro en línea (`https://reservas.takai.cl/registro`), donde la cuenta queda lista al instante con 30 días de prueba.

- Portada, preguntas frecuentes, cinco artículos, términos y privacidad para dueños.
- Precios desde `lib/commercial.ts`: 1–3 cabañas $99.000 + $250.000 al año; 4–7 $150.000 + $370.000; 8–10 $250.000 + $550.000; 11 o más, a cotizar.
- Sin vulnerabilidades conocidas en las dependencias (`npm audit`: 0).

## Cambios del 2026-12-29

- «Más de 11 cabañas» dejaba fuera justo a las 11: ahora dice «11 o más», igual que el registro.
- Términos y privacidad reescritos según cómo funciona el sistema: prueba, cierre y borrado de cuentas sin pagar, plazo del 20 de enero, extra por recibir reservas todo el año, transferencia que vence a las 3 horas y confirmación al instante con Mercado Pago. De los datos del huésped responde el alojamiento; Takai los trata por su encargo.
- La Ley 21.719 no rige todavía: la Ley 21.855 la movió al 15 de octubre de 2027. Hasta entonces rige la 19.628.
- Next, React y herramientas al día (había 4 vulnerabilidades, una crítica).
- Capturas nuevas del panel y del formulario de reserva. `/afiliados` redirige desde `vercel.json`.

## Pendiente

1. Revisión de los textos legales por un abogado, y otra vez antes del 15 de octubre de 2027.
2. Medir Core Web Vitals con visitas reales.
3. GitHub Support, ticket `#4654270`: borrar las copias en caché de una captura con datos personales, retirada del historial el 2026-08-11. Un clon anterior a esa fecha se descarta: no se fusiona con `main`.

## Dominios

Los nameservers son de Vercel.

| Host | Proyecto |
|---|---|
| `www.takai.cl` (`takai.cl` redirige aquí) | `takai-landing` |
| `reservas.takai.cl`, `panel.takai.cl`, `*.takai.cl` | `owner-dashboard` |
| `ag.takai.cl`, `*.ag.takai.cl` | `takai-agent-web` |
| `ia.takai.cl` | `ia-takai-agencia` |

Un subdominio nuevo se declara explícitamente en Vercel antes de usarlo: si no, lo toma el comodín de owner-dashboard.

Correo: la casilla `contacto@takai.cl` está en Zoho y los avisos salen por Resend. SPF, DKIM y DMARC están publicados.

## Dónde está cada cosa

| Ruta | Contenido |
|---|---|
| `app/page.tsx` | Portada, preguntas frecuentes y datos estructurados |
| `app/blog`, `lib/articles.ts` | Artículos |
| `app/terminos`, `app/privacidad` | Textos legales para dueños |
| `app/components` | Menú, pie, animación de entrada, preguntas y botón de WhatsApp |
| `app/styles/*.ts` | Estilos, que inyecta `app/layout.tsx` |
| `lib/commercial.ts` | Precios y mensajes comerciales |
| `scripts/` | Revisión de clases y generación de logos y banner |
| `vercel.json` | Seguridad (CSP y cabeceras) y redirecciones |
