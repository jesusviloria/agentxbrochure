# Capturas reales de proyectos

Esta carpeta está preparada para incorporar capturas reales de tus productos digitales sin modificar el diseño ni la estructura de la página.

## Cómo agregar capturas reales

1. Coloca tus imágenes optimizadas (`.webp` o `.png`) en esta carpeta usando los nombres esperados, o actualiza las rutas en `js/data.js` dentro de `PROJECTS`:

   - **AGENTX Comercial**
     - `agentx-comercial-chat.webp` (Interfaz de conversación)
     - `agentx-comercial-atencion.webp` (Ejemplo de atención)
     - `agentx-comercial-panel.webp` (Panel de gestión)

   - **Sistema de gestión de negocios**
     - `gestion-dashboard.webp` (Dashboard)
     - `gestion-catalogo.webp` (Catálogo de productos)
     - `gestion-ventas.webp` (Gestión de ventas)
     - `gestion-movil.webp` (Vista móvil)

   - **AGENTX Agenda (En desarrollo)**
     - `agentx-agenda-vista.webp` (Vista previa en desarrollo)

2. En `js/data.js`, asigna la ruta correspondiente en la propiedad `image` de cada vista (por ejemplo: `image: "assets/captures/agentx-comercial-chat.webp"`).

3. La interfaz renderizará automáticamente la imagen real dentro de los mockups de dispositivos y en el visor ampliado (lightbox). Mientras `image` sea `null`, se mostrará la composición estructural interactiva preparada para cada módulo.
