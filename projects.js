// Edita este array para añadir, quitar o modificar proyectos personales.
// title y description son bilingües: { es: "...", en: "..." }
//
// Para publicar un proyecto, añade una entrada así:
//
//   {
//     id: "mi-proyecto",
//     title: { es: "Mi proyecto", en: "My project" },
//     type: "web",  // "web", "game" (juego) o "tool" (herramienta)
//     tech: "HTML, CSS, JavaScript",
//     date: "2026-12-26",
//     repoUrl: "https://github.com/adlopp/mi-proyecto",
//     demoUrl: "",
//     image: "assets/mi-proyecto.webp",
//     description: { es: "Qué hace.", en: "What it does." }
//   }
//
// Opcionales:
//   images: ["assets/a.webp", "assets/b.webp"]  varias capturas, con flechas al abrirlo
//   phoneShots: true                            las capturas son verticales, de móvil
//   downloadUrl: "https://..."                  botón "Descargar"
//   pinned: true                                fijado: sale siempre el primero, con un pin
//   note: { es: "...", en: "..." }              aviso destacado al abrirlo
//
// Para reservar un hueco ("Próximamente"): { id: "...", placeholder: true, title: {...} }
// Mientras haya alguno, la página avisa de que faltan proyectos por añadir.
const PROJECTS = [
  {
    id: "wildpedia",
    title: { es: "Wildpedia", en: "Wildpedia" },
    type: "web",
    tech: "HTML, CSS, JavaScript",
    date: "2026-06-26",
    repoUrl: "https://github.com/adlopp/Wildpedia",
    demoUrl: "https://adlopp.github.io/Wildpedia/",
    image: "assets/wildpedia.webp",
    description: {
      es: "Guía ilustrada de 50 animales, cada uno con su hábitat, dieta y esperanza de vida. Tiene buscador por nombre común o científico, filtros por categoría y favoritos. Está en español e inglés, no usa frameworks e incluye tests automáticos.",
      en: "An illustrated guide to 50 animals, each with its habitat, diet and lifespan. It has search by common or scientific name, category filters and favorites. Available in Spanish and English, built without frameworks and covered by automated tests."
    }
  },
  {
    id: "launcher",
    title: { es: "Launcher con actualizaciones automáticas", en: "Auto-Updating Launcher" },
    type: "tool",
    tech: "C#, .NET 8, WinForms",
    date: "2026-08-29",
    repoUrl: "https://github.com/adlopp/release-launcher",
    image: "assets/launcher.webp",
    images: ["assets/launcher-1.webp", "assets/launcher-2.webp"],
    description: {
      es: "Programa de escritorio para Windows que mantiene otro programa al día. Al abrirlo busca si hay una versión nueva en GitHub, enseña los cambios y la instala. Cuando es posible descarga solo los archivos que han cambiado, y comprueba con SHA-256 que han llegado bien. También se actualiza a sí mismo y no toca los datos del usuario.",
      en: "A Windows desktop program that keeps another program up to date. When opened, it checks GitHub for a new version, shows what changed and installs it. Where possible it downloads only the files that have changed, and it uses SHA-256 to check that they arrived intact. It also updates itself and leaves user data untouched."
    },
    note: {
      es: "Nació para distribuir un juego de fans sin ánimo de lucro y después lo adapté para cualquier programa que publique sus versiones en GitHub. Las capturas son de una demostración.",
      en: "It started as a way to distribute a non-profit fan game, and I later adapted it to any program that publishes its releases on GitHub. The screenshots are from a demo."
    }
  },
  {
    id: "evaflix",
    title: { es: "Evaflix", en: "Evaflix" },
    type: "tool",
    tech: "React, TypeScript, Firebase",
    date: "2026-12-11",
    repoUrl: "https://github.com/adlopp/evaflix",
    image: "assets/evaflix.webp",
    images: ["assets/evaflix-1.webp", "assets/evaflix-2.webp", "assets/evaflix-3.webp"],
    phoneShots: true,
    description: {
      es: "App web para puntuar películas y series entre varias personas y comparar las notas. Las series se pueden puntuar por temporadas o por capítulos, y hay una lista de pendientes compartida. Está pensada sobre todo para el móvil, donde se puede instalar como una app. Usa Firebase como base de datos y para las cuentas de usuario.",
      en: "A web app for rating films and series with other people and comparing scores. Series can be rated by season or by episode, and there is a shared watchlist. It is designed mainly for phones, where it can be installed as an app. It uses Firebase as its database and for user accounts."
    },
    note: {
      es: "Es un proyecto cerrado: para entrar, yo, como administrador, tengo que darte acceso. Lo que enseño aquí es una muestra, con capturas hechas desde el móvil.",
      en: "This is a closed project: I am the administrator and have to give you access before you can get in. What I show here is a sample, with screenshots taken on a phone."
    }
  },
  {
    id: "impostor",
    title: { es: "Impostor", en: "Impostor" },
    type: "game",
    tech: "HTML, CSS, JavaScript",
    date: "2026-10-19",
    repoUrl: "https://github.com/adlopp/impostor",
    demoUrl: "https://adlopp.github.io/impostor/",
    image: "assets/impostor.webp",
    images: ["assets/impostor-1.webp", "assets/impostor-2.webp", "assets/impostor-3.webp"],
    phoneShots: true,
    description: {
      es: "Juego del impostor para 3 a 12 personas con un solo móvil, que se va pasando por turnos. Todos ven la palabra secreta menos el impostor, que solo recibe una pista; después toca debatir y votar. Tiene seis categorías y una mezcla de todas. Está pensado para el móvil, donde se puede instalar como una app.",
      en: "A find-the-impostor party game for 3 to 12 people sharing a single phone, passed around in turns. Everyone sees the secret word except the impostor, who only gets a hint; then it is time to debate and vote. It has six categories plus a mix of them all. It is designed for phones, where it can be installed as an app. The game itself is in Spanish."
    }
  },
  {
    id: "don-rogelio",
    title: { es: "Las increíbles aventuras de Don Rogelio en Albolote", en: "The Incredible Adventures of Don Rogelio in Albolote" },
    type: "game",
    tech: "Java, libGDX, Gradle",
    date: "2023-06-01",
    repoUrl: "https://github.com/adlopp/2D-arcade-game",
    image: "assets/don-rogelio.webp",
    images: ["assets/don-rogelio-1.webp", "assets/don-rogelio-2.webp", "assets/don-rogelio-3.webp"],
    description: {
      es: "Juego de plataformas en 2D con dos niveles, una selva y un castillo, en los que hay que esquivar enemigos con tres vidas. Al reunir las tres monedas del primer nivel, el personaje se vuelve invencible frente a ellos. Parte de SuperKoalio, el ejemplo de libGDX, y sirvió para practicar colisiones, animaciones, sonido y mapas por casillas.",
      en: "A 2D platform game with two levels, a jungle and a castle, where you dodge enemies with three lives. Collecting the three coins in the first level makes the character invincible against them. It builds on SuperKoalio, the libGDX sample game, and was a way to practice collisions, animation, sound and tile maps."
    },
    note: {
      es: "Proyecto académico para la asignatura Programación Multimedia y Dispositivos Móviles del Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM).",
      en: "Academic project for the Multimedia and Mobile Device Programming module of my Higher Technician degree in Cross-Platform Application Development (DAM, Spain)."
    }
  },
  {
    id: "electrod",
    title: { es: "ElectroD", en: "ElectroD" },
    type: "web",
    tech: "HTML, CSS, JavaScript",
    date: "2026-09-14",
    repoUrl: "https://github.com/adlopp/web-electrod",
    demoUrl: "https://adlopp.github.io/web-electrod/",
    image: "assets/electrod.webp",
    images: ["assets/electrod-1.webp", "assets/electrod-2.webp"],
    description: {
      es: "Propuesta de web para ElectroD, un electricista de Granada. Reúne sus servicios, una galería de trabajos realizados, la zona que cubre, un blog y un formulario de contacto, con la llamada y el WhatsApp siempre a mano. Se adapta al móvil y tiene modo claro y oscuro.",
      en: "A website proposal for ElectroD, an electrician in Granada, Spain. It brings together the services, a gallery of completed jobs, the area covered, a blog and a contact form, with phone and WhatsApp always within reach. It adapts to phones and has light and dark modes. The site itself is in Spanish."
    },
    note: {
      es: "Esta web todavía no está en servicio: es una propuesta. La que está publicada ahora mismo en electrod.es es otra, hecha por el propio negocio, y yo no he participado en ella.",
      en: "This site is not in service yet: it is a proposal. The one currently live at electrod.es is a different website, made by the business itself, and I had no part in it."
    }
  },
  {
    id: "evability",
    title: { es: "Evability", en: "Evability" },
    type: "tool",
    tech: "Kotlin, Jetpack Compose, Firebase",
    date: "2026-10-21",
    repoUrl: "https://github.com/adlopp/Evability",
    image: "assets/evability.webp",
    images: ["assets/evability-1.webp", "assets/evability-2.webp", "assets/evability-3.webp"],
    description: {
      es: "App de estudio para tablets Android con lápiz. Permite importar documentos PDF o Word, escribir y dibujar sobre ellos, organizarlos en carpetas y exportarlos con las anotaciones. Incluye plantillas para planificarse, control del tiempo de estudio, un asistente con IA y un chat entre amigos con minijuegos. También tiene una versión web para iPad.",
      en: "A study app for Android tablets with a stylus. You can import PDF or Word documents, write and draw on them, organize them in folders and export them with your notes. It includes planning templates, study time tracking, an AI assistant and a chat between friends with mini-games. There is also a web version for iPad. The app itself is in Spanish."
    },
    note: {
      es: "Es un proyecto personal, hecho para un grupo reducido y no para el público general. Lo que enseño aquí es una demostración; si quieres probarla, escríbeme y te doy acceso.",
      en: "This is a personal project, made for a small group rather than the general public. What I show here is a demonstration; if you would like to try it, write to me and I will give you access."
    }
  },
  {
    id: "netpayoutmath",
    pinned: true,
    title: { es: "NetPayoutMath", en: "NetPayoutMath" },
    type: "web",
    tech: "Astro, TypeScript, Tailwind CSS",
    date: "2026-11-19",
    demoUrl: "https://netpayoutmath.com/",
    image: "assets/netpayoutmath.webp",
    images: ["assets/netpayoutmath-1.webp", "assets/netpayoutmath-2.webp", "assets/netpayoutmath-3.webp"],
    description: {
      es: "Calculadoras gratuitas para revendedores de Estados Unidos. Muestran cuánto se gana de verdad al vender un artículo en 12 plataformas, como eBay, Etsy, Amazon o TikTok Shop, después de comisiones y envío. También comparan plataformas y calculan a qué precio vender para llegar a un beneficio. No pide registro, tiene tests automáticos y está alojada en Cloudflare. La web está en inglés.",
      en: "Free calculators for resellers in the United States. They show how much you really make when selling an item on 12 marketplaces, such as eBay, Etsy, Amazon or TikTok Shop, after fees and shipping. They also compare marketplaces and work out the price needed to reach a target profit. No sign-up required, covered by automated tests and hosted on Cloudflare."
    },
    note: {
      es: "Es una marca propia y un proyecto en marcha. Además de ofrecer una herramienta útil, me sirve para trabajar el SEO de una web nueva en el mercado estadounidense y ver cómo evoluciona. El código es privado.",
      en: "This is my own brand and an ongoing project. Besides offering a useful tool, it lets me work on the SEO of a new website in the US market and see how it evolves. The source code is private."
    }
  },
  {
    id: "foto-lucia",
    title: { es: "Foto Lucía", en: "Foto Lucía" },
    type: "web",
    tech: "Astro, TypeScript, CSS",
    date: "2026-09-24",
    demoUrl: "https://fotolucia.github.io/",
    image: "assets/foto-lucia.webp",
    images: ["assets/foto-lucia-1.webp", "assets/foto-lucia-2.webp", "assets/foto-lucia-3.webp", "assets/foto-lucia-4.webp"],
    description: {
      es: "Web de fotografía con blog, pensada para ver las fotos y conocer las historias que hay detrás. Tiene galerías por temas con visor a pantalla completa, modo nocturno y traducción al inglés. Incluye un panel de administración propio para gestionar fotos y entradas sin tocar código. Está publicada en GitHub Pages, sin servidor propio ni coste de alojamiento.",
      en: "A photography website with a blog, designed for viewing the photos and discovering the stories behind them. It has themed galleries with a full-screen viewer, a dark mode and an English translation. It includes a custom admin panel for managing photos and posts without touching any code. It is published on GitHub Pages, with no server of its own and no hosting costs."
    },
    note: {
      es: "Está en desarrollo: el nombre, el diseño, que por ahora es sobrio, y las fotos son provisionales y pueden cambiar.",
      en: "This site is in development: the name, the design, which is understated for now, and the photos are provisional and may change."
    }
  }
];
