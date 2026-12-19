/* ==========================================================================
   Structured Content & Configuration — Jesús Viloria · Soluciones Digitales
   ========================================================================== */

window.JV_DATA = {
  whatsapp: {
    phone: "573016865100",
    display: "+57 301 686 5100",
    messages: {
      advisory:
        "Hola Jesús, vi tu página de soluciones digitales y quisiera contarte una necesidad que tengo para conocer cómo podrías ayudarme.",
      demo:
        "Hola Jesús, me gustaría conocer una demostración de alguna de las soluciones digitales que desarrollas. ¿Podemos coordinar una reunión gratuita?",
      collab:
        "Hola Jesús, vi tu página de soluciones digitales y me gustaría conversar sobre una posible colaboración para proyectos con clientes.",
    },
  },

  services: [
    {
      id: "apps",
      num: "01",
      title: "Desarrollo de aplicaciones web y móviles",
      description:
        "Aplicaciones personalizadas para facilitar actividades, administrar información y ofrecer experiencias digitales claras desde cualquier dispositivo.",
      problem:
        "Cuando tus clientes o tu equipo dependen de llamadas, mensajes sueltos o procesos manuales para completar tareas cotidianas.",
      examples: [
        "Aplicaciones para clientes",
        "Aplicaciones internas para empresas",
        "Plataformas de autoservicio",
        "Herramientas de productividad",
      ],
      visualType: "service-apps",
      visualLabel: "Vista ilustrativa · Aplicación móvil y web",
      visualNote: "Experiencia clara para clientes o equipos operativos desde el teléfono.",
    },
    {
      id: "admin",
      num: "02",
      title: "Sistemas administrativos y de gestión",
      description:
        "Software diseñado para organizar, centralizar y controlar las operaciones diarias de un negocio en una sola plataforma.",
      problem:
        "Información comercial dispersa entre cuadernos, hojas de cálculo y chats que dificulta tomar decisiones con claridad.",
      examples: [
        "Gestión de productos",
        "Control de ventas",
        "Inventarios",
        "Administración de clientes",
        "Paneles administrativos",
        "Reportes y seguimiento",
      ],
      visualType: "service-admin",
      visualLabel: "Vista ilustrativa · Panel administrativo",
      visualNote: "Control ordenado de productos, ventas, clientes e inventario.",
    },
    {
      id: "ai",
      num: "03",
      title: "Inteligencia artificial y agentes inteligentes",
      description:
        "Asistentes capaces de interactuar con personas, comprender solicitudes y ejecutar procesos mediante herramientas e integraciones.",
      problem:
        "Consultas frecuentes y oportunidades comerciales que se enfrían o se acumulan cuando no puedes responder de inmediato.",
      examples: [
        "Atención inteligente por WhatsApp",
        "Asistentes comerciales",
        "Agentes de atención al cliente",
        "Gestión de consultas y solicitudes",
        "Asistentes especializados",
      ],
      visualType: "service-ai",
      visualLabel: "Vista ilustrativa · Asistente inteligente por WhatsApp",
      visualNote: "Conversaciones naturales conectadas con la operación real de tu negocio.",
    },
    {
      id: "automation",
      num: "04",
      title: "Automatización de procesos",
      description:
        "Diseño de flujos que permiten reducir tareas repetitivas, procesar información automáticamente y conectar diferentes actividades.",
      problem:
        "Horas valiosas invertidas cada semana en copiar datos, enviar avisos manuales o hacer seguimiento repetitivo.",
      examples: [
        "Automatización de tareas",
        "Procesamiento de información",
        "Notificaciones automáticas",
        "Seguimiento de solicitudes",
        "Integración de herramientas",
      ],
      visualType: "service-automation",
      visualLabel: "Vista ilustrativa · Flujo automatizado",
      visualNote: "Procesos conectados que se ejecutan solos y te avisan cuando se requiere acción.",
    },
    {
      id: "integrations",
      num: "05",
      title: "Integraciones entre plataformas y APIs",
      description:
        "Conexión entre diferentes sistemas y servicios para intercambiar información con precisión y coordinar procesos sin fricción.",
      problem:
        "Herramientas útiles que funcionan bien por separado, pero obligan a duplicar trabajo porque no se comunican entre sí.",
      examples: [
        "Conexión entre sistemas existentes",
        "Sincronización de datos",
        "Integración con mensajería y formularios",
        "Intercambio seguro mediante APIs",
      ],
      visualType: "service-integrations",
      visualLabel: "Vista ilustrativa · Conexión entre plataformas",
      visualNote: "Tus herramientas trabajando en conjunto con información siempre actualizada.",
    },
    {
      id: "platforms",
      num: "06",
      title: "Plataformas digitales personalizadas",
      description:
        "Desarrollo de soluciones construidas a la medida de modelos de negocio, flujos operativos o servicios específicos.",
      problem:
        "Software genérico del mercado que no se adapta a tu forma real de operar o te obliga a cambiar procesos que ya funcionan.",
      examples: [
        "Portales privados para clientes",
        "Plataformas de reservas y servicios",
        "Herramientas para modelos de negocio propios",
        "Digitalización de operaciones específicas",
      ],
      visualType: "service-platforms",
      visualLabel: "Vista ilustrativa · Plataforma digital a medida",
      visualNote: "Funcionalidad diseñada alrededor de cómo opera realmente tu proyecto.",
    },
    {
      id: "consulting",
      num: "07",
      title: "Consultoría y asesoría tecnológica",
      description:
        "Análisis de necesidades y orientación práctica para identificar qué herramientas, sistemas o tecnologías aportan mayor valor.",
      problem:
        "Tener una idea o un cuello de botella claro, pero no saber por dónde empezar ni qué camino técnico conviene elegir.",
      examples: [
        "Análisis de necesidades y procesos",
        "Definición clara de alcance",
        "Evaluación de herramientas y opciones",
        "Plan de implementación por etapas",
      ],
      visualType: "service-consulting",
      visualLabel: "Vista ilustrativa · Hoja de ruta tecnológica",
      visualNote: "Claridad antes de invertir: qué construir, cómo y en qué orden.",
    },
  ],

  scenarios: [
    {
      id: "sc-1",
      num: "01",
      need: "Quiero atender a mis clientes incluso cuando no puedo responder.",
      category: "Inteligencia artificial · WhatsApp",
      solution:
        "Implementamos un asistente inteligente conectado a tu canal de atención que responde preguntas frecuentes, comparte información de tus productos o servicios y registra cada solicitud para que nunca pierdas un contacto.",
      points: [
        "Atención inmediata fuera de horario o en momentos de alta demanda.",
        "Respuestas alineadas con la información real de tu negocio.",
        "Registro ordenado de solicitudes listas para tu seguimiento.",
      ],
    },
    {
      id: "sc-2",
      num: "02",
      need: "Necesito organizar las citas y reservas de mi negocio.",
      category: "Plataforma de agenda · Automatización",
      solution:
        "Creamos un sistema donde tus clientes consultan disponibilidad y reservan sin cruces de horarios, mientras tú visualizas tus compromisos en un solo panel con recordatorios automáticos.",
      points: [
        "Disponibilidad organizada sin mensajes interminables para cuadrar horas.",
        "Confirmaciones y recordatorios automáticos para reducir ausencias.",
        "Vista clara del día y la semana desde tu teléfono o computador.",
      ],
    },
    {
      id: "sc-3",
      num: "03",
      need: "Quiero administrar mis productos y ventas desde el teléfono.",
      category: "Gestión comercial · Aplicación móvil/web",
      solution:
        "Desarrollamos una herramienta accesible desde el celular para registrar productos, actualizar precios, anotar ventas y consultar el estado de tu operación en cualquier momento.",
      points: [
        "Interfaz pensada para usarse rápido desde el teléfono.",
        "Catálogo y registro de ventas siempre sincronizados.",
        "Información comercial accesible sin depender de una oficina.",
      ],
    },
    {
      id: "sc-4",
      num: "04",
      need: "Necesito controlar mi inventario.",
      category: "Sistema administrativo",
      solution:
        "Construimos un módulo de inventario adaptado a tus productos para llevar entradas, salidas y existencias actualizadas, evitando quiebres de stock o desorden en bodega.",
      points: [
        "Seguimiento claro de entradas, salidas y disponibilidad.",
        "Alertas tempranas cuando un producto está por agotarse.",
        "Historial ordenado para revisar movimientos sin hojas sueltas.",
      ],
    },
    {
      id: "sc-5",
      num: "05",
      need: "Quiero automatizar tareas repetitivas.",
      category: "Automatización · Integraciones",
      solution:
        "Analizamos las actividades que repites cada día y diseñamos flujos automáticos que procesan datos, envían notificaciones y actualizan tus herramientas sin intervención manual.",
      points: [
        "Menos errores por transcripción manual entre plataformas.",
        "Notificaciones y seguimientos que se disparan en el momento justo.",
        "Más tiempo disponible para atender clientes y hacer crecer el negocio.",
      ],
    },
    {
      id: "sc-6",
      num: "06",
      need: "Necesito una aplicación para mis clientes.",
      category: "Aplicaciones web y móviles",
      solution:
        "Diseñamos y construimos una aplicación clara y funcional donde tus clientes puedan consultar información, hacer solicitudes, ver su historial o interactuar directamente con tu servicio.",
      points: [
        "Experiencia moderna y fácil de usar para cualquier persona.",
        "Identidad visual alineada con tu marca o negocio.",
        "Escalable para sumar nuevas funciones a medida que creces.",
      ],
    },
    {
      id: "sc-7",
      num: "07",
      need: "Quiero centralizar la información de mi negocio.",
      category: "Sistemas de gestión · Integraciones",
      solution:
        "Reunimos en una plataforma organizada los datos que hoy están repartidos en chats, archivos y herramientas separadas, con accesos claros y reportes comprensibles.",
      points: [
        "Una sola fuente confiable para clientes, operaciones y seguimiento.",
        "Integración con herramientas que ya utilizas en tu día a día.",
        "Consulta rápida de información clave sin buscar en múltiples sitios.",
      ],
    },
    {
      id: "sc-8",
      num: "08",
      need: "Tengo una idea y necesito convertirla en una aplicación funcional.",
      category: "Consultoría · Desarrollo a medida",
      solution:
        "Te acompaño desde el análisis inicial para aterrizar tu idea, definir una primera versión viable y construir una herramienta funcional lista para probar y evolucionar.",
      points: [
        "Acompañamiento práctico sin lenguaje técnico innecesario.",
        "Definición clara de etapas, alcance y prioridades.",
        "Producto funcional construido paso a paso con visibilidad constante.",
      ],
    },
  ],

  projects: [
    {
      id: "agentx-comercial",
      index: "PROYECTO 01",
      name: "AGENTX Comercial",
      categories: ["Inteligencia artificial", "Gestión comercial"],
      status: null,
      description:
        "Sistema inteligente diseñado para apoyar la atención de clientes, responder consultas, compartir información comercial y facilitar la gestión de solicitudes.",
      modules: [
        "Interfaz de conversación",
        "Atención y respuesta comercial",
        "Gestión de solicitudes",
      ],
      ctaType: "demo",
      ctaLabel: "Solicitar demostración gratuita",
      views: [
        {
          id: "chat",
          label: "Conversación",
          title: "Interfaz de conversación",
          caption: "Flujo de atención comercial y respuesta a consultas de clientes.",
          renderType: "project-agentx-chat",
          image: null, // Reemplazar con "assets/captures/agentx-comercial-chat.webp" al incorporar captura real
        },
        {
          id: "atencion",
          label: "Ejemplo de atención",
          title: "Ejemplo de atención y catálogo",
          caption: "Compartición de información comercial y captura ordenada de solicitudes.",
          renderType: "project-agentx-flow",
          image: null, // Reemplazar con "assets/captures/agentx-comercial-atencion.webp"
        },
        {
          id: "panel",
          label: "Panel de gestión",
          title: "Herramientas de gestión y seguimiento",
          caption: "Espacio preparado para visualizar la captura real del panel administrativo.",
          renderType: "project-agentx-panel",
          image: null, // Reemplazar con "assets/captures/agentx-comercial-panel.webp"
        },
      ],
    },
    {
      id: "sistema-gestion",
      index: "PROYECTO 02",
      name: "Sistema de gestión de negocios",
      categories: ["Administración", "Gestión comercial"],
      status: null,
      description:
        "Sistema digital para administrar productos, ventas e información comercial desde una plataforma organizada y accesible.",
      modules: [
        "Dashboard",
        "Catálogo de productos",
        "Gestión de ventas",
        "Interfaces móviles",
      ],
      ctaType: "demo",
      ctaLabel: "Solicitar demostración gratuita",
      views: [
        {
          id: "movil",
          label: "Vistas móviles",
          title: "Interfaces móviles de gestión",
          caption: "Composición multipantalla para consultar catálogo, ventas y resumen comercial.",
          renderType: "project-gestion-phones",
          image: null, // Reemplazar con "assets/captures/gestion-movil.webp"
        },
        {
          id: "dashboard",
          label: "Dashboard",
          title: "Panel general de operación",
          caption: "Vista de escritorio preparada para incorporar la captura real del dashboard.",
          renderType: "project-gestion-dashboard",
          image: null, // Reemplazar con "assets/captures/gestion-dashboard.webp"
        },
        {
          id: "catalogo",
          label: "Catálogo",
          title: "Catálogo de productos",
          caption: "Administración clara de referencias, categorías y disponibilidad.",
          renderType: "project-gestion-catalog",
          image: null, // Reemplazar con "assets/captures/gestion-catalogo.webp"
        },
        {
          id: "ventas",
          label: "Ventas",
          title: "Gestión de ventas",
          caption: "Registro y seguimiento organizado de movimientos comerciales.",
          renderType: "project-gestion-sales",
          image: null, // Reemplazar con "assets/captures/gestion-ventas.webp"
        },
      ],
    },
    {
      id: "agentx-agenda",
      index: "PROYECTO 03",
      name: "AGENTX Agenda",
      categories: ["Organización", "Productividad"],
      status: "EN DESARROLLO",
      description:
        "Una solución enfocada en organizar compromisos, actividades y procesos de planificación personal y operativa.",
      devInvitation:
        "¿Quieres conocer más sobre este proyecto o explorar una solución similar? Solicita una demostración gratuita.",
      modules: ["Organización de compromisos", "Planificación operativa"],
      ctaType: "demo",
      ctaLabel: "Solicitar demostración gratuita",
      views: [
        {
          id: "preview",
          label: "Vista conceptual",
          title: "AGENTX Agenda · En desarrollo",
          caption: "Solución actualmente en construcción. Disponible para conversar sobre su enfoque o adaptar una solución similar.",
          renderType: "project-agenda-dev",
          image: null, // Reemplazar con "assets/captures/agentx-agenda-vista.webp" cuando esté lista
        },
      ],
    },
  ],
};
