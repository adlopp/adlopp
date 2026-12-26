// Edita este array para añadir, quitar o modificar proyectos personales.
// title y description son bilingües: { es: "...", en: "..." }
//
// Las entradas con placeholder: true son huecos reservados: no cuentan en el
// total. Para publicar un proyecto, sustituye uno de los huecos por algo así:
//
//   {
//     id: "mi-proyecto",
//     title: { es: "Mi proyecto", en: "My project" },
//     tech: "HTML, CSS, JavaScript",
//     date: "2026-12-26",
//     repoUrl: "https://github.com/adlopp/mi-proyecto",
//     demoUrl: "",
//     image: "assets/mi-proyecto.png",
//     description: { es: "Qué hace.", en: "What it does." }
//   }
//
// El aviso de la página desaparece solo cuando no queda ningún hueco.
const PROJECTS = [
  {
    id: "wildpedia",
    title: { es: "Wildpedia", en: "Wildpedia" },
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
    id: "placeholder-2",
    placeholder: true,
    title: { es: "Proyecto 2", en: "Project 2" }
  },
  {
    id: "placeholder-3",
    placeholder: true,
    title: { es: "Proyecto 3", en: "Project 3" }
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
