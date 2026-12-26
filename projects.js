// Edita este array para añadir, quitar o modificar proyectos personales.
// title y description son bilingües: { es: "...", en: "..." }
//
// Las entradas con placeholder: true son huecos reservados: no cuentan en el
// total. Para publicar un proyecto, sustituye uno de los huecos por algo así:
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
//   note: { es: "...", en: "..." }              aviso destacado al abrirlo
//
// El aviso de la página desaparece solo cuando no queda ningún hueco.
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
    id: "pokemon-ultra-yea",
    title: { es: "Pokémon Ultra Yea", en: "Pokémon Ultra Yea" },
    type: "game",
    tech: "Pokémon Essentials, C#, .NET 8",
    date: "2026-08-29",
    repoUrl: "https://github.com/adlopp/Pok-mon",
    downloadUrl: "https://github.com/adlopp/Pok-mon/releases/latest",
    image: "assets/pokemon-ultra-yea-1.webp",
    images: ["assets/pokemon-ultra-yea-1.webp", "assets/pokemon-ultra-yea-2.webp"],
    description: {
      es: "Fangame de Pokémon para Windows, gratuito y todavía en desarrollo, hecho con Pokémon Essentials. Tiene misiones y un Pokémon que te sigue por el mapa. El launcher es propio, está escrito en C# e instala las versiones nuevas sin tocar la partida guardada.",
      en: "A free Pokémon fan game for Windows, still in development, made with Pokémon Essentials. It has quests and a Pokémon that follows you around the map. It uses my own launcher, written in C#, which installs new versions without touching your save file."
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
    id: "placeholder-4",
    placeholder: true,
    title: { es: "Proyecto 4", en: "Project 4" }
  },
  {
    id: "placeholder-5",
    placeholder: true,
    title: { es: "Proyecto 5", en: "Project 5" }
  },
  {
    id: "placeholder-6",
    placeholder: true,
    title: { es: "Proyecto 6", en: "Project 6" }
  }
];
