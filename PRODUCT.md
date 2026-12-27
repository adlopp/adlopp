# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Principal:** reclutadores y personal de RR. HH. que llegan desde el CV de Adrián López, donde está el enlace a la web. Quieren comprobar que las certificaciones existen y hacerse una idea de lo que ha hecho.

**Puestos a los que apunta:** desarrollo web, IA aplicada, RPA / automatización y desarrollo de software general (C#, .NET, Java). No hay uno prioritario.

## Product Purpose

Web personal que reúne las certificaciones y los proyectos personales de Adrián López. Amplía el CV con lo que no cabe en él: la credencial de cada curso y, en los proyectos, capturas, código y demo o descarga cuando existen.

Funciona si quien la visita puede verificar una certificación, entender qué ha hecho Adrián y encontrar cómo contactar.

## Positioning

Aprendizaje constante y verificable: una formación continuada desde 2023, con la credencial de cada curso a un clic.

## Operating Context

- Se accede desde el enlace del CV. También se llega desde el perfil de GitHub, cuyo README enlaza a la web.
- Publicada en GitHub Pages: https://adlopp.github.io/adlopp/
- Adrián añade contenido editando `certifications.js` y `projects.js`.

## Capabilities and Constraints

- Tres páginas: inicio (enlaces y contacto), certificaciones y proyectos personales.
- Certificaciones agrupadas por año, con enlace directo a la credencial en cada tarjeta.
- Buscador (ignora tildes y mira también en las descripciones), orden, filtro por emisor (certificaciones) o por tipo (proyectos) y ficha de detalle.
- Español e inglés, con español por defecto. Todo texto visible nuevo va en ambos idiomas.
- Modo claro y oscuro, con el claro por defecto.
- HTML, CSS y JavaScript sin frameworks, dependencias ni build tools.
- Sin categorías por tema en las certificaciones.
- Sin botón de descarga del CV: el visitante ya llega desde él.
- Sin contador en la página de proyectos.
- Las credenciales sin enlace público estable se alojan como PDF en el propio repositorio.

**Sin decidir:** si algún tipo de puesto debe tener prioridad sobre los demás.

## Brand Commitments

- Nombre: Adrián López. Usuario en GitHub y LinkedIn: `adlopp`.
- Textos en primera persona, sencillos y directos.
- Los nombres de producto no se traducen; las frases descriptivas de los títulos sí.
- Las convenciones de diseño vigentes están en `CLAUDE.md`.

## Evidence on Hand

- **27 certificaciones** en `certifications.js`, de octubre de 2023 a agosto de 2026: 16 de Anthropic Education, 8 de LinkedIn Learning, 2 de BIG school y 1 de Fundación Generation España (233 horas de RPA). Todas tienen enlace de verificación o PDF.
- **4 proyectos** en `projects.js`, todos con repositorio y capturas:
  - Wildpedia e Impostor, con demo pública.
  - Pokémon Ultra Yea, con descarga y todavía en desarrollo.
  - Evaflix, de acceso cerrado; se enseña solo con capturas.
- Logos de emisores y capturas en `assets/`.
- **No hay** testimonios, clientes, métricas de uso, experiencia laboral ni foto personal. No inventarlos.

Los certificados de BIG school son de asistencia o participación (6 horas cada uno); no presentarlos como algo más.

## Product Principles

1. **Verificable antes que afirmado.** Cada certificación lleva a su prueba.
2. **Comprensible sin ser técnico.** Quien selecciona personal debe entender cada entrada sin conocer la tecnología.
3. **La constancia se demuestra con fechas y contenido**, no con adjetivos.
4. **Honestidad sobre el estado de las cosas.** Lo que está en desarrollo, cerrado o pendiente se dice.
5. **Fácil de mantener.** Añadir una entrada debe seguir siendo editar un solo archivo de datos.

## Accessibility & Inclusion

No hay un estándar fijado. La web ya incluye navegación con teclado en las tarjetas, foco visible, etiquetas para los botones de icono y dos idiomas; hay que conservarlo.
