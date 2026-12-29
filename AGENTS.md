# AGENTS.md — takai-landing (www.takai.cl)

Reglas de este repositorio. El estado y los pendientes están en `ESTADO-SISTEMA.md`: leerlo al empezar y actualizarlo antes del commit final.

## Qué es

La página comercial de Takai para dueños de cabañas en Chile. Vercel la publica sola al subir a `main`. El repositorio es **público**: nunca claves, datos de clientes ni capturas con datos reales.

El registro, las páginas de los alojamientos y el panel viven en `owner-dashboard` (`reservas.takai.cl`). El directorio para turistas y el asistente son productos aparte: aquí no se ofrecen.

## Reglas permanentes

- **Precios y modelo comercial los decide solo Juan.** Viven en `lib/commercial.ts` y tienen que coincidir con `lib/planes.ts` de owner-dashboard. Junto a los precios va siempre «De marzo a noviembre no paga nada.»
- No prometer SII ni facturación electrónica, importación iCal, respuestas automáticas por WhatsApp ni aparición en Google. El botón de WhatsApp conversa con una persona.
- No publicar testimonios, métricas ni resultados sin una fuente verificable y autorización de Juan.
- `/terminos` y `/privacidad` son para los dueños; los textos para huéspedes están en `reservas.takai.cl`. Si cambia una regla del sistema (prueba, plazos, cancelación, confirmación), cambian los dos.
- El año del pie es © 2025.
- Sin Tailwind: clases con prefijo `tk-` y CSS como texto en `app/styles/*.ts`; los colores son las variables `--tk-*` de `app/styles/base.ts`. Nada de CSS con template literals en `.tsx`.
- Fuentes solo con `next/font/google`: Fraunces, Archivo e IBM Plex Mono.
- Imágenes en WebP o JPEG, optimizadas con `sharp`. Las capturas del sistema salen del entorno de pruebas de owner-dashboard, con datos inventados.
- PowerShell 5.1: encadenar comandos con `;`.

## Antes de subir

```bash
npx tsc --noEmit
npm run check:styles
npm run build
npm audit
```
