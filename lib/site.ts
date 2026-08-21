// Fuente única de las constantes públicas del sitio. Antes vivían duplicadas en
// ocho archivos, así que cambiar el teléfono o el dominio obligaba a editarlos
// todos y bastaba olvidar uno para publicar un dato viejo.

export const SITE_URL = "https://www.takai.cl"
export const BLOG_URL = SITE_URL + "/blog"
export const OG_IMAGE = "/og-takai.jpg"
export const OG_IMAGE_URL = SITE_URL + OG_IMAGE
export const LOGO_IMAGE_URL = SITE_URL + "/takai-logo.png"

/** Fecha que publica el sitemap. Actualizar cuando cambie el contenido. */
export const SITE_LAST_UPDATED = "2026-08-21"

export const CONTACT_EMAIL = "contacto@takai.cl"

/** Número en formato E.164, sin signos: el que exige wa.me. */
export const WHATSAPP_NUMBER = "56955230900"
/** Mismo número, en el formato que se muestra a las personas. */
export const WHATSAPP_DISPLAY = "+56 9 5523 0900"

function whatsappLink(message: string) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message)
}

/** CTA principal: el dueño quiere incorporar sus cabañas. */
export const WHATSAPP_START = whatsappLink("Hola, quiero incorporar mis cabañas a Takai")
/** CTA secundario: todavía está averiguando. */
export const WHATSAPP_INFO = whatsappLink("Hola, quiero saber más sobre Takai")

/** El alta self-service vive en owner-dashboard, no en esta landing. */
export const REGISTRO_URL = "https://reservas.takai.cl/registro"

export const SOCIAL_INSTAGRAM = "https://www.instagram.com/takai.ia/"
export const SOCIAL_FACEBOOK = "https://www.facebook.com/people/Takai-IA/61584357745669/"
