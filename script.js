const I18N = {
  es: {
    pageTitle: "Certificaciones",
    siteTitle: "Certificaciones",
    heroSubtitle: "Un registro visual de mis certificaciones.",
    searchPlaceholder: "Buscar certificaciones...",
    sortNewest: "Más recientes",
    sortOldest: "Más antiguas",
    loadMore: "Cargar más",
    issuerAll: "Todos los emisores",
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
    // Textos que cambian en la página de proyectos (projects.html)
    projects: {
      pageTitle: "Proyectos personales",
      siteTitle: "Proyectos personales",
      heroSubtitle: "Un registro visual de mis proyectos personales.",
      searchPlaceholder: "Buscar proyectos...",
      sortOldest: "Más antiguos",
      emptyState: "No se encontraron proyectos.",
      statTotal: "Proyectos",
      projectsNotice: "Los proyectos aún no han sido trasladados a esta web.",
      comingSoon: "Próximamente",
      placeholderDescription: "Este proyecto aún no ha sido trasladado a esta web.",
      projectDate: "Fecha",
      repoLink: "Ver código",
      demoLink: "Ver proyecto"
    }
  },
  en: {
    pageTitle: "Certifications",
    siteTitle: "Certifications",
    heroSubtitle: "A visual record of my certifications.",
    searchPlaceholder: "Search certifications...",
    sortNewest: "Newest first",
    sortOldest: "Oldest first",
    loadMore: "Load more",
    issuerAll: "All issuers",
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
    projects: {
      pageTitle: "Personal projects",
      siteTitle: "Personal projects",
      heroSubtitle: "A visual record of my personal projects.",
      searchPlaceholder: "Search projects...",
      emptyState: "No projects found.",
      statTotal: "Projects",
      projectsNotice: "The projects have not been moved to this site yet.",
      comingSoon: "Coming soon",
      placeholderDescription: "This project has not been moved to this site yet.",
      projectDate: "Date",
      repoLink: "View code",
      demoLink: "View project"
    }
  }
};

// La misma lógica sirve a index.html (certificaciones) y projects.html (proyectos)
const IS_PROJECTS = document.body.dataset.page === "projects";
const ITEMS = IS_PROJECTS ? PROJECTS : CERTIFICATIONS;

const INITIAL_VISIBLE = 9;
const LOAD_MORE_STEP = 3;

let currentLang = localStorage.getItem("lang") || "es";
let currentSearch = "";
let sortOrder = "desc";
let visibleCount = INITIAL_VISIBLE;
let issuerFilter = "all";

function t(key) {
  const texts = I18N[currentLang];
  return (IS_PROJECTS && texts.projects[key]) || texts[key] || key;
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
  updateSortButton();
  if (!IS_PROJECTS && issuerFilter === "all") {
    document.getElementById("issuerLabel").textContent = t("issuerAll");
  }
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

function initTheme() {
  const saved = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  document.getElementById("themeToggle").textContent = saved === "dark" ? "☀️" : "🌙";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  document.getElementById("themeToggle").textContent = next === "dark" ? "☀️" : "🌙";
}

function toggleLang() {
  currentLang = currentLang === "es" ? "en" : "es";
  localStorage.setItem("lang", currentLang);
  applyI18n();
  renderStats();
  renderIssuerDropdown();
  renderCards();
}

function renderStats() {
  if (IS_PROJECTS) {
    const total = ITEMS.filter(p => !p.placeholder).length;
    document.getElementById("stats").innerHTML = `
      <div class="stat"><div class="value">${total || "-"}</div><div class="label">${t("statTotal")}</div></div>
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
    const matchesIssuer = issuerFilter === "all" || c.issuer === issuerFilter;
    const matchesQuery = !query ||
      localized(c.title).toLowerCase().includes(query) ||
      subtitle(c).toLowerCase().includes(query);
    return matchesIssuer && matchesQuery;
  });
  return filtered.sort((a, b) => {
    // Los huecos reservados no tienen fecha: siempre al final
    if (a.placeholder || b.placeholder) return Number(!!a.placeholder) - Number(!!b.placeholder);
    const diff = new Date(a.date) - new Date(b.date);
    return sortOrder === "desc" ? -diff : diff;
  });
}

function renderIssuerDropdown() {
  if (IS_PROJECTS) return;
  const container = document.getElementById("issuerDropdown");
  const issuers = Array.from(new Set(ITEMS.map(c => c.issuer))).sort();

  const allItem = `<div data-issuer="all">${t("issuerAll")}</div>`;
  const items = issuers.map(name => `<div data-issuer="${name}">${name}</div>`).join("");
  container.innerHTML = allItem + items;

  container.querySelectorAll("div").forEach(el => {
    el.addEventListener("click", () => {
      issuerFilter = el.dataset.issuer;
      document.getElementById("issuerLabel").textContent = issuerFilter === "all" ? t("issuerAll") : issuerFilter;
      container.classList.add("hidden");
      visibleCount = INITIAL_VISIBLE;
      renderCards();
    });
  });
}

function toggleIssuerDropdown() {
  document.getElementById("issuerDropdown").classList.toggle("hidden");
}

function cardImageHtml(cert) {
  if (cert.image) {
    return `<img class="card-image" src="${cert.image}" alt="${localized(cert.title)}">`;
  }
  const icon = cert.placeholder ? "🚧" : IS_PROJECTS ? "💻" : "🏅";
  return `<div class="card-image">${icon}</div>`;
}

function buildCard(cert) {
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.id = cert.id;
  card.innerHTML = `
    ${cardImageHtml(cert)}
    <h3>${localized(cert.title)}</h3>
    <div class="issuer">${subtitle(cert)}</div>
    <div class="date">${formatDate(cert.date)}</div>
  `;
  card.addEventListener("click", () => openModal(cert));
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

  observeCards();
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
  observeCards();
}

function observeCards() {
  const cards = document.querySelectorAll(".card");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  cards.forEach(card => observer.observe(card));
}

function openModal(cert) {
  const overlay = document.getElementById("modalOverlay");
  const body = document.getElementById("modalBody");
  const description = cert.placeholder ? t("placeholderDescription") : localized(cert.description);
  body.innerHTML = `
    ${cardImageHtml(cert)}
    <h2>${localized(cert.title)}</h2>
    <div class="issuer">${subtitle(cert)}</div>
    ${description ? `<p>${description}</p>` : ""}
    ${cert.date ? `<div class="meta-row"><span>${t(IS_PROJECTS ? "projectDate" : "issuedOn")}</span><span>${formatDate(cert.date)}</span></div>` : ""}
    ${cert.credentialId ? `<div class="meta-row"><span>${t("credentialId")}</span><span>${cert.credentialId}</span></div>` : ""}
    ${cert.credentialUrl ? `<a class="verify-link" href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer">${t("verifyLink")}</a>` : ""}
    ${cert.demoUrl ? `<a class="verify-link" href="${cert.demoUrl}" target="_blank" rel="noopener noreferrer">${t("demoLink")}</a>` : ""}
    ${cert.repoUrl ? `<a class="verify-link" href="${cert.repoUrl}" target="_blank" rel="noopener noreferrer">${t("repoLink")}</a>` : ""}
  `;
  overlay.classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.add("hidden");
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

function initEvents() {
  document.getElementById("logoHome").addEventListener("click", () => {
    document.getElementById("searchInput").value = "";
    currentSearch = "";
    if (!IS_PROJECTS) {
      issuerFilter = "all";
      document.getElementById("issuerLabel").textContent = t("issuerAll");
    }
    visibleCount = INITIAL_VISIBLE;
    updateSearchClearVisibility();
    document.getElementById("searchSuggestions").classList.add("hidden");
    renderCards();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  document.getElementById("langToggle").addEventListener("click", toggleLang);
  document.getElementById("sortToggle").addEventListener("click", toggleSortOrder);
  document.getElementById("loadMoreBtn").addEventListener("click", loadMore);
  if (!IS_PROJECTS) document.getElementById("issuerToggle").addEventListener("click", toggleIssuerDropdown);
  document.getElementById("searchClear").addEventListener("click", clearSearch);
  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalOverlay").addEventListener("click", e => {
    if (e.target.id === "modalOverlay") closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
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
    if (!IS_PROJECTS && !e.target.closest(".issuer-filter-wrap")) {
      document.getElementById("issuerDropdown").classList.add("hidden");
    }
  });
}

function init() {
  initTheme();
  applyI18n();
  renderStats();
  renderIssuerDropdown();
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
