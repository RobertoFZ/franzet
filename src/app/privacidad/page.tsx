import type { Metadata } from "next";
import { site } from "@/lib/site";
export const metadata: Metadata = {
  title: "Privacidad",
  alternates: { canonical: "/privacidad" },
};
export default function PrivacyPage() {
  return (
    <article className="rf-prose rf-wrap">
      <h1>Aviso de privacidad</h1>
      <h2>Quién recibe tu solicitud</h2>
      <p>
        Roberto Franco recibe las solicitudes que envías desde tu cuenta de
        correo. Puedes contactarme en{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>Qué información compartes</h2>
      <p>
        Para una llamada introductoria, el formulario solicita tu nombre, nombre
        del negocio, correo o WhatsApp y qué te gustaría mejorar. Para la asesoría
        solicita nombre, correo, tema, contexto y un enlace opcional. Comparte únicamente
        información que tengas permiso de enviar y evita incluir contraseñas,
        credenciales o datos personales de otras personas.
      </p>
      <h2>Para qué la uso</h2>
      <p>
        Uso los datos para evaluar si puedo ayudarte, responder tu solicitud y,
        si acordamos trabajar juntos, coordinar la llamada, la asesoría o el proyecto. Preparar o enviar
        un correo no te suscribe a una lista de publicidad.
      </p>
      <h2>Cómo se procesa</h2>
      <p>
        Los datos del formulario se procesan en tu navegador para preparar un
        borrador de correo o copiar su contenido. El sitio no los envía a un
        servidor ni los guarda en almacenamiento persistente. Solo recibiré el
        mensaje cuando lo envíes desde tu aplicación de correo. Tu proveedor de
        correo y mi buzón pueden conservar el mensaje para gestionar la
        conversación.
      </p>
      <h2>Medición del sitio</h2>
      <p>
        Uso Vercel Analytics y Speed Insights para conocer el uso y rendimiento
        general del sitio. El contenido del formulario no se envía a estas
        herramientas como parte de eventos personalizados.
      </p>
      <h2>Consultas sobre tus datos</h2>
      <p>
        Para solicitar acceso, corrección o eliminación de la información que me
        compartiste, escribe a <a href={`mailto:${site.email}`}>{site.email}</a>
        . Indica el correo desde el que enviaste la solicitud para poder
        localizarla.
      </p>
    </article>
  );
}
