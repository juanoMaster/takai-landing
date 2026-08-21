/**
 * Serializa JSON-LD para incrustarlo en un <script>.
 *
 * JSON.stringify por sí solo no escapa la secuencia de cierre de script ni los
 * separadores de línea U+2028 y U+2029: un texto con cualquiera de ellos cerraría
 * la etiqueta antes de tiempo y rompería la página o permitiría inyectar marcado.
 * Hoy los datos son estáticos, pero cualquier texto nuevo (una FAQ, el título de un
 * artículo) entra por aquí sin revisión previa.
 */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029")
}
