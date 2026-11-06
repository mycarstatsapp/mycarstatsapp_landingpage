# Vehicle Manager — Landing page (estática)

Directorio listo para subir tal cual a Cloudflare Pages (o cualquier estático): `index.html`, `style.css`, `script.js`. No hay dependencias externas salvo Google Fonts (Inter + Source Code Pro), que se cargan desde su CDN.

## Dirección de diseño (aplicada manualmente)

El proyecto no disponía de `draw.mjs` ni de un navegador para correr el inspector de `design-taste-frontend`, por lo que la dirección se aplicó siguiendo el *run* y las *house rules* de la skill, junto con los principios de `emil-design-eng`, `frontend-design` e `impeccable`.

### Idea
> En esta página, el número de bastidor (VIN) de 17 caracteres se convierte en el material tipográfico del hero, y la privacidad local (todo en el dispositivo) es el argumento principal.

### Sujeto y audience
- Sujeto: app de gestión de vehículos para Android/iOS, compra única, offline-first, sin cuenta ni suscripción.
- Audience: conductores particulares y flotas pequeñas que quieren controlar mantenimiento, gastos, kilometraje e ITV sin ceder datos a la nube.

### Paleta
| Rol | Valor | Uso |
| --- | --- | --- |
| Ground | `#0a0c0f` | Fondo del body |
| Surface | `#14181f` | Tarjetas, sección dashboard |
| Surface lift | `#1c222b` | Hover de enlaces |
| Ink | `#e8eaed` | Texto principal |
| Ink soft | `#9aa3af` | Texto secundario |
| Ink dim | `#5c6370` | Notas y metadatos |
| Accent | `#3d7bf7` | Botón primario, acento del logotipo, bordes del VIN |
| Border | `#272e37` | Divisores y tarjetas |

### Tipografía
- Cuerpo y display: **Inter** (una sola familia, pesos 400/500/600/800).
- VIN del hero: **Source Code Pro** (monospace deliberado, usado como material gráfico, no como etiqueta auxiliar).
- Escala: h1 56–68px, sección 34px, cuerpo 17px, notas 13–14px. Longitud de línea < 80 caracteres.

### House rules aplicadas
- Sin gradientes, sin sombras en reposo, sin glass/backdrop-blur.
- Sin icon-cards genéricos ni filas de tarjetas idénticas con icono encima.
- Sin monospace fuera del motivo del VIN y el código real.
- Sin all-caps, sin eyebrows (etiquetas por encima del título), sin índice numerado (01/02/03), sin reglas finas.
- Gradientes: cero. Sombras solo en elementos que flotan realmente (ninguno aquí).
- Dos tipografías como máximo (Inter + Source Code Pro).
- Headlines: dos líneas o menos en cualquier anchura.
- Título claro en el `<h1>` de la primera pantalla; heading en cada sección.
- Márgenes externos iguales; ninguna sección apiñada a un lado con el otro vacío.
- Sin estiramientos vacíos de más de media pantalla.

### Estructura de la página (argumento)
1. Hero — promesa principal + CTA + motivo VIN.
2. "La app en una pantalla" — fragmento real de interfaz construido en HTML/CSS (`data-ui`), no una imagen inventada.
3. Cómo funciona (4 pasos: VIN, entrada manual, registros, recordatorios).
4. Privacidad (4 afirmaciones: sin cuenta, sin suscripción, todo en el dispositivo, copia de seguridad local).
5. CTA final.
6. Footer con marca, nota legal y enlaces.

### Imágenes
No hay fotografías propias de la app (es un prototipo Flutter sin capturas publicables). Se decidió **no usar placeholders, pictogramas genéricos ni imágenes de banco que simulen ser el producto**. En su lugar:
- El motivo VIN en tipografía grande (material del sujeto).
- Un fragmento de interfaz real construido con HTML/CSS en la sección "La app en una pantalla" (`data-ui`), mostrando las tarjetas de kilometraje, mantenimiento, costes y combustible con datos de ejemplo claramente etiquetados como estimados.

### Accesibilidad
- Navegación por teclado completa, orden de lectura lógico.
- Enlaces y botones con nombre accesible (texto visible; `aria-label` no necesario).
- Focus visible en controles.
- `prefers-reduced-motion` respetado en el scroll suave.
- Anclas con `scrollIntoView` y foco al destino.

## Despliegue en Cloudflare Pages
1. Sube los tres archivos (`index.html`, `style.css`, `script.js`) a un repositorio o arrástralos al panel de Cloudflare Pages.
2. Asegúrate de que el build command esté vacío y el build directory sea `/` (o la carpeta `web` si la subes como raíz).
3. La página es totalmente estática: no usa cookies, ni localStorage, ni llamadas de red salvo la fuente de Google Fonts.

## Contenido de muestra
Todos los números del dashboard de ejemplo (250.000 km, 1.240,00 €, 900 L/año, etc.) son datos de muestra para mostrar densidad del diseño; deben reemplazarse por datos reales o eliminarse antes del lanzamiento si no se desea mostrar ejemplos.
