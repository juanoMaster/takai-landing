import type { Metadata } from "next"
import Nav from "../components/Nav"
import Footer from "../components/Footer"

const DESCRIPTION =
  "Cómo Takai trata los datos personales de los dueños de alojamientos y de quienes contactan el servicio."

export const metadata: Metadata = {
  title: "Política de Privacidad — Takai",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.takai.cl/privacidad" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Política de Privacidad — Takai",
    description: DESCRIPTION,
    url: "https://www.takai.cl/privacidad",
    siteName: "Takai",
    locale: "es_CL",
    type: "website",
    images: [{ url: "/og-takai.jpg", width: 1200, height: 630, alt: "Política de Privacidad de Takai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Política de Privacidad — Takai",
    description: DESCRIPTION,
    images: ["/og-takai.jpg"],
  },
}

export default function PrivacidadPage() {
  return (
    <div className="tk-page">
      <Nav />
      <main id="contenido" tabIndex={-1} className="tk-editorial-main">
        <p className="tk-editorial-eyebrow">Legal</p>
        <h1 className="tk-editorial-title">
          Política de Privacidad
        </h1>
        <p className="tk-editorial-date tk-muted">
          Última actualización: 29 de diciembre de 2026
        </p>

        <article className="tk-legal">
          <p>
            Esta política explica cómo <strong>Takai</strong> trata los datos personales de los dueños de alojamientos y
            de quienes nos escriben por takai.cl, reservas.takai.cl y nuestros canales de atención.
          </p>
          <div className="tk-legal-notice">
            <p>
              <strong>¿Eres huésped?</strong> El responsable de tus datos es el alojamiento donde reservas; Takai los
              guarda y procesa por su encargo. Todo está en la{" "}
              <a href="https://reservas.takai.cl/privacidad">política para huéspedes</a>.
            </p>
          </div>

          <h2>1. Responsable del tratamiento</h2>
          <p>
            El responsable del tratamiento es <strong>Juan Luis Núñez Valenzuela</strong>, RUT 16.128.225-1, operador de
            Takai, con domicilio en Chile. Para consultas o solicitudes sobre privacidad, puedes escribir a{" "}
            <a href="mailto:contacto@takai.cl">contacto@takai.cl</a> o al WhatsApp +56 9 5523 0900.
          </p>

          <h2>2. Datos que tratamos</h2>
          <h3>a) Dueños de alojamientos</h3>
          <ul>
            <li>Nombre, correo electrónico y número de WhatsApp.</li>
            <li>
              Nombre y ubicación del alojamiento, fotografías, descripciones, precios, reglas, cabañas y disponibilidad.
            </li>
            <li>La cuenta bancaria que muestra a sus huéspedes para que le transfieran y, si lo conecta, su acceso a Mercado Pago.</li>
            <li>Los pagos de su cuenta en Takai y los movimientos que hace en su panel.</li>
          </ul>

          <h3>b) Personas que contactan a Takai</h3>
          <ul>
            <li>Nombre, datos de contacto y lo que nos cuentan en su consulta.</li>
          </ul>

          <h3>c) Datos técnicos</h3>
          <ul>
            <li>
              Dirección IP, fecha y hora de acceso, tipo de dispositivo o navegador y registros técnicos necesarios
              para la seguridad, el diagnóstico y el funcionamiento del servicio.
            </li>
            <li>Datos de uso agregados generados por Vercel Analytics para entender el rendimiento del sitio.</li>
          </ul>
          <p>
            <strong>Takai no recauda ni custodia el dinero de las reservas y no almacena datos completos de tarjetas.</strong>
          </p>

          <h2>3. Para qué usamos los datos</h2>
          <ul>
            <li>Responder consultas y gestionar la incorporación de un propietario a Takai.</li>
            <li>Crear y mantener su cuenta, su página de reservas y su panel.</li>
            <li>Cobrar el servicio y enviar los avisos de la cuenta y de sus reservas.</li>
            <li>Prestar soporte, prevenir usos indebidos y diagnosticar fallas.</li>
            <li>Medir de forma agregada el uso y rendimiento del sitio para mejorarlo.</li>
          </ul>
          <p>
            Las comunicaciones comerciales se envían solo cuando existe autorización para ello, y puedes revocarla en
            cualquier momento.
          </p>

          <h2>4. Con quién compartimos los datos</h2>
          <p>
            Solo con proveedores que los tratan para prestarnos su servicio: Supabase (base de datos y fotografías),
            Vercel (servidores y estadísticas de uso), Resend (envío de correos), Zoho (casilla contacto@takai.cl),
            Twilio y Meta (WhatsApp) y Mercado Pago (pagos con tarjeta). También cuando una obligación legal o una
            autoridad competente lo exija.
          </p>
          <p>
            Sus servidores pueden estar fuera de Chile.{" "}
            <strong>No vendemos datos personales ni los cedemos a terceros con fines publicitarios.</strong>
          </p>

          <h2>5. Cuánto tiempo los guardamos</h2>
          <p>
            Mientras la cuenta esté activa y, después, durante los plazos que exijan las obligaciones legales o
            contables. Una cuenta de prueba que nunca se activa se borra, con sus datos y sus fotos, a los 6 meses de
            creada.
          </p>

          <h2>6. Seguridad</h2>
          <p>
            Las comunicaciones viajan cifradas, el acceso a la base de datos está restringido y cada alojamiento ve solo
            lo suyo. Ningún sistema es infalible: si detectamos un incidente que te afecte, te avisaremos.
          </p>

          <h2>7. Tus derechos</h2>
          <p>
            En Chile rige la <strong>Ley N° 19.628 sobre Protección de la Vida Privada</strong>; su reforma, la Ley N°
            21.719, empieza a regir el 15 de octubre de 2027. Puedes pedirnos conocer los datos que tenemos sobre ti,
            corregirlos, eliminarlos o que dejemos de usarlos para un fin determinado.
          </p>
          <p>
            Escribe a <a href="mailto:contacto@takai.cl">contacto@takai.cl</a> con tu nombre y lo que necesitas. Antes de
            responder podemos pedirte algo que confirme tu identidad.
          </p>

          <h2 id="cookies">8. Cookies y analítica</h2>
          <ul>
            <li>El sitio usa solo el almacenamiento técnico necesario para funcionar.</li>
            <li>Usamos Vercel Analytics para obtener métricas agregadas de uso y rendimiento.</li>
            <li>No utilizamos Google Analytics, Meta Pixel ni herramientas de publicidad dirigida.</li>
          </ul>

          <h2>9. Menores de edad</h2>
          <p>
            Takai está dirigido a personas mayores de 18 años. Si detectamos que recibimos datos de un menor sin la
            autorización correspondiente, los eliminamos.
          </p>

          <h2>10. Cambios a esta política</h2>
          <p>
            La versión vigente se publica en esta página con su fecha de actualización. Los cambios importantes se
            comunican por correo a los dueños de alojamientos.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  )
}
