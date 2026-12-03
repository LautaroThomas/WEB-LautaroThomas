// =========================================================
// Todo el contenido de la web vive acá.
// Para actualizar el CV, editá este archivo (no hace falta tocar componentes).
// =========================================================

export const profile = {
  firstName: "Lautaro",
  lastName: "Thomas",
  fullName: "Lautaro Thomas Gómez",
  role: "Backend Developer",
  stackLine: ".NET & Java",
  location: "Buenos Aires, AR",
  lead:
    "Desarrollo backends confiables, migro sistemas de escritorio a tecnología moderna y diseño APIs que aguantan el día a día.",
  status: "Disponible para proyectos",
  now: [".NET 9 + WinUI · Centum", "Java + Angular · CONICET"],
  focus: "Backend / ERPs / APIs",
  email: "lautarothomas133@gmail.com",
  // WhatsApp: número con código de país, sin "+" ni espacios
  whatsapp: "5491166433200",
  whatsappMessage: "Hola Lautaro! Vi tu web y quería hablar con vos sobre un proyecto.",
  linkedin: "https://www.linkedin.com/in/lautaro-thomas-g%C3%B3mez-b34078169/",
  github: "https://github.com/LautaroThomas",
  cvFile: "cv-lautaro-thomas.pdf",
};

export const about = {
  title: ["Buen código.", "Mejores sistemas."],
  paragraphs: [
    "Soy <strong>Lautaro Thomas Gómez</strong>, desarrollador backend y estudiante de Ingeniería en Informática en la UNLaM, con una base analítica que viene de la Ingeniería Industrial.",
    "Trabajo en ecosistemas <strong>.NET (9 / Core)</strong> y <strong>Java / Angular</strong>. Me especializo en mantenimiento de ERPs, migraciones de sistemas de escritorio y desarrollo de APIs escalables bajo metodologías ágiles.",
  ],
  dailyStack: ["C#", ".NET 9", "WinUI", "SQL Server", "PostgreSQL", "EF Core", "Java", "Angular"],
};

// Fecha del primer trabajo: se usa para calcular los años de experiencia
const CAREER_START = new Date(2023, 1, 1); // Feb 2023

export const yearsOfExperience = () =>
  Math.floor((Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 3600 * 1000));

// Tecnologías que pasan en la cinta infinita
export const marquee = [
  "C#", ".NET 9", "WinUI", "SQL Server", "PostgreSQL", "Entity Framework",
  "LINQ", "Java", "Spring", "Angular", "React", "xUnit", "Power BI", "Git",
];

export const experience = [
  {
    company: "Wollej Labs",
    role: "Backend Developer",
    from: "Feb 2025",
    to: "May 2026",
    current: false,
    tags: ["Contractor"],
    points: [
      "Migración tecnológica de sistemas de escritorio hacia .NET 9 y WinUI.",
      "Diseño y consumo de APIs para integrar servicios en tiempo real.",
      "Mejoras de performance en el procesamiento de datos del lado del servidor.",
    ],
    tech: [".NET 9", "WinUI", "APIs REST"],
  },
  {
    company: "Centum Suite",
    role: "Backend Developer",
    from: "Nov 2024",
    to: "Actualidad",
    current: true,
    tags: ["ERP"],
    points: [
      "Mantenimiento y desarrollo evolutivo de un sistema ERP.",
      "Implementación de soluciones con .NET 9, WinUI y SQL Server.",
    ],
    tech: [".NET 9", "WinUI", "SQL Server"],
  },
  {
    company: "CONICET",
    role: "Desarrollador Backend",
    from: "Sept 2023",
    to: "Actualidad",
    current: true,
    tags: ["Investigación"],
    points: ["Desarrollo de módulos con Java 8, Angular y PostgreSQL."],
    tech: ["Java 8", "Angular", "PostgreSQL"],
  },
  {
    company: "BlockBuilder.Tech",
    role: "Backend Developer",
    from: "Sept 2023",
    to: "Feb 2024",
    tags: ["APIs", "Base de datos"],
    points: [
      "Desarrollo y modificación de APIs en .NET Core 7/8.",
      "Optimización de base de datos con scripts complejos en PostgreSQL.",
    ],
    tech: [".NET Core 7/8", "PostgreSQL"],
  },
  {
    company: "Byter SA",
    role: "Desarrollador Trainee",
    from: "Feb 2023",
    to: "Ago 2023",
    tags: ["Trainee", "Microservicios"],
    points: [
      "Implementación de microservicios con .NET Core 6 y ReactJS.",
      "Gestión de datos con PostgreSQL.",
    ],
    tech: [".NET Core 6", "ReactJS", "PostgreSQL"],
  },
];

// Proyectos destacados.
// image: archivo en public/proyectos/ (si no hay, se muestra el ícono)
// url / repo: dejar en null para que no aparezca el link
export const projects = [
  {
    name: "pg-service",
    title: "PG Service",
    kind: "Cliente · Freelance",
    status: "Web lista · Gestión en desarrollo",
    statusTone: "accent",
    image: null,
    logo: "proyectos/pg-service-logo.svg",
    brand: ["#1A5CE5", "#0D2F7D"],
    icon: "nodes",
    description:
      "Web para una empresa de instalación y service de aire acondicionado. El cliente quería presencia online y un canal directo de contacto; la arquitectura ya está pensada para que crezca a un sistema de gestión con clientes, agenda de turnos y órdenes de servicio.",
    highlights: ["Landing estática optimizada para SEO", "API en .NET + SQL Server dockerizada", "Base para turnos y órdenes de servicio"],
    stack: ["Next.js", "React", ".NET", "SQL Server", "Docker"],
    url: null,
    repo: null,
  },
  {
    name: "adapt-windows",
    title: "Adapt para Windows",
    kind: "Wollej Labs · Contractor",
    status: "Finalizado",
    image: null,
    logo: "proyectos/adapt-logo.svg",
    brand: ["#2B2A27", "#0B0B0A"],
    icon: "chat",
    description:
      "Cliente nativo de Windows para Adapt, una plataforma de asistentes y agentes de IA. Llevé la experiencia de la app de iOS a escritorio: conversaciones con respuestas en tiempo real, tareas de agentes y apps embebidas.",
    highlights: ["Streaming de respuestas en tiempo real (SSE)", "Timeline de tareas, artefactos y visor de PDF", "Paridad de funciones con la app de iOS"],
    stack: ["C#", ".NET", "WinUI 3", "MVVM", "WebView2"],
    url: null,
    repo: null,
    privateNote: "Código privado del cliente",
  },
  {
    name: "fotografa",
    title: "Portfolio de fotógrafa",
    kind: "Cliente · Freelance",
    status: "En progreso",
    image: "proyectos/fotografa.jpg",
    imagePosition: "center 30%",
    icon: "frame",
    description:
      "Web para una fotógrafa gastronómica y de retrato: portfolio visual por categorías y galerías privadas para que cada cliente vea y descargue sus fotos.",
    highlights: ["Galerías con base de datos propia", "Backend serverless en el edge", "Diseño centrado en la imagen"],
    stack: ["React", "Vite", "Cloudflare Workers", "D1"],
    url: null,
    repo: null,
  },
  {
    name: "crismar",
    title: "Crismar · Pastas artesanales",
    kind: "Cliente · Freelance",
    status: "En progreso",
    image: "proyectos/crismar.jpg",
    icon: "frame",
    description:
      "Landing para una fábrica de pastas caseras: catálogo de productos por categoría, menú del día y pedidos directos por WhatsApp. Todo el contenido se edita desde archivos de datos, sin tocar código.",
    highlights: ["Catálogo con categorías y variedades", "Pedidos por WhatsApp", "Contenido editable sin programar"],
    stack: ["Next.js", "React", "Tailwind", "TypeScript"],
    url: null,
    repo: null,
  },
];

export const skills = [
  { label: "Lenguajes / Frameworks", items: [".NET 9", ".NET Core", "C#", "Java (Spring)", "Angular", "ReactJS"] },
  { label: "Bases de datos", items: ["SQL Server", "PostgreSQL", "Entity Framework (Fluent API)"] },
  { label: "Herramientas", items: ["WinUI", "LINQ", "NUnit / xUnit", "Power BI", "GitLab", "Git"] },
  { label: "Idiomas", items: ["Español — nativo", "Inglés — B1"] },
];

export const education = [
  {
    period: "Abr 2022 — Presente",
    title: "Ingeniería en Informática",
    place: "Universidad Nacional de La Matanza",
    badge: "En curso",
    accent: true,
  },
  {
    period: "Abr 2016 — 2021",
    title: "Ingeniería Industrial",
    place: "Universidad Nacional de La Matanza · Ciclo básico completo",
    badge: "Base analítica",
  },
];
