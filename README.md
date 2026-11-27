# Franzet

Sitio de un estudio independiente de tecnología para pymes mexicanas. Usa Next.js App Router, React y TypeScript. El sistema visual y el recorrido comercial están en [DESIGN.md](DESIGN.md).

## Desarrollo

Usa Node.js 22 o posterior.

```sh
npm ci
npm run dev
```

Abre http://localhost:3000. Para verificar la versión de producción en local:

```sh
npm test
npm run lint
npm run build
npm run typecheck
npm start
```

## Rutas

- `/` presenta soluciones, ejemplos ilustrativos, proyectos, al fundador y la solicitud de llamada gratuita.
- `/asesorias` conserva la asesoría técnica de 90 minutos por $2,000 MXN. Los temas se pueden enlazar con `?tema=` y el fragmento `#solicitud`.
- `/casos` conserva las páginas de Panel de Robertito, Software Factory y Zinual.
- `/privacidad` describe el procesamiento de los datos de contacto.
- `/mentorias` y `/projects` redirigen de forma permanente a `/asesorias` y `/casos`.

Edita las soluciones y ejemplos en `src/lib/studio.ts`, los proyectos en `src/lib/cases.ts` y los datos del estudio en `src/lib/site.ts`.

## Contacto

El formulario prepara un correo para **roberto@franzet.com** con la integración `mailto:` del sitio. El visitante revisa y envía el mensaje desde su cuenta. «Copiar mensaje» incluye destinatario, asunto y texto para usar también en correo web. Si el navegador bloquea el portapapeles, el texto se selecciona para que se pueda copiar manualmente. El aviso del sitio refleja el estado del borrador.

Vercel Analytics y Speed Insights se cargan desde el layout principal. Las comprobaciones locales usan datos de ejemplo y no envían correo.
