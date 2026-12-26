const I18N = {
  es: {
    pageTitle: "Certificaciones | Adrián López",
    siteTitle: "Certificaciones",
    heroSubtitle: "Cursos y certificaciones que he completado, con su credencial.",
    searchPlaceholder: "Buscar certificaciones...",
    sortNewest: "Más recientes",
    sortOldest: "Más antiguas",
    loadMore: "Cargar más",
    groupLabel: "Todos los emisores",
    groupAll: "Todos los emisores",
    emptyState: "No se encontraron certificaciones.",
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
      groupLabel: "Tipo de proyecto",
      groupAll: "Todos los tipos",
      projectTypes: { web: "Web", game: "Juegos", tool: "Herramientas" },
      emptyState: "No se encontraron proyectos.",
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
    groupLabel: "All issuers",
    groupAll: "All issuers",
    emptyState: "No certifications found.",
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
      groupLabel: "Project type",
      groupAll: "All types",
      projectTypes: { web: "Websites", game: "Games", tool: "Tools" },
      emptyState: "No projects found.",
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

const INITIAL_VISIBLE = 9;
const LOAD_MORE_STEP = 3;

let currentLang = localStorage.getItem("lang") || "es";
let currentSearch = "";
let sortOrder = "desc";
let visibleCount = INITIAL_VISIBLE;
let groupFilter = "all";
let lastFocused = null;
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
  updateGroupLabel();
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
  renderGroupDropdown();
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

function getFilteredItems() {
  const query = currentSearch.trim().toLowerCase();
  const filtered = ITEMS.filter(c => {
    const matchesGroup = groupFilter === "all" || groupOf(c) === groupFilter;
    const matchesQuery = !query ||
      localized(c.title).toLowerCase().includes(query) ||
      subtitle(c).toLowerCase().includes(query);
    return matchesGroup && matchesQuery;
  });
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

function updateGroupLabel() {
  document.getElementById("groupLabel").textContent =
    groupFilter === "all" ? t("groupLabel") : groupName(groupFilter);
}

function renderGroupDropdown() {
  const container = document.getElementById("groupDropdown");
  const groups = IS_PROJECTS
    ? Object.keys(t("projectTypes"))
    : Array.from(new Set(ITEMS.map(groupOf))).sort();

  container.innerHTML = `<div data-group="all">${t("groupAll")}</div>` +
    groups.map(group => `<div data-group="${group}">${groupName(group)}</div>`).join("");

  container.querySelectorAll("div").forEach(el => {
    el.addEventListener("click", () => {
      groupFilter = el.dataset.group;
      updateGroupLabel();
      container.classList.add("hidden");
      visibleCount = INITIAL_VISIBLE;
      renderCards();
    });
  });
}

function toggleGroupDropdown() {
  document.getElementById("groupDropdown").classList.toggle("hidden");
}

function cardImageHtml(item) {
  const className = IS_PROJECTS ? "cover" : "logo-image";
  if (item.image) {
    return `<img class="${className}" src="${item.image}" alt="">`;
  }
  return IS_PROJECTS ? `<div class="cover"></div>` : "";
}

function buildCard(item) {
  const card = document.createElement("article");
  card.className = item.placeholder ? "card card-placeholder" : "card";
  card.dataset.id = item.id;
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.innerHTML = `
    ${cardImageHtml(item)}
    <h3>${localized(item.title)}</h3>
    <div class="card-meta"><span>${subtitle(item)}</span><span class="date">${formatDate(item.date)}</span></div>
  `;
  card.addEventListener("click", () => openModal(item));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal(item);
    }
  });
  return card;
}

function renderCards() {
  const grid = document.getElementById("cardsGrid");
  const emptyState = document.getElementById("emptyState");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const fullList = getFilteredItems();
  const list = fullList.slice(0, visibleCount);

  grid.innerHTML = "";

  if (fullList.length === 0) {
    emptyState.classList.remove("hidden");
  } else {
    emptyState.classList.add("hidden");
  }

  loadMoreBtn.classList.toggle("hidden", visibleCount >= fullList.length);

  list.forEach(cert => grid.appendChild(buildCard(cert)));

}

function loadMore() {
  const grid = document.getElementById("cardsGrid");
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const fullList = getFilteredItems();
  const previousCount = visibleCount;
  visibleCount += LOAD_MORE_STEP;

  const newCerts = fullList.slice(previousCount, visibleCount);
  newCerts.forEach(cert => grid.appendChild(buildCard(cert)));

  loadMoreBtn.classList.toggle("hidden", visibleCount >= fullList.length);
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
    <h2>${localized(cert.title)}</h2>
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
  lastFocused = document.activeElement;
  // Al bloquear el scroll de la página, el hueco de su barra se compensa para que no salte
  const root = document.documentElement;
  document.body.style.paddingRight = `${window.innerWidth - root.clientWidth}px`;
  root.classList.add("modal-open");
  overlay.classList.remove("hidden");
  overlay.scrollTop = 0;
  document.getElementById("modalClose").focus();
}

function closeModal() {
  const overlay = document.getElementById("modalOverlay");
  if (overlay.classList.contains("hidden")) return;
  overlay.classList.add("hidden");
  document.documentElement.classList.remove("modal-open");
  document.body.style.paddingRight = "";
  if (lastFocused) lastFocused.focus();
}

function renderSearchSuggestions() {
  const container = document.getElementById("searchSuggestions");
  const query = currentSearch.trim().toLowerCase();
  if (!query) {
    container.classList.add("hidden");
    container.innerHTML = "";
    return;
  }
  const matches = ITEMS.filter(c =>
    localized(c.title).toLowerCase().includes(query) || subtitle(c).toLowerCase().includes(query)
  ).slice(0, 6);

  if (matches.length === 0) {
    container.classList.add("hidden");
    container.innerHTML = "";
    return;
  }

  container.innerHTML = matches.map(c => `<div data-id="${c.id}">${localized(c.title)} — <em>${subtitle(c)}</em></div>`).join("");
  container.classList.remove("hidden");

  container.querySelectorAll("div").forEach(el => {
    el.addEventListener("click", () => {
      const cert = ITEMS.find(c => c.id === el.dataset.id);
      if (cert) {
        const searchInput = document.getElementById("searchInput");
        searchInput.value = localized(cert.title);
        currentSearch = searchInput.value;
        visibleCount = INITIAL_VISIBLE;
        updateSearchClearVisibility();
        renderCards();
      }
      container.classList.add("hidden");
    });
  });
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
  document.getElementById("searchSuggestions").classList.add("hidden");
  renderCards();
  searchInput.focus();
}

let easterEggAudioTimeout = null;
let easterEggAudioUnlocked = false;

function unlockEasterEggAudio() {
  if (easterEggAudioUnlocked) return;
  easterEggAudioUnlocked = true;
  const audio = document.getElementById("easterEggAudio");
  audio.muted = true;
  audio.play().then(() => {
    audio.pause();
    audio.currentTime = 0;
    audio.muted = false;
  }).catch(() => {
    audio.muted = false;
  });
}

function openEasterEgg() {
  document.getElementById("easterEggOverlay").classList.remove("hidden");
  const audio = document.getElementById("easterEggAudio");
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
  document.getElementById("loadMoreBtn").addEventListener("click", loadMore);
  document.getElementById("groupToggle").addEventListener("click", toggleGroupDropdown);
  document.getElementById("searchClear").addEventListener("click", clearSearch);
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", e => {
    if (e.target.id === "modalOverlay") closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
    const modalOpen = !document.getElementById("modalOverlay").classList.contains("hidden");
    if (modalOpen && gallery.length > 1) {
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
    renderSearchSuggestions();
    if (currentSearch.trim().toLowerCase() === "eva guapa") {
      openEasterEgg();
    }
  });

  document.getElementById("easterEggOverlay").addEventListener("click", closeEasterEgg);
  document.addEventListener("click", e => {
    if (!e.target.closest(".search-wrap")) {
      document.getElementById("searchSuggestions").classList.add("hidden");
    }
    if (!e.target.closest(".group-filter-wrap")) {
      document.getElementById("groupDropdown").classList.add("hidden");
    }
  });
}

function init() {
  fixLocalLinks();
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  document.getElementById("langToggle").addEventListener("click", toggleLang);
  applyI18n();
  if (IS_HOME) return;
  renderStats();
  renderGroupDropdown();
  renderCards();
  initEvents();
  document.addEventListener("pointerdown", unlockEasterEggAudio, { once: true });
  document.addEventListener("keydown", unlockEasterEggAudio, { once: true });
}

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

document.addEventListener("DOMContentLoaded", init);
