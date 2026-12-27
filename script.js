const I18N = {
  es: {
    pageTitle: "Certificaciones | Adrián López",
    siteTitle: "Certificaciones",
    heroSubtitle: "Cursos y certificaciones que he completado, con su credencial.",
    searchPlaceholder: "Buscar certificaciones...",
    sortNewest: "Más recientes",
    sortOldest: "Más antiguas",
    loadMore: "Cargar más",
    filterLabel: "Filtrar por emisor",
    groupAll: "Todos los emisores",
    yearCount: n => n === 1 ? "1 certificación" : `${n} certificaciones`,
    showYear: (n, year) => `Ver las ${n} de ${year}`,
    collapseYear: year => `Ver menos de ${year}`,
    emptyState: "No hay certificaciones",
    emptyFor: query => ` para «${query}»`,
    emptyIn: group => ` en ${group}`,
    clearFilters: "Borrar búsqueda y filtros",
    seeProjects: "Ver proyectos personales",
    footerText: "Hecho con vanilla HTML, CSS y JS.",
    statTotal: "Certificaciones",
    statIssuers: "Emisores",
    credentialId: "ID de credencial",
    issuedOn: "Emitido",
    verifyLink: "Ver credencial",
    navCertifications: "Certificaciones",
    navProjects: "Proyectos personales",
    footerContact: "Información de contacto",
    contactEmail: "Correo",
    contactPhone: "Teléfono",
    home: {
      pageTitle: "Adrián López",
      heroSubtitle: "Aquí reúno mis certificaciones y mis proyectos personales."
    },
    langLabel: "Cambiar a inglés",
    themeLabel: "Cambiar tema",
    clearLabel: "Borrar búsqueda",
    closeLabel: "Cerrar",
    // Textos que cambian en la página de proyectos (proyectos-personales.html)
    projects: {
      pageTitle: "Proyectos personales | Adrián López",
      siteTitle: "Proyectos personales",
      heroSubtitle: "Selección de proyectos web, juegos y herramientas, con acceso al código.",
      searchPlaceholder: "Buscar proyectos...",
      sortOldest: "Más antiguos",
      filterLabel: "Filtrar por tipo",
      groupAll: "Todos los tipos",
      projectTypes: { web: "Web", game: "Juegos", tool: "Herramientas" },
      emptyState: "No hay proyectos",
      statTotal: "Proyectos",
      statOne: "Proyecto",
      projectsNotice: "Aún no he trasladado todos mis proyectos a esta web.",
      comingSoon: "Próximamente",
      placeholderDescription: "Este proyecto aún no ha sido trasladado a esta web.",
      projectDate: "Fecha",
      repoLink: "Ver código",
      demoLink: "Ver web",
      downloadLink: "Descargar",
      prevShot: "Captura anterior",
      nextShot: "Captura siguiente",
      shotAlt: "Captura"
    }
  },
  en: {
    pageTitle: "Certifications | Adrián López",
    siteTitle: "Certifications",
    heroSubtitle: "Courses and certifications I have completed, with their credentials.",
    searchPlaceholder: "Search certifications...",
    sortNewest: "Newest first",
    sortOldest: "Oldest first",
    loadMore: "Load more",
    filterLabel: "Filter by issuer",
    groupAll: "All issuers",
    yearCount: n => n === 1 ? "1 certification" : `${n} certifications`,
    showYear: (n, year) => `Show all ${n} from ${year}`,
    collapseYear: year => `Show fewer from ${year}`,
    emptyState: "No certifications",
    emptyFor: query => ` for “${query}”`,
    emptyIn: group => ` in ${group}`,
    clearFilters: "Clear search and filters",
    seeProjects: "See personal projects",
    footerText: "Made with vanilla HTML, CSS and JS.",
    statTotal: "Certifications",
    statIssuers: "Issuers",
    credentialId: "Credential ID",
    issuedOn: "Issued",
    verifyLink: "View credential",
    navCertifications: "Certifications",
    navProjects: "Personal projects",
    footerContact: "Contact information",
    contactEmail: "Email",
    contactPhone: "Phone",
    home: {
      pageTitle: "Adrián López",
      heroSubtitle: "My certifications and personal projects, in one place."
    },
    langLabel: "Switch to Spanish",
    themeLabel: "Change theme",
    clearLabel: "Clear search",
    closeLabel: "Close",
    projects: {
      pageTitle: "Personal projects | Adrián López",
      siteTitle: "Personal projects",
      heroSubtitle: "A selection of websites, games and tools, with access to the source code.",
      searchPlaceholder: "Search projects...",
      filterLabel: "Filter by type",
      groupAll: "All types",
      projectTypes: { web: "Websites", game: "Games", tool: "Tools" },
      emptyState: "No projects",
      statTotal: "Projects",
      statOne: "Project",
      projectsNotice: "I have not moved all my projects to this site yet.",
      comingSoon: "Coming soon",
      placeholderDescription: "This project has not been moved to this site yet.",
      projectDate: "Date",
      repoLink: "View code",
      demoLink: "View site",
      downloadLink: "Download",
      prevShot: "Previous screenshot",
      nextShot: "Next screenshot",
      shotAlt: "Screenshot"
    }
  }
};

// La misma lógica sirve a las tres páginas: inicio, certificaciones y proyectos
const PAGE = document.body.dataset.page || "certifications";
const IS_HOME = PAGE === "home";
const IS_PROJECTS = PAGE === "projects";
const ITEMS = IS_HOME ? [] : IS_PROJECTS ? PROJECTS : CERTIFICATIONS;

// Mientras sea false, el contador de proyectos muestra "-" aunque ya haya proyectos
const SHOW_PROJECT_COUNT = false;

// Proyectos: tarjetas iniciales y cuántas añade "Cargar más"
const INITIAL_VISIBLE = 9;
const LOAD_MORE_STEP = 3;

// Certificaciones: cuántas se ven de cada año antes de desplegarlo
const YEAR_PREVIEW = 3;

// Formas largas de buscar algo que en los textos aparece abreviado
const SEARCH_ALIASES = {
  "inteligencia artificial": "ia",
  "artificial intelligence": "ai"
};

let currentLang = localStorage.getItem("lang") || "es";
let currentSearch = "";
let sortOrder = "desc";
let visibleCount = INITIAL_VISIBLE;
let groupFilter = "all";
const expandedYears = new Set();
let gallery = [];
let galleryIndex = 0;

function t(key) {
  const texts = I18N[currentLang];
  return (texts[PAGE] && texts[PAGE][key]) || texts[key] || key;
}

function localized(field) {
  if (field && typeof field === "object") {
    return field[currentLang] || field.es || field.en || "";
  }
  return field || "";
}

// Segunda línea de la tarjeta: emisor (certificación) o tecnologías (proyecto)
function subtitle(item) {
  if (item.placeholder) return t("comingSoon");
  return (IS_PROJECTS ? item.tech : item.issuer) || "";
}

function applyI18n() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-label]").forEach(el => {
    el.setAttribute("aria-label", t(el.dataset.i18nLabel));
  });
  document.getElementById("langToggle").textContent = currentLang === "es" ? "EN" : "ES";
  if (IS_HOME) return;
  updateSortButton();
}

function updateSortButton() {
  document.getElementById("sortIcon").textContent = sortOrder === "desc" ? "↓" : "↑";
  document.getElementById("sortLabel").textContent = sortOrder === "desc" ? t("sortNewest") : t("sortOldest");
}

function toggleSortOrder() {
  sortOrder = sortOrder === "desc" ? "asc" : "desc";
  visibleCount = INITIAL_VISIBLE;
  updateSortButton();
  renderCards();
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString(currentLang === "es" ? "es-ES" : "en-US", {
    year: "numeric", month: "short"
  });
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
}

function toggleLang() {
  currentLang = currentLang === "es" ? "en" : "es";
  localStorage.setItem("lang", currentLang);
  applyI18n();
  if (IS_HOME) return;
  renderStats();
  renderGroupFilter();
  renderCards();
}

function renderStats() {
  if (IS_PROJECTS) {
    const total = SHOW_PROJECT_COUNT ? ITEMS.filter(p => !p.placeholder).length : 0;
    document.getElementById("stats").innerHTML = `
      <div class="stat"><div class="value">${total || "-"}</div><div class="label">${t(total === 1 ? "statOne" : "statTotal")}</div></div>
    `;
    document.getElementById("projectsNotice").classList.toggle("hidden", !ITEMS.some(p => p.placeholder));
    return;
  }
  const issuers = new Set(ITEMS.map(c => c.issuer));
  const statsEl = document.getElementById("stats");
  statsEl.innerHTML = `
    <div class="stat"><div class="value">${ITEMS.length}</div><div class="label">${t("statTotal")}</div></div>
    <div class="stat"><div class="value">${issuers.size}</div><div class="label">${t("statIssuers")}</div></div>
  `;
}

// Sin tildes ni mayúsculas: "automatizacion" encuentra "Automatización"
function normalize(text) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

// Se busca en los dos idiomas, también en la descripción
function searchText(item) {
  const fields = [item.title, item.summary, item.description].flatMap(f => f ? [f.es, f.en] : []);
  if (!IS_PROJECTS) fields.push("curso course");
  return normalize([...fields, subtitle(item), item.date || ""].join(" "));
}

// Tienen que aparecer todas las palabras. Las de 3 letras o menos ("IA", "C#")
// solo cuentan a principio de palabra; si no, saldrían en casi cualquier texto
function matchesSearch(item, words) {
  const text = searchText(item);
  return words.every(word => {
    if (word.length > 3) return text.includes(word);
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|[^a-z0-9])${escaped}`).test(text);
  });
}

function searchWords() {
  let query = normalize(currentSearch);
  Object.entries(SEARCH_ALIASES).forEach(([long, short]) => {
    query = query.replaceAll(long, short);
  });
  return query.split(/\s+/).filter(Boolean);
}

function getFilteredItems() {
  const words = searchWords();
  const filtered = ITEMS.filter(item =>
    (groupFilter === "all" || groupOf(item) === groupFilter) && matchesSearch(item, words)
  );
  return filtered.sort((a, b) => {
    // Los huecos reservados no tienen fecha: siempre al final
    if (a.placeholder || b.placeholder) return Number(!!a.placeholder) - Number(!!b.placeholder);
    const diff = new Date(a.date) - new Date(b.date);
    return sortOrder === "desc" ? -diff : diff;
  });
}

// Filtro desplegable: por emisor (certificaciones) o por tipo (proyectos)
function groupOf(item) {
  return IS_PROJECTS ? item.type : item.issuer;
}

function groupName(group) {
  return IS_PROJECTS ? t("projectTypes")[group] : group;
}

function renderGroupFilter() {
  const groups = IS_PROJECTS
    ? Object.keys(t("projectTypes"))
    : Array.from(new Set(ITEMS.map(groupOf))).sort();
  const select = document.getElementById("groupFilter");
  select.innerHTML = `<option value="all">${t("groupAll")}</option>` +
    groups.map(group => `<option value="${group}">${groupName(group)}</option>`).join("");
  select.value = groupFilter;
}

function cardImageHtml(item) {
  const className = IS_PROJECTS ? "cover" : "logo-image";
  if (item.image) {
    return `<img class="${className}" src="${item.image}" alt="">`;
  }
  return IS_PROJECTS ? `<div class="cover"></div>` : "";
}

// El botón del título ocupa toda la tarjeta (ver .card-open en el CSS) y el enlace
// a la credencial queda por encima, así no hay un control dentro de otro
function buildCard(item) {
  const card = document.createElement("article");
  card.className = item.placeholder ? "card card-placeholder" : "card";
  card.dataset.id = item.id;
  const title = localized(item.title);
  const summary = item.summary ? `<p class="card-summary">${localized(item.summary)}</p>` : "";
  const credential = item.credentialUrl
    ? `<div class="card-foot"><a class="card-link" href="${item.credentialUrl}" target="_blank" rel="noopener noreferrer" aria-label="${t("verifyLink")}: ${title}">${t("verifyLink")}</a><span>${localized(item.duration)}</span></div>`
    : "";
  card.innerHTML = `
    ${cardImageHtml(item)}
    <h3><button type="button" class="card-open" aria-haspopup="dialog">${title}</button></h3>
    ${summary}
    <div class="card-meta"><span>${subtitle(item)}</span><span class="date">${formatDate(item.date)}</span></div>
    ${credential}
  `;
  card.querySelector(".card-open").addEventListener("click", () => openModal(item));
  return card;
}

function renderCards() {
  const list = getFilteredItems();
  renderEmptyState(list.length === 0);
  if (IS_PROJECTS) renderGrid(list);
  else renderYears(list);
}

// Dice qué se ha buscado y en qué filtro, para que se vea por qué no sale nada
function renderEmptyState(empty) {
  document.getElementById("emptyState").classList.toggle("hidden", !empty);
  const query = currentSearch.trim();
  document.getElementById("emptyMessage").textContent = t("emptyState") +
    (query ? t("emptyFor")(query) : "") +
    (groupFilter !== "all" ? t("emptyIn")(groupName(groupFilter)) : "") + ".";
}

function clearFilters() {
  groupFilter = "all";
  document.getElementById("groupFilter").value = "all";
  clearSearch();
}

function renderGrid(list) {
  document.getElementById("cardsGrid").replaceChildren(...list.slice(0, visibleCount).map(buildCard));
  document.getElementById("loadMoreBtn").classList.toggle("hidden", visibleCount >= list.length);
}

function loadMore() {
  visibleCount += LOAD_MORE_STEP;
  renderCards();
}

function renderYears(list) {
  const years = new Map();
  list.forEach(item => {
    const year = item.date.slice(0, 4);
    if (!years.has(year)) years.set(year, []);
    years.get(year).push(item);
  });
  document.getElementById("yearGroups").replaceChildren(
    ...Array.from(years, ([year, items]) => buildYear(year, items))
  );
}

function buildYear(year, items) {
  const section = document.createElement("section");
  section.className = "year-group";
  section.setAttribute("aria-labelledby", `year-${year}`);
  section.innerHTML = `
    <div class="year-heading"><h2 id="year-${year}">${year}</h2><p>${t("yearCount")(items.length)}</p></div>
    <div class="year-cards"></div>
  `;
  const grid = section.querySelector(".year-cards");
  const cards = items.map(buildCard);
  grid.append(...cards);

  // Al buscar o filtrar se enseñan todos los resultados
  const extra = cards.slice(YEAR_PREVIEW);
  const filtering = groupFilter !== "all" || currentSearch.trim() !== "";
  if (filtering || !extra.length) return section;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "btn year-toggle";
  const update = () => {
    const open = expandedYears.has(year);
    extra.forEach(card => { card.hidden = !open; });
    toggle.textContent = open ? t("collapseYear")(year) : t("showYear")(items.length, year);
    toggle.setAttribute("aria-expanded", open);
  };
  toggle.addEventListener("click", () => {
    const open = !expandedYears.has(year);
    if (open) expandedYears.add(year);
    else expandedYears.delete(year);
    update();
    if (open) extra[0].querySelector(".card-open").focus({ preventScroll: true });
    else toggle.scrollIntoView({ block: "center" });
  });
  update();
  section.append(toggle);
  return section;
}

function galleryHtml(phoneShots) {
  return `
    <div class="gallery ${phoneShots ? "gallery-phone" : ""}">
      <img id="galleryImage" src="" alt="">
      <button type="button" class="gallery-btn gallery-prev" data-step="-1" aria-label="${t("prevShot")}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>
      </button>
      <button type="button" class="gallery-btn gallery-next" data-step="1" aria-label="${t("nextShot")}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
      </button>
      <span id="galleryCount" class="gallery-count" aria-live="polite"></span>
    </div>
  `;
}

function showShot(step) {
  const total = gallery.length;
  galleryIndex = (galleryIndex + step + total) % total;
  const image = document.getElementById("galleryImage");
  image.src = gallery[galleryIndex];
  image.alt = `${t("shotAlt")} ${galleryIndex + 1}`;
  document.getElementById("galleryCount").textContent = `${galleryIndex + 1} / ${total}`;
}

function openModal(cert) {
  gallery = cert.images || [];
  galleryIndex = 0;
  const hasGallery = gallery.length > 1;
  const overlay = document.getElementById("modalOverlay");
  const body = document.getElementById("modalBody");
  const description = cert.placeholder ? t("placeholderDescription") : localized(cert.description);
  const links = [
    [cert.credentialUrl, "verifyLink"],
    [cert.demoUrl, "demoLink"],
    [cert.downloadUrl, "downloadLink"],
    [cert.repoUrl, "repoLink"]
  ].filter(([url]) => url).map(([url, label], i) =>
    `<a class="btn ${i === 0 ? "btn-primary" : ""}" href="${url}" target="_blank" rel="noopener noreferrer">${t(label)}</a>`
  ).join("");
  body.innerHTML = `
    ${cert.placeholder || !(cert.image || hasGallery) ? "" : hasGallery ? galleryHtml(cert.phoneShots) : cardImageHtml(cert)}
    <h2 id="modalTitle">${localized(cert.title)}</h2>
    <div class="issuer">${subtitle(cert)}</div>
    ${description ? `<p>${description}</p>` : ""}
    ${cert.note ? `<p class="note">${localized(cert.note)}</p>` : ""}
    ${cert.date ? `<div class="meta-row"><span>${t(IS_PROJECTS ? "projectDate" : "issuedOn")}</span><span>${formatDate(cert.date)}</span></div>` : ""}
    ${cert.credentialId ? `<div class="meta-row"><span>${t("credentialId")}</span><span>${cert.credentialId}</span></div>` : ""}
    <div class="modal-links">${links}</div>
  `;
  if (hasGallery) {
    showShot(0);
    body.querySelectorAll(".gallery-btn").forEach(btn => {
      btn.addEventListener("click", () => showShot(Number(btn.dataset.step)));
    });
  }
  // Al bloquear el scroll de la página, el hueco de su barra se compensa para que no salte
  const root = document.documentElement;
  document.body.style.paddingRight = `${window.innerWidth - root.clientWidth}px`;
  root.classList.add("modal-open");
  // showModal() retiene el foco dentro, cierra con Escape y al cerrar lo devuelve a la tarjeta
  overlay.showModal();
  overlay.scrollTop = 0;
}

function closeModal() {
  document.getElementById("modalOverlay").close();
}

function onModalClosed() {
  document.documentElement.classList.remove("modal-open");
  document.body.style.paddingRight = "";
}

function updateSearchClearVisibility() {
  document.getElementById("searchClear").classList.toggle("hidden", currentSearch.trim() === "");
}

function clearSearch() {
  const searchInput = document.getElementById("searchInput");
  searchInput.value = "";
  currentSearch = "";
  visibleCount = INITIAL_VISIBLE;
  updateSearchClearVisibility();
  renderCards();
  searchInput.focus();
}

const EASTER_EGG = "eva guapa";
let easterEggAudioTimeout = null;
let easterEggReady = false;

// La imagen y el audio pesan casi 900 KB: no se descargan hasta que hacen falta
function loadEasterEgg() {
  ["easterEggImage", "easterEggAudio"].forEach(id => {
    const el = document.getElementById(id);
    if (!el.src) el.src = el.dataset.src;
  });
}

// Algunos móviles solo dejan sonar un audio si se ha iniciado al pulsar una tecla,
// así que se prepara en silencio mientras se escribe la clave
function prepareEasterEgg(typed) {
  if (easterEggReady || typed.length < 5 || !EASTER_EGG.startsWith(typed)) return;
  easterEggReady = true;
  loadEasterEgg();
  const audio = document.getElementById("easterEggAudio");
  const isOpen = () => !document.getElementById("easterEggOverlay").classList.contains("hidden");
  audio.muted = true;
  audio.play().then(() => {
    if (isOpen()) return;
    audio.pause();
    audio.currentTime = 0;
  }).catch(() => {}).finally(() => { audio.muted = false; });
}

function openEasterEgg() {
  loadEasterEgg();
  document.getElementById("easterEggOverlay").classList.remove("hidden");
  const audio = document.getElementById("easterEggAudio");
  audio.muted = false;
  audio.currentTime = 0;
  audio.play().catch(err => console.warn("No se pudo reproducir el audio del easter egg:", err));
  clearTimeout(easterEggAudioTimeout);
  easterEggAudioTimeout = setTimeout(() => {
    audio.pause();
    audio.currentTime = 0;
  }, 5000);
}

function closeEasterEgg() {
  document.getElementById("easterEggOverlay").classList.add("hidden");
  clearTimeout(easterEggAudioTimeout);
  const audio = document.getElementById("easterEggAudio");
  audio.pause();
  audio.currentTime = 0;
}

// Las URLs sin .html las resuelve GitHub Pages; al abrir los archivos en local hay que ponerlo
function fixLocalLinks() {
  if (location.protocol !== "file:") return;
  const files = {
    "./": "index.html",
    "certificaciones": "certificaciones.html",
    "proyectos-personales": "proyectos-personales.html"
  };
  document.querySelectorAll("a[href]").forEach(a => {
    const file = files[a.getAttribute("href")];
    if (file) a.setAttribute("href", file);
  });
}

function initEvents() {
  document.getElementById("sortToggle").addEventListener("click", toggleSortOrder);
  if (IS_PROJECTS) document.getElementById("loadMoreBtn").addEventListener("click", loadMore);
  document.getElementById("groupFilter").addEventListener("change", e => {
    groupFilter = e.target.value;
    visibleCount = INITIAL_VISIBLE;
    renderCards();
  });
  document.getElementById("searchClear").addEventListener("click", clearSearch);
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("clearFilters").addEventListener("click", clearFilters);
  const overlay = document.getElementById("modalOverlay");
  overlay.addEventListener("close", onModalClosed);
  overlay.addEventListener("click", e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener("keydown", e => {
    if (overlay.open && gallery.length > 1) {
      if (e.key === "ArrowLeft") showShot(-1);
      if (e.key === "ArrowRight") showShot(1);
    }
  });

  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", e => {
    currentSearch = e.target.value;
    visibleCount = INITIAL_VISIBLE;
    updateSearchClearVisibility();
    renderCards();
    if (currentSearch.trim().toLowerCase() === EASTER_EGG) openEasterEgg();
  });
  searchInput.addEventListener("keydown", () => prepareEasterEgg(searchInput.value.trim().toLowerCase()));

  document.getElementById("easterEggOverlay").addEventListener("click", closeEasterEgg);
}

function init() {
  fixLocalLinks();
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  document.getElementById("langToggle").addEventListener("click", toggleLang);
  applyI18n();
  if (IS_HOME) return;
  renderStats();
  renderGroupFilter();
  renderCards();
  initEvents();
}

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

document.addEventListener("DOMContentLoaded", init);
