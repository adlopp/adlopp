// Edita este array para añadir, quitar o modificar certificaciones.
// title, summary, duration y description son bilingües: { es: "...", en: "..." }
//   summary: frase corta para la tarjeta; description: texto completo de la ficha
//   duration (opcional): horas, o tipo si es solo asistencia ("Asistencia · 6 h")
const CERTIFICATIONS = [
  {
    id: "claude-101",
    title: { es: "Claude 101", en: "Claude 101" },
    issuer: "Anthropic Education",
    date: "2026-06-23",
    credentialId: "2gm4xwv2uo4o",
    credentialUrl: "https://verify.skilljar.com/c/2gm4xwv2uo4o",
    image: "assets/claude-logo.svg",
    summary: {
      es: "La IA de Claude aplicada al trabajo diario.",
      en: "Claude's AI applied to everyday work."
    },
    description: {
      es: "Uso de Claude, el asistente de IA de Anthropic, en el trabajo diario: cómo pedirle las cosas para obtener mejores resultados, organizar el trabajo en proyectos, conectarlo con otras herramientas e investigar temas a fondo.",
      en: "Using Claude, Anthropic's AI assistant, for everyday work: how to ask for better results, organize work into projects, connect it to other tools and research topics in depth."
    }
  },
  {
    id: "claude-code-101",
    title: { es: "Claude Code 101", en: "Claude Code 101" },
    issuer: "Anthropic Education",
    date: "2026-08-03",
    credentialId: "sncscqezusme",
    credentialUrl: "https://verify.skilljar.com/c/sncscqezusme",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Programar con ayuda de un agente de IA.",
      en: "Programming with the help of an AI agent."
    },
    description: {
      es: "Programación con Claude Code, un agente de IA que trabaja sobre el propio código: instalación, flujo de trabajo (explorar, planificar, programar y guardar los cambios), revisión de código y conexión con herramientas externas.",
      en: "Programming with Claude Code, an AI agent that works directly on your code: setup, workflow (explore, plan, code and commit), code review and connecting external tools."
    }
  },
  {
    id: "claude-cowork-intro",
    title: { es: "Introducción a Claude Cowork", en: "Introduction to Claude Cowork" },
    issuer: "Anthropic Education",
    date: "2026-08-04",
    credentialId: "mnjrqrdcjvab",
    credentialUrl: "https://verify.skilljar.com/c/mnjrqrdcjvab",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Delegar en la IA tareas con archivos y aplicaciones.",
      en: "Handing tasks with files and apps over to AI."
    },
    description: {
      es: "Uso de Claude Cowork para delegar en la IA tareas de varios pasos con archivos y aplicaciones: primeros encargos, instrucciones permanentes, uso en el navegador y en Microsoft 365, y buenas prácticas de seguridad.",
      en: "Using Claude Cowork to hand multi-step tasks with files and apps over to AI: first tasks, standing instructions, use in the browser and Microsoft 365, and good safety practices."
    }
  },
  {
    id: "claude-platform-101",
    title: { es: "Claude Platform 101", en: "Claude Platform 101" },
    issuer: "Anthropic Education",
    date: "2026-08-04",
    credentialId: "q3p5pr9om79p",
    credentialUrl: "https://verify.skilljar.com/c/q3p5pr9om79p",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Crear aplicaciones y agentes con la IA de Claude.",
      en: "Building applications and agents with Claude's AI."
    },
    description: {
      es: "Desarrollo de aplicaciones con la IA de Claude desde cero: cómo se le envían peticiones, qué modelo elegir según coste y velocidad, y cómo crear agentes que usan herramientas para completar tareas.",
      en: "Building applications with Claude's AI from the ground up: how to send requests, which model to choose based on cost and speed, and how to create agents that use tools to complete tasks."
    }
  },
  {
    id: "ai-fluency-framework-foundations",
    title: {
      es: "Fluidez en IA: Marco y Fundamentos",
      en: "AI Fluency: Framework & Foundations"
    },
    issuer: "Anthropic Education",
    date: "2026-08-06",
    credentialId: "wejcyjy8xfqn",
    credentialUrl: "https://verify.skilljar.com/c/wejcyjy8xfqn",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Trabajar con IA de forma eficaz, ética y segura.",
      en: "Working with AI effectively, ethically and safely."
    },
    description: {
      es: "Bases para trabajar con IA de forma eficaz, ética y segura: cómo funciona la IA generativa, qué tareas delegar en ella, cómo describirle lo que se necesita y cómo evaluar sus respuestas con criterio.",
      en: "Foundations for working with AI effectively, ethically and safely: how generative AI works, which tasks to delegate to it, how to describe what you need and how to judge its answers."
    }
  },
  {
    id: "claude-code-in-action",
    title: { es: "Claude Code en acción", en: "Claude Code in Action" },
    issuer: "Anthropic Education",
    date: "2026-08-04",
    credentialId: "pek4jran2q7x",
    credentialUrl: "https://verify.skilljar.com/c/pek4jran2q7x",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Automatizar tareas de programación y verificar los resultados.",
      en: "Automating programming tasks and verifying the results."
    },
    description: {
      es: "Uso avanzado de Claude Code en proyectos de software: guiar sesiones de trabajo largas, fijar reglas que la IA debe cumplir, automatizar tareas repetitivas, integrarlo con GitHub y comprobar los resultados.",
      en: "Advanced use of Claude Code in software projects: steering long sessions, setting rules the AI must follow, automating repetitive tasks, integrating it with GitHub and verifying the results."
    }
  },
  {
    id: "claude-api-building",
    title: {
      es: "Construyendo con la API de Claude",
      en: "Building with the Claude API"
    },
    issuer: "Anthropic Education",
    date: "2026-08-11",
    credentialId: "9mpfhrav4bbe",
    credentialUrl: "https://verify.skilljar.com/c/9mpfhrav4bbe",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Integrar la IA en aplicaciones propias.",
      en: "Integrating AI into your own applications."
    },
    description: {
      es: "Integración de la IA de Claude en aplicaciones propias mediante su API: conversaciones, diseño y evaluación de instrucciones (prompts), uso de herramientas, respuestas basadas en documentos (RAG) y agentes.",
      en: "Integrating Claude's AI into your own applications through its API: conversations, prompt design and evaluation, tool use, document-based answers (RAG) and agents."
    }
  },
  {
    id: "mcp-introduction",
    title: {
      es: "Introducción al Model Context Protocol",
      en: "Introduction to Model Context Protocol"
    },
    issuer: "Anthropic Education",
    date: "2026-08-11",
    credentialId: "8odtdrtjc8gv",
    credentialUrl: "https://verify.skilljar.com/c/8odtdrtjc8gv",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Conectar la IA con datos y herramientas externas.",
      en: "Connecting AI to external data and tools."
    },
    description: {
      es: "Fundamentos de MCP, el estándar que conecta la IA con datos y herramientas externas: cómo crear en Python los servidores y clientes que hacen esa conexión, y cómo probarlos y depurarlos.",
      en: "Fundamentals of MCP, the standard that connects AI to external data and tools: how to build the servers and clients behind that connection in Python, and how to test and debug them."
    }
  },
  {
    id: "generation-rpa",
    title: {
      es: "Automatización de Procesos, RPA",
      en: "Process Automation, RPA"
    },
    issuer: "Fundación Generation España",
    date: "2024-06-28",
    credentialId: "",
    credentialUrl: "assets/generation-rpa-cert.pdf",
    image: "assets/generation-logo.png",
    summary: {
      es: "Robots de software que hacen tareas repetitivas, con UiPath.",
      en: "Software robots that handle repetitive tasks, with UiPath."
    },
    duration: { es: "233 h", en: "233 h" },
    description: {
      es: "Formación de 233 horas en automatización robótica de procesos (RPA): modelado BPMN, VB.NET y UiPath Developer I y II.",
      en: "233-hour training in robotic process automation (RPA): BPMN modeling, VB.NET, and UiPath Developer I and II."
    }
  },
  {
    id: "ai-fluency-educators",
    title: {
      es: "Fluidez en IA para educadores",
      en: "AI Fluency for educators"
    },
    issuer: "Anthropic Education",
    date: "2026-08-12",
    credentialId: "7i9oah74i9ry",
    credentialUrl: "https://verify.skilljar.com/c/7i9oah74i9ry",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Usar la IA para diseñar cursos y materiales.",
      en: "Using AI to design courses and materials."
    },
    description: {
      es: "Aplicación de la IA a la enseñanza: cómo usarla para diseñar cursos, definir objetivos de aprendizaje y preparar materiales y actividades.",
      en: "Applying AI to teaching: how to use it to design courses, define learning outcomes and prepare materials and assignments."
    }
  },
  {
    id: "ai-fluency-students",
    title: {
      es: "Fluidez en IA para estudiantes",
      en: "AI Fluency for students"
    },
    issuer: "Anthropic Education",
    date: "2026-08-12",
    credentialId: "h4yub3hixmdf",
    credentialUrl: "https://verify.skilljar.com/c/h4yub3hixmdf",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Usar la IA de forma responsable para estudiar.",
      en: "Using AI responsibly for studying."
    },
    description: {
      es: "Uso responsable de la IA para estudiar y planificar la carrera profesional: la IA como apoyo al aprendizaje, sin dejar de tener el control ni el criterio propio.",
      en: "Responsible use of AI for studying and career planning: AI as a learning partner while staying in control and keeping your own judgment."
    }
  },
  {
    id: "mcp-advanced-topics",
    title: {
      es: "Model Context Protocol: Temas avanzados",
      en: "Model Context Protocol: Advanced Topics"
    },
    issuer: "Anthropic Education",
    date: "2026-08-12",
    credentialId: "otspk6e5atbx",
    credentialUrl: "https://verify.skilljar.com/c/otspk6e5atbx",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Conexiones avanzadas entre la IA y otros sistemas.",
      en: "Advanced connections between AI and other systems."
    },
    description: {
      es: "Desarrollo avanzado con MCP, el estándar que conecta la IA con datos y herramientas externas: avisos de progreso, permisos de acceso a archivos, formas de comunicación entre cliente y servidor, y preparación para producción.",
      en: "Advanced development with MCP, the standard that connects AI to external data and tools: progress notifications, file access permissions, client-server communication methods and preparing for production."
    }
  },
  {
    id: "claude-amazon-bedrock",
    title: {
      es: "Claude con Amazon Bedrock",
      en: "Claude with Amazon Bedrock"
    },
    issuer: "Anthropic Education",
    date: "2026-08-18",
    credentialId: "zf5og5dfvbnk",
    credentialUrl: "https://verify.skilljar.com/c/zf5og5dfvbnk",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Crear aplicaciones con IA en la nube de Amazon.",
      en: "Building AI applications in Amazon's cloud."
    },
    description: {
      es: "Desarrollo de aplicaciones con la IA de Claude en Amazon Bedrock, el servicio de IA de la nube de Amazon (AWS): conversaciones, uso de herramientas, respuestas basadas en documentos (RAG), agentes y evaluación de resultados.",
      en: "Building applications with Claude's AI on Amazon Bedrock, the AI service in Amazon's cloud (AWS): conversations, tool use, document-based answers (RAG), agents and evaluating results."
    }
  },
  {
    id: "introduction-agent-skills",
    title: {
      es: "Introducción a Agent Skills",
      en: "Introduction to Agent Skills"
    },
    issuer: "Anthropic Education",
    date: "2026-08-18",
    credentialId: "ey5gqzj8zsra",
    credentialUrl: "https://verify.skilljar.com/c/ey5gqzj8zsra",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Enseñar a la IA a repetir una tarea siempre igual.",
      en: "Teaching AI to do a task the same way every time."
    },
    description: {
      es: "Creación de Skills, instrucciones reutilizables que enseñan a la IA de Claude a hacer una tarea siempre de la misma manera: cómo escribirlas, organizarlas, compartirlas con un equipo y resolver fallos.",
      en: "Creating Skills, reusable instructions that teach Claude's AI to do a task the same way every time: how to write them, organize them, share them with a team and troubleshoot them."
    }
  },
  {
    id: "ai-capabilities-limitations",
    title: {
      es: "Capacidades y limitaciones de la IA",
      en: "AI Capabilities and Limitations"
    },
    issuer: "Anthropic Education",
    date: "2026-08-18",
    credentialId: "x92dta3gx24b",
    credentialUrl: "https://verify.skilljar.com/c/x92dta3gx24b",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Cómo funciona la IA generativa y por qué falla.",
      en: "How generative AI works and why it fails."
    },
    description: {
      es: "Cómo funciona la IA generativa por dentro y por qué falla: cómo genera las respuestas, qué límites tienen su conocimiento y su memoria, y cómo reconocer y corregir un resultado inesperado.",
      en: "How generative AI works on the inside and why it fails: how it generates answers, the limits of its knowledge and memory, and how to recognize and correct an unexpected result."
    }
  },
  {
    id: "teaching-ai-fluency",
    title: {
      es: "Enseñar Fluidez en IA",
      en: "Teaching AI Fluency"
    },
    issuer: "Anthropic Education",
    date: "2026-08-18",
    credentialId: "kbyjewg67d68",
    credentialUrl: "https://verify.skilljar.com/c/kbyjewg67d68",
    image: "assets/claude-logo.svg",
    summary: {
      es: "Enseñar a otras personas a trabajar con IA.",
      en: "Teaching other people to work with AI."
    },
    description: {
      es: "Cómo enseñar a otras personas a trabajar con IA: enfoques para clases presenciales o guiadas, diseño de actividades, evaluación de lo aprendido y adaptación a cada materia.",
      en: "How to teach other people to work with AI: approaches for instructor-led classes, designing assignments, assessing what has been learned and adapting it to each subject."
    }
  },
  {
    id: "ai-fluency-nonprofits",
    title: {
      es: "Fluidez en IA para organizaciones sin ánimo de lucro",
      en: "AI Fluency for nonprofits"
    },
    issuer: "Anthropic Education",
    date: "2026-08-18",
    credentialId: "zmxtxscgduqz",
    credentialUrl: "https://verify.skilljar.com/c/zmxtxscgduqz",
    image: "assets/claude-logo.svg",
    summary: {
      es: "La IA en el trabajo diario de las ONG.",
      en: "AI in the everyday work of nonprofits."
    },
    description: {
      es: "Uso de la IA en organizaciones sin ánimo de lucro: investigar, redactar y analizar datos con su ayuda, proteger la privacidad e incorporarla a los procesos de trabajo.",
      en: "Using AI in nonprofit organizations: researching, writing and analyzing data with its help, protecting privacy and building it into everyday workflows."
    }
  },
  {
    id: "big-school-desarrollo-ia",
    title: {
      es: "Curso de Iniciación al Desarrollo con IA",
      en: "Introduction to AI Development Course"
    },
    issuer: "BIG school",
    date: "2025-10-15",
    credentialId: "",
    credentialUrl: "assets/big-school-cert.pdf",
    image: "assets/bigschool-logo.svg",
    summary: {
      es: "De la idea al prototipo con ayuda de la IA.",
      en: "From idea to prototype with the help of AI."
    },
    duration: { es: "Asistencia · 6 h", en: "Attendance · 6 h" },
    description: {
      es: "Tres clases en directo (6 horas) sobre desarrollo con IA: pasar de una idea a un prototipo, definir y revisar un proyecto con ayuda de la IA y automatizar tareas repetitivas. Certificado de asistencia.",
      en: "Three live classes (6 hours) on development with AI: going from an idea to a prototype, defining and reviewing a project with the help of AI and automating repetitive tasks. Attendance certificate."
    }
  },
  {
    id: "big-school-desarrollo-ia-agentes",
    title: {
      es: "Desarrollo con IA: Programa con Agentes",
      en: "AI Development: Programming with Agents"
    },
    issuer: "BIG school",
    date: "2026-06-26",
    credentialId: "",
    credentialUrl: "assets/big-school-agentes.pdf",
    image: "assets/bigschool-logo.svg",
    summary: {
      es: "Programar con agentes de IA.",
      en: "Programming with AI agents."
    },
    duration: { es: "Participación · 6 h", en: "Participation · 6 h" },
    description: {
      es: "Certificado de participación en las jornadas formativas \"Desarrollo con IA: Programa con Agentes\" de BIG school (6 horas).",
      en: "Participation certificate for BIG school's \"AI Development: Programming with Agents\" training sessions (6 hours)."
    }
  },
  {
    id: "li-azure-introduccion",
    title: {
      es: "Azure: Introducción a la nube de Microsoft",
      en: "Azure: Introduction to Microsoft Cloud"
    },
    issuer: "LinkedIn Learning",
    date: "2025-10-29",
    credentialId: "",
    credentialUrl: "https://www.linkedin.com/learning/certificates/dd527e7762ebd07176095e60373cd5395aae58e15d835611ec429c649d3bb0fd",
    image: "assets/linkedin-learning-logo.svg",
    summary: {
      es: "Servicios básicos de la nube de Microsoft.",
      en: "Core services in Microsoft's cloud."
    },
    description: {
      es: "Fundamentos de la computación en la nube con Microsoft Azure: creación de una suscripción y servicios clave de infraestructura, almacenamiento, datos, contenedores e IA. Impartido por Rodrigo Díaz Concha.",
      en: "Fundamentals of cloud computing with Microsoft Azure: creating a subscription and key services for infrastructure, storage, data, containers and AI. Taught by Rodrigo Díaz Concha."
    }
  },
  {
    id: "li-github-programadores",
    title: { es: "GitHub para programadores", en: "GitHub for Developers" },
    issuer: "LinkedIn Learning",
    date: "2023-10-27",
    credentialId: "",
    credentialUrl: "https://www.linkedin.com/learning/certificates/d587aa48f479b2c95ec9a6d6fa76f0f585042c82859be38fa5e97b19c51edec5",
    image: "assets/linkedin-learning-logo.svg",
    summary: {
      es: "Control de versiones y trabajo en equipo sobre el código.",
      en: "Version control and teamwork on code."
    },
    description: {
      es: "Control de versiones con Git y trabajo en equipo con GitHub: crear, gestionar y revisar repositorios de código compartidos. Impartido por Carlos Solís.",
      en: "Version control with Git and teamwork with GitHub: creating, managing and reviewing shared code repositories. Taught by Carlos Solís."
    }
  },
  {
    id: "li-java-esencial",
    title: { es: "Java esencial", en: "Java Essentials" },
    issuer: "LinkedIn Learning",
    date: "2023-10-23",
    credentialId: "",
    credentialUrl: "https://www.linkedin.com/learning/certificates/621dc17bcfd848bec3d8ab42000bdcd784d48ba673d5581a513464088a142547",
    image: "assets/linkedin-learning-logo.svg",
    summary: {
      es: "Bases de la programación en Java.",
      en: "The basics of programming in Java."
    },
    description: {
      es: "Fundamentos de programación en Java: tipos de datos, variables, clases, encapsulación y uso de las librerías de la plataforma. Impartido por María Puy Arrastia Lana.",
      en: "Fundamentals of programming in Java: data types, variables, classes, encapsulation and using the platform's libraries. Taught by María Puy Arrastia Lana."
    }
  },
  {
    id: "li-net-maui-esencial",
    title: { es: ".NET MAUI esencial", en: ".NET MAUI Essentials" },
    issuer: "LinkedIn Learning",
    date: "2023-10-20",
    credentialId: "",
    credentialUrl: "https://www.linkedin.com/learning/certificates/5f5b37847ab7a8884a1adf7ace6f33f7d18c11c9e940239ffc272fd3bb87a393",
    image: "assets/linkedin-learning-logo.svg",
    summary: {
      es: "Aplicaciones para móvil y escritorio con un mismo código.",
      en: "Mobile and desktop applications from a single codebase."
    },
    description: {
      es: "Creación de aplicaciones móviles y de escritorio con .NET MAUI, la plataforma multiplataforma de Microsoft: conceptos básicos, arquitectura de los proyectos y buenas prácticas. Impartido por Rodrigo Díaz Concha.",
      en: "Building mobile and desktop applications with .NET MAUI, Microsoft's cross-platform framework: core concepts, project architecture and good practices. Taught by Rodrigo Díaz Concha."
    }
  },
  {
    id: "li-csharp-trucos",
    title: { es: "C#: Trucos", en: "C#: Tips and Tricks" },
    issuer: "LinkedIn Learning",
    date: "2023-10-18",
    credentialId: "",
    credentialUrl: "https://www.linkedin.com/learning/certificates/34b0db83b2f478a25a16bf87fffca0d45ffbdf824d7f62c5e71204b293578704",
    image: "assets/linkedin-learning-logo.svg",
    summary: {
      es: "Código más claro y con mejor rendimiento.",
      en: "Clearer, better-performing code."
    },
    description: {
      es: "Técnicas para escribir código C# más claro y con mejor rendimiento: operadores, manejo de textos y otros tipos de datos, directivas de compilación y documentación. Impartido por Noemí León.",
      en: "Techniques for writing clearer, better-performing C# code: operators, handling strings and other data types, compiler directives and documentation. Taught by Noemí León."
    }
  },
  {
    id: "li-csharp-avanzado-1",
    title: { es: "C# avanzado 1", en: "Advanced C# 1" },
    issuer: "LinkedIn Learning",
    date: "2023-10-14",
    credentialId: "",
    credentialUrl: "https://www.linkedin.com/learning/certificates/72450fe17e664e9129d461ef529aace19b509377feed46687795522b8ba550f3",
    image: "assets/linkedin-learning-logo.svg",
    summary: {
      es: "Eventos, expresiones lambda y manejo de errores.",
      en: "Events, lambda expressions and error handling."
    },
    description: {
      es: "Funciones avanzadas de C# para escribir código más breve y reutilizable: delegados, eventos, expresiones lambda, tipos nulables y manejo de excepciones. Impartido por Noemí León.",
      en: "Advanced C# features for writing shorter, more reusable code: delegates, events, lambda expressions, nullable types and exception handling. Taught by Noemí León."
    }
  },
  {
    id: "li-csharp-avanzado-2",
    title: { es: "C# avanzado 2", en: "Advanced C# 2" },
    issuer: "LinkedIn Learning",
    date: "2023-10-09",
    credentialId: "",
    credentialUrl: "https://www.linkedin.com/learning/certificates/6c83621b94ae0c45a40c49995ce1b79e2bc75606b5265dfc62f4fa047cfa376f",
    image: "assets/linkedin-learning-logo.svg",
    summary: {
      es: "Consultas de datos y programación asíncrona.",
      en: "Data queries and asynchronous programming."
    },
    description: {
      es: "Segunda parte de C# avanzado: consultas de datos con LINQ, programación asíncrona, expresiones regulares y manejo de excepciones. Impartido por Noemí León.",
      en: "Second part of advanced C#: querying data with LINQ, asynchronous programming, regular expressions and exception handling. Taught by Noemí León."
    }
  },
  {
    id: "li-csharp-esencial-2020",
    title: { es: "C# esencial (2020)", en: "C# Essentials (2020)" },
    issuer: "LinkedIn Learning",
    date: "2023-10-06",
    credentialId: "",
    credentialUrl: "https://www.linkedin.com/learning/certificates/627e357b7a9de6f2f8d962f90fd919c6c662ab4e77acf266b439364e338cc09b",
    image: "assets/linkedin-learning-logo.svg",
    summary: {
      es: "De los fundamentos al primer proyecto en C#.",
      en: "From the fundamentals to a first C# project."
    },
    description: {
      es: "Programación en C# desde cero: entorno de desarrollo, operadores, clases y objetos, hasta crear un primer proyecto. Impartido por Noemí León.",
      en: "Programming in C# from scratch: development environment, operators, classes and objects, up to building a first project. Taught by Noemí León."
    }
  }
];
