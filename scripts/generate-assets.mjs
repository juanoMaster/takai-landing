import path from "node:path"
import sharp from "sharp"

const root = process.cwd()
const imageDirectory = path.join(root, "public", "imagenes")

const ogBackground = path.join(imageDirectory, "foto-lago-volcan.webp")
const ogOverlay = Buffer.from(`
  <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#131A16" stop-opacity="0.98"/>
        <stop offset="0.62" stop-color="#131A16" stop-opacity="0.78"/>
        <stop offset="1" stop-color="#131A16" stop-opacity="0.32"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#shade)"/>
    <text x="88" y="105" fill="#C96A42" font-family="Archivo, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="4">TAKAI · RESERVAS PARA CABAÑAS</text>
    <text x="84" y="255" fill="#F4F0E6" font-family="Fraunces, Georgia, serif" font-size="72" font-weight="700">
      <tspan x="84" dy="0">Tus cabañas se</tspan>
      <tspan x="84" dy="84">reservan solas.</tspan>
    </text>
    <text x="88" y="465" fill="#F4F0E6" fill-opacity="0.82" font-family="Archivo, Arial, sans-serif" font-size="27">Página propia · Calendario · Panel autoadministrable</text>
    <rect x="88" y="515" width="230" height="3" rx="1.5" fill="#C96A42"/>
    <text x="88" y="565" fill="#F4F0E6" fill-opacity="0.78" font-family="Archivo, Arial, sans-serif" font-size="23">Cero comisión por reserva</text>
  </svg>
`)

await sharp(ogBackground)
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .modulate({ brightness: 0.8, saturation: 0.85 })
  .composite([{ input: ogOverlay }])
  .jpeg({ quality: 84, progressive: true, mozjpeg: true })
  .toFile(path.join(root, "public", "og-takai.jpg"))

// Iconos cuadrados. El favicon anterior era el logo de 166x128: al no ser cuadrado,
// el navegador lo deformaba en cada pestaña, y no existía apple-touch-icon, así que
// iOS usaba una captura al guardar el sitio en la pantalla de inicio.
const markSource = path.join(root, "public", "takai-hawk-nobg.webp")
const ICON_BACKGROUND = { r: 0x13, g: 0x1a, b: 0x16, alpha: 1 } // --tk-noche

async function buildIcon(size, fileName) {
  const padding = Math.round(size * 0.18)
  const mark = await sharp(markSource)
    .resize(size - padding * 2, size - padding * 2, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .toBuffer()

  await sharp({
    create: { width: size, height: size, channels: 4, background: ICON_BACKGROUND },
  })
    .composite([{ input: mark, gravity: "centre" }])
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(root, "public", fileName))
}

await buildIcon(32, "favicon-32.png")
await buildIcon(192, "favicon-192.png")
await buildIcon(180, "apple-touch-icon.png")
