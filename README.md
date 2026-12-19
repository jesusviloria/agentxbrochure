# Jesús Viloria · Soluciones Digitales

## Descripción general

Landing page comercial interactiva y catálogo digital profesional (brochure digital) diseñado para presentar los servicios, enfoque de trabajo y proyectos desarrollados por **Jesús Viloria**, optimizado para compartirse directamente mediante WhatsApp con clientes, emprendedores, empresas y agencias.

---

## Tecnologías utilizadas

- **HTML5 semántico**: estructura accesible con landmarks, SEO básico y metadatos OpenGraph/Twitter para vista previa en WhatsApp.
- **CSS3 modular (sin preprocesadores ni frameworks pesados)**: variables CSS (`tokens.css`), tipografía editorial (`Plus Jakarta Sans` e `IBM Plex Mono`), diseño responsive y sistema realista de mockups de dispositivos.
- **JavaScript Vanilla (ES6+)**: arquitectura modular sin dependencias externas (`data.js`, `mockups.js`, `app.js`) para vistas interactivas de servicios, escenarios reales, galería lightbox de proyectos y enlaces prellenados de WhatsApp.
- **Activos gráficos optimizados**: SVG para favicon y JPG comprimidos para carga rápida en redes móviles.

---

## Requisitos de instalación

- **Ninguna dependencia de Node.js ni paso de compilación requerido.**
- Para ejecutar un servidor local de desarrollo, basta con tener instalado **cualquiera** de los siguientes:
  - Python 3 (`python3`) — recomendado (preinstalado en macOS y la mayoría de entornos Linux).
  - Cualquier servidor de archivos estáticos (por ejemplo: VS Code Live Server, `npx serve`, Caddy o Nginx).
- **Git** instalado para sincronizar ramas con GitHub.

---

## Instrucciones para ejecutar localmente

1. Ubícate en la carpeta raíz del proyecto.
2. Inicia un servidor HTTP estático local:

```bash
python3 -m http.server 8080
```

3. Abre en tu navegador:

```text
http://localhost:8080
```

---

## Estructura general

```text
JesusViloria/
├── .gitignore                  # Exclusión de secretos, credenciales, temporales y cachés
├── README.md                   # Documentación técnica y flujo de trabajo Multi-PC
├── index.html                  # Documento principal, 8 secciones, SEO y OpenGraph
├── css/
│   ├── tokens.css              # Paleta de colores, tipografía, espaciados y sombras
│   ├── base.css                # Reset, tipografía editorial, grillas y animaciones
│   ├── components.css          # Header, drawer móvil, botones, mockups, lightbox y WhatsApp flotante
│   └── sections.css            # Layouts responsive de las 8 secciones
├── js/
│   ├── data.js                 # Contenido estructurado, mensajes de WhatsApp y rutas de capturas
│   ├── mockups.js              # Renderizador de dispositivos (teléfonos, escritorio y capturas)
│   └── app.js                  # Lógica interactiva, navegación, visor lightbox y enlaces WhatsApp
└── assets/
    ├── favicon.svg             # Monograma JV
    ├── editorial-studio.jpg    # Fotografía editorial optimizada (Sección 05)
    ├── og-cover.jpg            # Imagen OpenGraph (1200×675) para enlaces compartidos en WhatsApp
    └── captures/
        └── README.md           # Guía para añadir capturas reales de proyectos
```

---

## Configuraciones necesarias

### 1. Enlaces y mensajes de WhatsApp
El número y los mensajes prellenados se administran en `js/data.js` dentro de `JV_DATA.whatsapp`.

### 2. Capturas reales de proyectos
Para reemplazar las vistas estructurales de los proyectos por capturas reales:
1. Guarda las imágenes optimizadas (`.webp` o `.png`) dentro de `assets/captures/`.
2. Asigna la ruta correspondiente en la propiedad `image` de cada vista dentro de `JV_DATA.projects` en `js/data.js` (por ejemplo: `image: "assets/captures/agentx-comercial-chat.webp"`).

### 3. Vista previa al compartir por WhatsApp (OpenGraph)
Antes de publicar en producción con tu dominio definitivo, actualiza las etiquetas `og:image` y `twitter:image` en `index.html` con la URL absoluta del sitio (por ejemplo: `https://tudominio.com/assets/og-cover.jpg`).

---

## Variables de entorno requeridas

Actualmente este proyecto es **100% frontend estático** y **no requiere variables de entorno, claves API ni credenciales** para ejecutarse o desplegarse.

En caso de incorporar integraciones con APIs externas o backend en el futuro:
- Guarda todas las claves únicamente en archivos `.env` locales (ya excluidos en `.gitignore`).
- Documenta los nombres de variables sin valores reales en un archivo `.env.example`.
- Nunca subas tokens, secretos ni archivos `.env` al repositorio.

---

## Convención y flujo de trabajo Multi-PC

Para trabajar desde varios computadores sin perder cambios ni sobrescribir trabajo remoto, cada equipo opera en su propia rama dedicada:

- `develop1`: computador 1 (equipo inicial de este respaldo).
- `develop2`: computador 2.
- `develop3`: computador 3.
- `developN`: nuevos computadores que se incorporen al flujo.

### Reglas del flujo

1. **Una rama por computador**: cada equipo trabaja exclusivamente en su propia rama (`develop1`, `develop2`, etc.).
2. **Base actualizada**: toda nueva rama debe crearse a partir de la última rama remota que se desee usar como base (`git fetch origin`).
3. **Sin fusiones automáticas**: no se asume que las ramas deban fusionarse automáticamente entre sí ni hacia `main`.
4. **Integración manual y revisada**: cualquier fusión entre ramas (`merge`) o publicación hacia `main` se decide manualmente después de revisar el `diff` y validar los cambios.
5. **Seguridad del historial**: evitar `force push` y no sobrescribir ramas de otros equipos.

---

## Cómo continuar el desarrollo desde otro computador

### En un computador nuevo (ejemplo: Computador 2 -> rama `develop2`)

1. Clona el repositorio desde GitHub:

```bash
git clone https://github.com/jesusviloria/agentxbrochure.git
cd agentxbrochure
```

2. Consulta las ramas remotas disponibles:

```bash
git fetch origin
git branch -a
```

3. Crea tu rama local (`develop2`) tomando como base la última versión remota deseada (por ejemplo `origin/develop1`):

```bash
git checkout -b develop2 origin/develop1
```

4. Ejecuta el proyecto localmente para verificar:

```bash
python3 -m http.server 8080
```

5. Cuando tengas avances listos para respaldar desde ese equipo, publícalos en tu propia rama:

```bash
git status
git add .
git commit -m "feat: descripcion clara de los cambios"
git push -u origin develop2
```

### Para revisar cambios de otro computador antes de integrar manualmente

```bash
git fetch origin
git log --oneline origin/develop1..origin/develop2
git diff origin/develop1...origin/develop2
```

Una vez revisados los cambios, decide manualmente si deseas fusionarlos en tu rama o en una rama de integración.
