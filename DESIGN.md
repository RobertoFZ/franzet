# Franzet

## Dirección

Un mapa de operación dibujado con el dueño del negocio, desde que llega una solicitud hasta que alguien la atiende. Preciso, cercano y concreto. Evita cuadrículas de tarjetas intercambiables, pantallas inventadas y promesas de ingresos.

| Exploración | Primer vistazo | Evaluación |
| --- | --- | --- |
| Carta del fundador | `[Titular] → [nota firmada] → [índice]`. Serif editorial, papel marfil y acento coral. | Conserva el carácter personal, con menos espacio para demostrar la oferta. |
| Taller ilustrado | `[Retrato / pie] [propuesta]` sobre un recorrido de proyectos. Sans cálida, marfil y tinta. | Subraya la atención directa. El rostro toma el lugar del problema de la pyme. |
| Mapa de operación | `[Promesa a todo lo ancho] → [contacto / plano con un desvío]`. Verde de plano, papel cálido y tipografía compacta. | Elegida. Muestra qué cambia en un proceso conocido y quién interviene. La misma gramática explica los proyectos seleccionados. |

La primera composición planteaba tres cajas con flechas. El mapa se revisó antes de construir para mostrar el registro de una solicitud, una confirmación automática y un relevo a una persona. El renglón de entrada, la bifurcación y las líneas de conexión explican el proceso. En pantallas angostas, entrada y registro se leen en filas con rótulos de hasta 6rem. Después se abren dos salidas paralelas, con línea discontinua para la revisión humana.

- Instrument aporta la escala editorial y el cambio de ritmo al mostrar el trabajo. [Instrument](https://www.instrument.com/)
- Linear aporta la separación legible entre entradas, acciones y estados. [Linear](https://linear.app/)
- Work & Co aporta el orden problema, decisión y aplicación en los proyectos. [Work & Co](https://work.co/)
- Build in Amsterdam aporta la convivencia de una promesa breve con proyectos identificables. [Build in Amsterdam](https://www.buildinamsterdam.com/)

## Recorrido

La persona identifica una tarea de ventas u operación, consulta soluciones y ejemplos, y puede solicitar una llamada gratuita de 20 a 30 minutos desde el encabezado, la portada o el cierre. La portada identifica quién toma la llamada y el formulario explica el paso por correo antes de pedir datos. El formulario pide nombre, negocio, un medio de contacto y una descripción. Prepara un correo que la persona revisa y envía. Ofrece copia, selección manual y correo directo si el cliente de correo falla. Los campos siguen disponibles para corregirlos. La asesoría pagada conserva página, precio y temas propios.

## Sistema

Los tokens viven en [globals.css](src/app/globals.css). El monograma y el retrato ilustrado conservan la relación con la identidad de Roberto Franco.

| Rol | Valor |
| --- | --- |
| Papel / hoja | `--paper` #f4f2ed / `--surface` #fcfaf5 |
| Tinta / texto secundario | `--ink` #19221d / `--muted` #4d5b52 |
| Acción / énfasis invertido | `--green` #38674e / `--signal` #dbe6bc |
| Plano / texto secundario invertido | `--night` #20372b / `--light-muted` #c6d8cc |
| Fondo de estudio / reglas / borde de campo | `--wash` #e7ebe1 / `--line` #c9d0c6 / `--field-line` #69776d |
| Acento heredado | `--clay` #a64935 para el punto del monograma |
| Tipografía | Manrope 400–800 para lectura y títulos. IBM Plex Mono 400 para estaciones y secuencias. DM Serif Display 400 para el monograma histórico. |
| Escala | .875rem micro, 1rem base, 1.125rem lectura, 1.25rem introducción, 1.5rem subtítulo, 1.75rem título de fila. Sección fluida 2–3.75rem, portada 2.65–5rem y páginas interiores 2.65–5rem. |
| Ritmo | .25, .5, .75, 1, 1.5, 2, 3, 4 y 6rem. Márgenes fluidos de 1.25–4rem. Contenido de hasta 80rem. |
| Controles | Objetivo mínimo preferente de 2.75rem. Botones y campos de 3.25rem. Radio .25rem. |
| Movimiento | Presión 80 ms, mínimo 90 ms, rebote 520 ms, hover 200 ms, foco 160 ms, despliegue 260 ms. Adaptación del kit de better-design con pulso desde el punto de presión y realce fijo con movimiento reducido. |

Se consideraron IBM Plex Sans, Onest y Manrope. Plex Sans devuelve un tono de documentación, Onest suaviza la mancha del titular y Manrope mantiene el encabezado denso con etiquetas de lectura abiertas. La mono se reserva a las partes del mapa que deben leerse como estaciones o pasos.

Los botones de portada se apilan cuando su columna mide 21.5rem o menos. La portada tiene una sola línea de contexto, un titular dominante y un renglón asimétrico de contacto y flujo. Cada fila de soluciones empieza por el resultado práctico e indica el servicio que lo hace posible. Los proyectos aparecen antes de los ejemplos y muestran su procedencia junto al nombre. Los ejemplos se organizan por negocio. Los proyectos tienen diagramas con estructuras distintas. El portafolio identifica Panel de Robertito como proyecto personal y Software Factory como piloto interno de ingeniería. El método se numera porque representa una secuencia. El retrato original se usa en el estudio, donde identifica a quien atiende. El cierre comparte el verde del plano para vincular el ejemplo con la conversación. Las interacciones se sienten como controles que responden al tacto. El contenido no se anima al hacer scroll.

En móvil, el contacto acerca los campos al título y el formulario de llamada abre con un área de tres renglones que se puede ampliar. En la ficha de asesoría, los rótulos y su contenido se apilan por debajo de 22rem para evitar cortes dentro de una palabra.

## Matriz

Capturas a 390×844, 768×1024, 1440×900 y 1920×1080. Controles de reflujo adicionales a 320×800, 1024×768 y a anchos equivalentes a zoom de 75%, 100% y 150%. También se prueban lectura al 200%, teclado y movimiento reducido.
