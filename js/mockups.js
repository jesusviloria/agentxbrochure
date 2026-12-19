/* ==========================================================================
   Realistic Device Mockup Templates & Capture-Ready Slots
   Combines multi-phone presentation (Reference 1) with truthful UI layouts
   ========================================================================== */

window.JV_MOCKUPS = (function () {
  function phoneShell(content, options = {}) {
    const sizeClass = options.size ? `phone-frame--${options.size}` : "";
    const screenClass = options.dark ? "phone-screen--dark" : "";
    if (options.image) {
      return `
        <div class="phone-frame ${sizeClass}">
          <div class="phone-screen ${screenClass}">
            <div class="phone-notch" aria-hidden="true"></div>
            <img class="phone-capture-img" src="${options.image}" alt="${options.alt || "Captura de pantalla de aplicación"}" loading="lazy">
          </div>
        </div>
      `;
    }
    return `
      <div class="phone-frame ${sizeClass}" aria-hidden="true">
        <div class="phone-screen ${screenClass}">
          <div class="phone-notch"></div>
          <div class="phone-statusbar">
            <span>9:41</span>
            <span>5G</span>
          </div>
          <div class="phone-body">
            ${content}
          </div>
          <div class="phone-homebar"></div>
        </div>
      </div>
    `;
  }

  function desktopShell(url, sidebarItems, mainContent, options = {}) {
    if (options.image) {
      return `
        <div class="desktop-frame">
          <div class="desktop-window">
            <div class="desktop-topbar">
              <div class="desktop-dots"><i></i><i></i><i></i></div>
              <span class="desktop-url">${url}</span>
              <span style="width:28px"></span>
            </div>
            <img src="${options.image}" alt="${options.alt || "Captura de interfaz de escritorio"}" style="width:100%;height:auto;display:block" loading="lazy">
          </div>
        </div>
      `;
    }
    const navHtml = sidebarItems
      .map(
        (item, idx) =>
          `<div class="desktop-nav-item ${idx === (options.activeNav || 0) ? "is-active" : ""}">
            <span class="ui-dot" style="opacity:${idx === (options.activeNav || 0) ? 1 : 0.25}"></span>
            <span>${item}</span>
          </div>`
      )
      .join("");

    return `
      <div class="desktop-frame" aria-hidden="true">
        <div class="desktop-window">
          <div class="desktop-topbar">
            <div class="desktop-dots"><i></i><i></i><i></i></div>
            <span class="desktop-url">${url}</span>
            <span style="width:28px"></span>
          </div>
          <div class="desktop-body">
            <div class="desktop-sidebar">${navHtml}</div>
            <div class="desktop-main">${mainContent}</div>
          </div>
        </div>
      </div>
    `;
  }

  /* --- Service Visuals (Illustrative Product Previews) --- */
  function renderServiceMockup(type) {
    switch (type) {
      case "service-apps":
        return `
          <div class="project-multi-phones">
            ${phoneShell(
              `
              <div class="ui-head">
                <div>
                  <div class="ui-sub">Portal cliente</div>
                  <div class="ui-title">Mis solicitudes</div>
                </div>
                <span class="ui-tag">Activa</span>
              </div>
              <div class="ui-card ui-card--dark">
                <div class="ui-sub" style="color:#a6abb3">Estado actual</div>
                <div class="ui-title" style="margin-top:3px">Pedido en preparación</div>
                <div class="ui-bar-track" style="background:#2d3138;margin-top:8px">
                  <div class="ui-bar-fill" style="width:72%"></div>
                </div>
              </div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Nueva solicitud</span></div><strong>›</strong></div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot" style="background:#141517"></span><span>Historial de servicio</span></div><strong>›</strong></div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot" style="background:#8f959e"></span><span>Soporte directo</span></div><strong>›</strong></div>
              `,
              { size: "sm" }
            )}
            ${phoneShell(
              `
              <div class="ui-head">
                <div>
                  <div class="ui-sub">App operativa</div>
                  <div class="ui-title">Actividad de hoy</div>
                </div>
                <span class="ui-tag ui-tag--lime">Móvil</span>
              </div>
              <div class="ui-grid-2">
                <div class="ui-card">
                  <div class="ui-sub">Tareas</div>
                  <div class="ui-title" style="margin-top:2px">En orden</div>
                </div>
                <div class="ui-card">
                  <div class="ui-sub">Equipo</div>
                  <div class="ui-title" style="margin-top:2px">Sincronizado</div>
                </div>
              </div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Registro rápido</span></div><span class="ui-tag">Listo</span></div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Entrega confirmada</span></div><span class="ui-sub">Hace un momento</span></div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot" style="background:#141517"></span><span>Consulta de clientes</span></div><strong>›</strong></div>
              `,
              { size: "sm" }
            )}
          </div>
        `;

      case "service-admin":
        return desktopShell(
          "panel.tunegocio.app/resumen",
          ["Resumen", "Productos", "Ventas", "Inventario", "Clientes"],
          `
          <div class="ui-head">
            <div>
              <div class="ui-title" style="font-size:12px">Panel administrativo</div>
              <div class="ui-sub">Operación centralizada en tiempo real</div>
            </div>
            <span class="ui-tag">Organizado</span>
          </div>
          <div class="ui-grid-3">
            <div class="ui-card">
              <div class="ui-sub">Catálogo</div>
              <div class="ui-title" style="margin-top:3px">Productos</div>
              <div class="ui-bar-track"><div class="ui-bar-fill" style="width:82%"></div></div>
            </div>
            <div class="ui-card">
              <div class="ui-sub">Registro</div>
              <div class="ui-title" style="margin-top:3px">Ventas</div>
              <div class="ui-bar-track"><div class="ui-bar-fill" style="width:68%"></div></div>
            </div>
            <div class="ui-card">
              <div class="ui-sub">Control</div>
              <div class="ui-title" style="margin-top:3px">Inventario</div>
              <div class="ui-bar-track"><div class="ui-bar-fill" style="width:90%"></div></div>
            </div>
          </div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Control de entradas y salidas</span></div><span class="ui-tag">Actualizado</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot" style="background:#141517"></span><span>Seguimiento de clientes y pedidos</span></div><span class="ui-sub">Vista unificada</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Reportes exportables por periodo</span></div><span class="ui-sub">Disponible</span></div>
          `,
          { activeNav: 0 }
        );

      case "service-ai":
        return phoneShell(
          `
          <div class="ui-head" style="padding-bottom:6px;border-bottom:1px solid #eceae3">
            <div class="ui-row__left">
              <span class="ui-dot" style="width:9px;height:9px"></span>
              <div>
                <div class="ui-title">Asistente comercial</div>
                <div class="ui-sub">WhatsApp · Respuesta activa</div>
              </div>
            </div>
            <span class="ui-tag">IA</span>
          </div>
          <div class="ui-chat-wrap" style="margin-top:4px">
            <div class="ui-bubble ui-bubble--in">Hola, ¿qué opciones tienen disponibles y horarios de atención?</div>
            <div class="ui-bubble ui-bubble--teal">¡Hola! Con gusto te ayudo. Aquí tienes las opciones vigentes y puedo ayudarte a registrar tu solicitud o agendar un espacio.</div>
            <div class="ui-bubble ui-bubble--in">Perfecto, quiero reservar para mañana en la tarde.</div>
            <div class="ui-bubble ui-bubble--out">Solicitud registrada ✓ Te envié el resumen y el equipo ya tiene tus datos organizados.</div>
          </div>
          `,
          { size: "lg" }
        );

      case "service-automation":
        return desktopShell(
          "flujos.tunegocio.app/automatizacion",
          ["Flujos activos", "Disparadores", "Alertas", "Historial"],
          `
          <div class="ui-head">
            <div>
              <div class="ui-title" style="font-size:12px">Flujo de atención y seguimiento</div>
              <div class="ui-sub">Ejecución automática sin pasos manuales</div>
            </div>
            <span class="ui-tag ui-tag--lime">Activo</span>
          </div>
          <div>
            <div class="ui-node"><span class="ui-node__icon">01</span><span>Llega una nueva solicitud desde WhatsApp o formulario</span></div>
            <div class="ui-connector"></div>
            <div class="ui-node"><span class="ui-node__icon">02</span><span>Se clasifica la información y se registra en el sistema</span></div>
            <div class="ui-connector"></div>
            <div class="ui-node"><span class="ui-node__icon">03</span><span>Se envía confirmación al cliente y alerta al responsable</span></div>
            <div class="ui-connector"></div>
            <div class="ui-node"><span class="ui-node__icon">04</span><span>Recordatorio automático si requiere seguimiento posterior</span></div>
          </div>
          `,
          { activeNav: 0 }
        );

      case "service-integrations":
        return desktopShell(
          "conectores.tunegocio.app/apis",
          ["Conexiones", "Webhooks", "Sincronización", "Estado"],
          `
          <div class="ui-head">
            <div>
              <div class="ui-title" style="font-size:12px">Centro de integraciones</div>
              <div class="ui-sub">Intercambio coordinado entre tus plataformas</div>
            </div>
            <span class="ui-tag">Conectado</span>
          </div>
          <div class="ui-grid-2">
            <div class="ui-card">
              <div class="ui-sub">Canal de mensajes</div>
              <div class="ui-title" style="margin-top:3px">WhatsApp / Web</div>
            </div>
            <div class="ui-card">
              <div class="ui-sub">Sistema central</div>
              <div class="ui-title" style="margin-top:3px">Gestión y catálogo</div>
            </div>
          </div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Sincronización de catálogo y disponibilidad</span></div><span class="ui-tag">API</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Envío automático de pedidos y formularios</span></div><span class="ui-tag">Webhook</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot" style="background:#141517"></span><span>Actualización bidireccional sin duplicar datos</span></div><span class="ui-sub">Estable</span></div>
          `,
          { activeNav: 0 }
        );

      case "service-platforms":
        return desktopShell(
          "miplataforma.app/operacion",
          ["Inicio", "Reservas", "Clientes", "Servicios"],
          `
          <div class="ui-head">
            <div>
              <div class="ui-title" style="font-size:12px">Plataforma diseñada a medida</div>
              <div class="ui-sub">Adaptada a tu modelo de negocio</div>
            </div>
            <span class="ui-tag">A medida</span>
          </div>
          <div class="ui-card ui-card--dark">
            <div class="ui-head">
              <div>
                <div class="ui-sub" style="color:#a6abb3">Módulo principal</div>
                <div class="ui-title" style="margin-top:2px">Agenda, autoservicio y seguimiento</div>
              </div>
              <span class="ui-tag ui-tag--lime">Propio</span>
            </div>
          </div>
          <div class="ui-grid-2">
            <div class="ui-card">
              <div class="ui-title">Acceso clientes</div>
              <div class="ui-sub" style="margin-top:3px">Consultas, reservas y estado</div>
            </div>
            <div class="ui-card">
              <div class="ui-title">Acceso equipo</div>
              <div class="ui-sub" style="margin-top:3px">Control operativo y permisos</div>
            </div>
          </div>
          `,
          { activeNav: 1 }
        );

      case "service-consulting":
      default:
        return desktopShell(
          "hoja-de-ruta.solucion",
          ["Diagnóstico", "Opciones", "Alcance", "Etapas"],
          `
          <div class="ui-head">
            <div>
              <div class="ui-title" style="font-size:12px">Evaluación y plan de solución</div>
              <div class="ui-sub">Orientación práctica antes de construir</div>
            </div>
            <span class="ui-tag">Asesoría</span>
          </div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-node__icon">01</span><span>Entender el proceso actual y el cuello de botella</span></div><span class="ui-tag">Claridad</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-node__icon">02</span><span>Evaluar si conviene integrar, automatizar o desarrollar</span></div><span class="ui-sub">Criterio</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-node__icon">03</span><span>Definir primera versión funcional y alcance realista</span></div><span class="ui-sub">Etapas</span></div>
          `,
          { activeNav: 0 }
        );
    }
  }

  /* --- Project Mockups (Capture-Ready Truthful Product Frames) --- */
  function renderProjectView(view) {
    if (view.image) {
      if (view.renderType.includes("dashboard") || view.renderType.includes("panel") || view.renderType.includes("catalog") || view.renderType.includes("sales")) {
        return desktopShell(view.title.toLowerCase(), [], "", { image: view.image, alt: view.title });
      }
      return phoneShell("", { size: "lg", image: view.image, alt: view.title });
    }

    switch (view.renderType) {
      case "project-agentx-chat":
        return `
          <div class="project-multi-phones">
            ${phoneShell(
              `
              <div class="ui-head" style="padding-bottom:6px;border-bottom:1px solid #eceae3">
                <div class="ui-row__left">
                  <span class="ui-dot"></span>
                  <div>
                    <div class="ui-title">AGENTX Comercial</div>
                    <div class="ui-sub">Asistente de atención</div>
                  </div>
                </div>
              </div>
              <div class="ui-chat-wrap" style="margin-top:4px">
                <div class="ui-bubble ui-bubble--in">Hola, necesito información sobre los servicios disponibles.</div>
                <div class="ui-bubble ui-bubble--teal">Hola, con gusto. Te comparto las opciones y puedo registrar tu solicitud para que recibas atención personalizada.</div>
                <div class="ui-bubble ui-bubble--in">Quiero recibir detalles y coordinar una llamada.</div>
                <div class="ui-bubble ui-bubble--out">Listo, solicitud organizada para seguimiento comercial.</div>
              </div>
              <div class="ui-capture-badge"><span>Espacio para captura real</span><span>chat</span></div>
              `,
              { size: "sm" }
            )}
            ${phoneShell(
              `
              <div class="ui-head">
                <div>
                  <div class="ui-sub">Gestión comercial</div>
                  <div class="ui-title">Solicitudes recibidas</div>
                </div>
                <span class="ui-tag">Activas</span>
              </div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Consulta comercial</span></div><span class="ui-tag">Nueva</span></div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Información solicitada</span></div><span class="ui-sub">Atendida</span></div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot" style="background:#141517"></span><span>Seguimiento pendiente</span></div><span class="ui-sub">En curso</span></div>
              <div class="ui-capture-badge"><span>Espacio para captura real</span><span>gestión</span></div>
              `,
              { size: "sm" }
            )}
          </div>
        `;

      case "project-agentx-flow":
        return phoneShell(
          `
          <div class="ui-head">
            <div>
              <div class="ui-sub">AGENTX Comercial</div>
              <div class="ui-title">Flujo de atención</div>
            </div>
            <span class="ui-tag">IA</span>
          </div>
          <div class="ui-node"><span class="ui-node__icon">01</span><span>Recepción de consulta del cliente</span></div>
          <div class="ui-connector"></div>
          <div class="ui-node"><span class="ui-node__icon">02</span><span>Entrega de información comercial clara</span></div>
          <div class="ui-connector"></div>
          <div class="ui-node"><span class="ui-node__icon">03</span><span>Clasificación y registro de la solicitud</span></div>
          <div class="ui-capture-badge"><span>Espacio para captura real</span><span>atención</span></div>
          `,
          { size: "lg" }
        );

      case "project-agentx-panel":
        return desktopShell(
          "agentx-comercial / panel",
          ["Conversaciones", "Solicitudes", "Información", "Ajustes"],
          `
          <div class="ui-head">
            <div>
              <div class="ui-title" style="font-size:12px">Panel de atención y solicitudes</div>
              <div class="ui-sub">Vista preparada para captura real del módulo</div>
            </div>
            <span class="ui-tag">AGENTX Comercial</span>
          </div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Conversaciones y consultas atendidas</span></div><span class="ui-sub">Organizado</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Información comercial compartida</span></div><span class="ui-sub">Centralizado</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot" style="background:#141517"></span><span>Seguimiento de solicitudes comerciales</span></div><span class="ui-tag">Activo</span></div>
          <div class="ui-capture-badge"><span>Listo para incorporar captura real</span><span>assets/captures/</span></div>
          `,
          { activeNav: 1 }
        );

      case "project-gestion-phones":
        return `
          <div class="project-multi-phones">
            ${phoneShell(
              `
              <div class="ui-head">
                <div class="ui-title">Catálogo</div>
                <span class="ui-tag">Productos</span>
              </div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Referencia A</span></div><span class="ui-sub">Activo</span></div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Referencia B</span></div><span class="ui-sub">Activo</span></div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot" style="background:#141517"></span><span>Referencia C</span></div><span class="ui-sub">Catálogo</span></div>
              <div class="ui-capture-badge"><span>Captura</span><span>catálogo</span></div>
              `,
              { size: "sm" }
            )}
            ${phoneShell(
              `
              <div class="ui-head">
                <div>
                  <div class="ui-sub">Gestión de negocios</div>
                  <div class="ui-title">Dashboard</div>
                </div>
                <span class="ui-tag">Móvil</span>
              </div>
              <div class="ui-card ui-card--dark">
                <div class="ui-sub" style="color:#a6abb3">Plataforma organizada</div>
                <div class="ui-title" style="margin-top:3px">Productos y ventas</div>
              </div>
              <div class="ui-grid-2">
                <div class="ui-card"><div class="ui-sub">Módulo</div><div class="ui-title">Catálogo</div></div>
                <div class="ui-card"><div class="ui-sub">Módulo</div><div class="ui-title">Ventas</div></div>
              </div>
              <div class="ui-capture-badge"><span>Captura</span><span>dashboard</span></div>
              `,
              { size: "sm" }
            )}
            ${phoneShell(
              `
              <div class="ui-head">
                <div class="ui-title">Ventas</div>
                <span class="ui-tag">Registro</span>
              </div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Movimiento comercial</span></div><span class="ui-sub">Registrado</span></div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Detalle de pedido</span></div><span class="ui-sub">Consultable</span></div>
              <div class="ui-row"><div class="ui-row__left"><span class="ui-dot" style="background:#141517"></span><span>Información cliente</span></div><span class="ui-sub">Al día</span></div>
              <div class="ui-capture-badge"><span>Captura</span><span>ventas</span></div>
              `,
              { size: "sm" }
            )}
          </div>
        `;

      case "project-gestion-dashboard":
        return desktopShell(
          "gestion-negocio / dashboard",
          ["Dashboard", "Productos", "Ventas", "Clientes"],
          `
          <div class="ui-head">
            <div>
              <div class="ui-title" style="font-size:12px">Dashboard comercial</div>
              <div class="ui-sub">Vista preparada para captura real del sistema</div>
            </div>
            <span class="ui-tag">Gestión</span>
          </div>
          <div class="ui-grid-3">
            <div class="ui-card"><div class="ui-sub">Módulo</div><div class="ui-title" style="margin-top:3px">Productos</div></div>
            <div class="ui-card"><div class="ui-sub">Módulo</div><div class="ui-title" style="margin-top:3px">Ventas</div></div>
            <div class="ui-card"><div class="ui-sub">Módulo</div><div class="ui-title" style="margin-top:3px">Información</div></div>
          </div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Acceso organizado desde computador y teléfono</span></div><span class="ui-sub">Responsive</span></div>
          <div class="ui-capture-badge"><span>Listo para incorporar captura real</span><span>gestion-dashboard</span></div>
          `,
          { activeNav: 0 }
        );

      case "project-gestion-catalog":
        return desktopShell(
          "gestion-negocio / catalogo",
          ["Dashboard", "Productos", "Ventas", "Clientes"],
          `
          <div class="ui-head">
            <div>
              <div class="ui-title" style="font-size:12px">Catálogo de productos</div>
              <div class="ui-sub">Administración centralizada de referencias</div>
            </div>
            <span class="ui-tag">Catálogo</span>
          </div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Organización por categorías y referencias</span></div><span class="ui-sub">Editable</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Consulta rápida desde escritorio o móvil</span></div><span class="ui-sub">Accesible</span></div>
          <div class="ui-capture-badge"><span>Listo para incorporar captura real</span><span>gestion-catalogo</span></div>
          `,
          { activeNav: 1 }
        );

      case "project-gestion-sales":
        return desktopShell(
          "gestion-negocio / ventas",
          ["Dashboard", "Productos", "Ventas", "Clientes"],
          `
          <div class="ui-head">
            <div>
              <div class="ui-title" style="font-size:12px">Gestión de ventas</div>
              <div class="ui-sub">Registro y consulta de información comercial</div>
            </div>
            <span class="ui-tag">Ventas</span>
          </div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Registro estructurado de operaciones de venta</span></div><span class="ui-sub">Ordenado</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Historial consultable en cualquier momento</span></div><span class="ui-sub">Disponible</span></div>
          <div class="ui-capture-badge"><span>Listo para incorporar captura real</span><span>gestion-ventas</span></div>
          `,
          { activeNav: 2 }
        );

      case "project-agenda-dev":
      default:
        return phoneShell(
          `
          <div class="ui-head">
            <div>
              <div class="ui-sub">Proyecto en progreso</div>
              <div class="ui-title">AGENTX Agenda</div>
            </div>
            <span class="ui-tag ui-tag--lime">En desarrollo</span>
          </div>
          <div class="ui-card" style="background:#faf9f6">
            <div class="ui-sub">Enfoque</div>
            <div class="ui-title" style="margin-top:3px">Compromisos y planificación</div>
            <div class="ui-sub" style="margin-top:4px">Estructura conceptual en construcción para organización personal y operativa.</div>
          </div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot"></span><span>Agenda de actividades</span></div><span class="ui-sub">En curso</span></div>
          <div class="ui-row"><div class="ui-row__left"><span class="ui-dot" style="background:#8f959e"></span><span>Planificación operativa</span></div><span class="ui-sub">En curso</span></div>
          <div class="ui-capture-badge"><span>Producto en desarrollo</span><span>próximamente</span></div>
          `,
          { size: "lg" }
        );
    }
  }

  return {
    renderServiceMockup,
    renderProjectView,
  };
})();
