// STREAMIX — Fase 6: TMDB via backend protegido, trailers e filme licenciado.
// A chave TMDB fica no Worker; o navegador conhece apenas a URL pública do proxy.

const elements = {
  search: document.querySelector("#searchInput"),
  grid: document.querySelector("#mediaGrid"),
  empty: document.querySelector("#emptyState"),
  error: document.querySelector("#errorState"),
  count: document.querySelector("#catalogCount"),
  gridTitle: document.querySelector("#gridTitle"),
  filterBar: document.querySelector("#filterBar"),
  tmdbMode: document.querySelector("#tmdbModeButton"),
  tmdbStatus: document.querySelector("#tmdbStatus"),
  toast: document.querySelector("#toast"),
  sidebar: document.querySelector("#sidebar"),
  menuToggle: document.querySelector("#menuToggle"),
  currentSection: document.querySelector("#currentSection"),
  dialog: document.querySelector("#detailsDialog"),
  detailTitle: document.querySelector("#detailTitle"),
  detailArt: document.querySelector("#detailArt"),
  detailArtTitle: document.querySelector("#detailArtTitle"),
  detailType: document.querySelector("#detailType"),
  detailMeta: document.querySelector("#detailMeta"),
  detailSynopsis: document.querySelector("#detailSynopsis"),
  detailDisclaimer: document.querySelector("#detailDisclaimer"),
  detailFavorite: document.querySelector("#detailFavoriteButton"),
  detailWatch: document.querySelector("#detailWatchButton"),
  detailTrailer: document.querySelector("#detailTrailerButton"),
  playerDialog: document.querySelector("#playerDialog"),
  playerTitle: document.querySelector("#playerTitle"),
  playerKicker: document.querySelector("#playerKicker"),
  playerStage: document.querySelector("#playerStage"),
  playerVideo: document.querySelector("#streamVideo"),
  youtubeTrailer: document.querySelector("#youtubeTrailer"),
  playerStatus: document.querySelector("#playerStatus"),
  playerPlay: document.querySelector("#playerPlay"),
  playerMute: document.querySelector("#playerMute"),
  playerSeek: document.querySelector("#playerSeek"),
  playerCurrentTime: document.querySelector("#playerCurrentTime"),
  playerDuration: document.querySelector("#playerDuration"),
  playerVolume: document.querySelector("#playerVolume"),
  playerCaptions: document.querySelector("#playerCaptions"),
  playerFullscreen: document.querySelector("#playerFullscreen"),
  playerFooterSource: document.querySelector("#playerFooterSource"),
  playerFooterNote: document.querySelector("#playerFooterNote"),
  appLoader: document.querySelector("#appLoader"),
  loaderMessage: document.querySelector("#loaderMessage"),
  loaderProgressFill: document.querySelector("#loaderProgressFill"),
  loaderProgress: document.querySelector(".loader-progress")
};

const state = {
  catalog: [],
  tmdbResults: [],
  genreMap: {},
  onlineMode: false,
  filter: "all",
  query: "",
  favorites: loadFavorites(),
  selectedItemId: null,
  selectedItem: null,
  selectedTrailerKey: null,
  captionsEnabled: false,
  searchTimer: null,
  requestController: null
};

const DEMO_VIDEO_URL = "assets/videos/streamix-preview.mp4";
const BBB_VIDEO_URL = "https://upload.wikimedia.org/wikipedia/commons/8/88/Big_Buck_Bunny_alt.webm";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/";
const TMDB_PROXY_URL = String(window.STREAMIX_CONFIG?.TMDB_PROXY_URL || "").trim().replace(/\/+$/, "");
const HAS_TMDB_PROXY = /^https:\/\//i.test(TMDB_PROXY_URL) &&
  !TMDB_PROXY_URL.includes("COLE_A_URL") &&
  !TMDB_PROXY_URL.includes("SEU-WORKER");

function getTMDBProxyBase() {
  if (!HAS_TMDB_PROXY) return "";
  return TMDB_PROXY_URL.endsWith("/api") ? TMDB_PROXY_URL : `${TMDB_PROXY_URL}/api`;
}
let toastTimer;

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem("streamix-favorites") || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch (error) {
    console.warn("Não foi possível ler os favoritos:", error);
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem("streamix-favorites", JSON.stringify([...state.favorites]));
  } catch (error) {
    console.warn("Não foi possível salvar os favoritos:", error);
    showToast("O navegador não permitiu salvar sua lista.");
  }
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 2600);
}

function updateAppLoader(message, progress) {
  if (elements.loaderMessage) elements.loaderMessage.textContent = message;
  if (Number.isFinite(progress) && elements.loaderProgressFill) {
    const safeProgress = Math.max(0, Math.min(100, progress));
    elements.loaderProgressFill.style.width = `${safeProgress}%`;
    elements.loaderProgress?.setAttribute("aria-valuenow", String(safeProgress));
  }
}

function hideAppLoader() {
  if (!elements.appLoader || elements.appLoader.classList.contains("is-hidden")) return;
  elements.appLoader.classList.add("is-hidden");
  elements.appLoader.setAttribute("aria-hidden", "true");
  document.body.classList.remove("app-loading");
  window.setTimeout(() => { elements.appLoader.hidden = true; }, 750);
}

function showCatalogLoading(message) {
  elements.grid.replaceChildren();
  const wrapper = document.createElement("div");
  wrapper.className = "catalog-loading";
  wrapper.setAttribute("role", "status");
  const spinner = document.createElement("span");
  spinner.className = "catalog-spinner";
  spinner.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.textContent = message;
  wrapper.append(spinner, label);
  elements.grid.appendChild(wrapper);
}

function setTMDBStatus(message, kind = "normal") {
  elements.tmdbStatus.textContent = message;
  elements.tmdbStatus.classList.toggle("is-error", kind === "error");
  elements.tmdbStatus.classList.toggle("is-success", kind === "success");
}

async function tmdbRequest(path, params = {}, signal) {
  if (!HAS_TMDB_PROXY) {
    throw new Error("Backend TMDB não configurado. Configure TMDB_PROXY_URL em js/config.js.");
  }
  const safePath = String(path).replace(/^\/+/, "");
  const url = new URL(`${getTMDBProxyBase()}/${safePath}`);
  url.search = new URLSearchParams({
    language: "pt-BR",
    include_adult: "false",
    ...params
  }).toString();
  const response = await fetch(url, {
    signal,
    headers: { Accept: "application/json" },
    cache: "no-store"
  });
  let body = null;
  try { body = await response.json(); } catch { /* resposta sem JSON */ }
  if (!response.ok) {
    const detail = body?.error || body?.status_message || `HTTP ${response.status}`;
    throw new Error(`Serviço TMDB: ${detail}`);
  }
  return body;
}

async function checkTMDBBackend() {
  if (!HAS_TMDB_PROXY) {
    setTMDBStatus("Catálogo local ativo. O backend seguro do TMDB ainda precisa ser configurado.");
    return;
  }
  try {
    const response = await fetch(`${getTMDBProxyBase()}/health`, {
      headers: { Accept: "application/json" },
      cache: "no-store"
    });
    const health = await response.json().catch(() => ({}));
    if (!response.ok || !health.configured) {
      throw new Error(health.error || "O Worker está publicado, mas a chave TMDB ainda não foi configurada nele.");
    }
    setTMDBStatus("Backend seguro conectado. Use “Explorar TMDB” para consultar filmes e séries online.", "success");
  } catch (error) {
    console.warn("Backend TMDB indisponível:", error);
    setTMDBStatus("Catálogo local ativo. Não foi possível conectar ao backend TMDB: " + error.message, "error");
  }
}

function imageURL(path, size = "w500") {
  return path ? `${TMDB_IMAGE_BASE}${size}${path}` : "";
}

function mapTMDBItem(raw) {
  const mediaType = raw.media_type || (raw.title || raw.original_title ? "movie" : "tv");
  if (mediaType !== "movie" && mediaType !== "tv") return null;
  const title = raw.title || raw.name || raw.original_title || raw.original_name || "Título sem nome";
  const date = raw.release_date || raw.first_air_date || "";
  const genre = (raw.genre_ids || []).map((id) => state.genreMap[id]).filter(Boolean).join(" · ");
  return {
    id: `tmdb-${mediaType}-${raw.id}`,
    tmdbId: raw.id,
    tmdbType: mediaType,
    isTMDB: true,
    title,
    originalTitle: raw.original_title || raw.original_name || title,
    type: mediaType === "movie" ? "movie" : "series",
    genre: genre || "Gênero não informado",
    year: date ? Number(date.slice(0, 4)) || "" : "",
    rating: Number.isFinite(raw.vote_average) && raw.vote_average > 0 ? `TMDB ★ ${raw.vote_average.toFixed(1)}/10` : "",
    voteAverage: raw.vote_average || null,
    duration: "",
    art: "",
    poster: imageURL(raw.poster_path),
    backdrop: imageURL(raw.backdrop_path, "w1280"),
    synopsis: raw.overview || "Sinopse ainda não disponível em português.",
    videoUrl: ""
  };
}

async function loadTMDBGenres() {
  if (!HAS_TMDB_PROXY) return;
  try {
    const [movies, shows] = await Promise.all([
      tmdbRequest("genre/movie/list"),
      tmdbRequest("genre/tv/list")
    ]);
    for (const item of [...(movies.genres || []), ...(shows.genres || [])]) {
      state.genreMap[item.id] = item.name;
    }
  } catch (error) {
    console.warn("Não foi possível carregar os gêneros TMDB:", error);
  }
}

async function loadCatalog() {
  try {
    const response = await fetch("data/catalog.json");
    if (!response.ok) throw new Error(`Falha ao carregar catálogo local: HTTP ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("O catálogo local precisa conter uma lista JSON.");
    state.catalog = data;
    renderCatalog();
  } catch (error) {
    console.error(error);
    elements.grid.innerHTML = "";
    elements.error.hidden = false;
    elements.count.textContent = "Catálogo indisponível";
  }
}

function getActiveCatalog() {
  return state.onlineMode ? state.tmdbResults : state.catalog;
}

function getFilteredCatalog() {
  return getActiveCatalog().filter((item) => {
    const matchesType = state.filter === "all" ||
      (state.filter === "favorites" && state.favorites.has(item.id)) ||
      item.type === state.filter;
    const searchableText = [item.title, item.originalTitle, item.genre, item.type === "movie" ? "filme" : "série", String(item.year), item.synopsis]
      .join(" ").toLocaleLowerCase("pt-BR");
    return matchesType && (!state.query || searchableText.includes(state.query));
  });
}

function createMediaCard(item) {
  const article = document.createElement("article");
  article.className = "media-card";

  const poster = document.createElement("button");
  poster.type = "button";
  poster.className = `poster ${item.art || ""}`.trim();
  poster.setAttribute("aria-label", `Ver detalhes de ${item.title}`);
  if (item.poster) {
    poster.classList.add("has-image");
    const posterImage = document.createElement("img");
    posterImage.className = "poster-image";
    posterImage.src = item.poster;
    posterImage.alt = `Pôster de ${item.title}`;
    posterImage.loading = "lazy";
    posterImage.addEventListener("error", () => {
      posterImage.remove();
      poster.classList.remove("has-image");
    }, { once: true });
    poster.appendChild(posterImage);
  }

  const posterTop = document.createElement("div");
  posterTop.className = "poster-topline";
  const kind = document.createElement("span");
  kind.className = "poster-kind";
  kind.textContent = item.type === "movie" ? "FILME" : "SÉRIE";
  const posterYear = document.createElement("span");
  posterYear.className = "poster-year";
  posterYear.textContent = item.year || "STREAMIX";
  posterTop.append(kind, posterYear);

  const posterMain = document.createElement("div");
  posterMain.className = "poster-main";
  const posterGenre = document.createElement("span");
  posterGenre.className = "poster-genre";
  posterGenre.textContent = item.genre || "Entretenimento";
  const posterTitle = document.createElement("span");
  posterTitle.className = "poster-title";
  posterTitle.textContent = item.title;
  posterMain.append(posterGenre, posterTitle);

  const posterBottom = document.createElement("div");
  posterBottom.className = "poster-bottom";
  if (item.rating) {
    const posterRating = document.createElement("span");
    posterRating.className = `poster-rating${item.isTMDB ? " tmdb-rating" : ""}`;
    posterRating.textContent = item.rating;
    posterBottom.appendChild(posterRating);
  }
  const posterHint = document.createElement("span");
  posterHint.className = "poster-detail-hint";
  posterHint.textContent = item.videoUrl ? "FILME COMPLETO ↗" : "VER DETALHES ↗";
  posterBottom.appendChild(posterHint);
  poster.append(posterTop, posterMain, posterBottom);
  poster.addEventListener("click", () => openDetails(item.id));

  const meta = document.createElement("div");
  meta.className = "media-meta";
  const copy = document.createElement("div");
  copy.className = "media-copy";
  const title = document.createElement("strong");
  title.textContent = item.title;
  const subtitle = document.createElement("span");
  subtitle.className = "media-subtitle";
  subtitle.textContent = `${item.genre || "Gênero não informado"} · ${item.year || "Ano não informado"}`;
  copy.append(title, subtitle);
  if (item.isTMDB) {
    const tmdbTag = document.createElement("span");
    tmdbTag.className = "tmdb-tag";
    tmdbTag.textContent = "Dados TMDB";
    copy.appendChild(tmdbTag);
  }

  const saveButton = document.createElement("button");
  saveButton.type = "button";
  saveButton.className = `save-button${state.favorites.has(item.id) ? " saved" : ""}`;
  saveButton.textContent = state.favorites.has(item.id) ? "♥" : "♡";
  saveButton.setAttribute("aria-label", `${state.favorites.has(item.id) ? "Remover" : "Adicionar"} ${item.title} ${state.favorites.has(item.id) ? "dos" : "aos"} favoritos`);
  saveButton.setAttribute("aria-pressed", String(state.favorites.has(item.id)));
  saveButton.addEventListener("click", () => toggleFavorite(item.id));
  meta.append(copy, saveButton);

  const facts = document.createElement("div");
  facts.className = "media-facts";
  const typeFact = document.createElement("span");
  typeFact.className = "media-fact";
  typeFact.textContent = item.videoUrl ? "Obra licenciada" : (item.type === "movie" ? "Longa-metragem" : "Série");
  facts.append(typeFact);
  if (item.duration) {
    const durationFact = document.createElement("span");
    durationFact.className = "media-fact";
    durationFact.textContent = item.duration;
    facts.append(durationFact);
  }
  const description = document.createElement("p");
  description.className = "media-description";
  description.textContent = item.synopsis || "Sinopse em breve.";
  article.append(poster, meta, facts, description);
  return article;
}

function renderCatalog() {
  const items = getFilteredCatalog();
  elements.grid.innerHTML = "";
  items.forEach((item) => elements.grid.appendChild(createMediaCard(item)));
  elements.empty.hidden = items.length > 0;
  elements.error.hidden = true;
  elements.count.textContent = `${items.length} ${items.length === 1 ? "título" : "títulos"}`;
  updateFilterButtons();
}

function updateFilterButtons() {
  elements.filterBar.querySelectorAll("[data-filter]").forEach((button) => {
    const active = button.dataset.filter === state.filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function setFilter(filter, title) {
  state.filter = filter;
  elements.gridTitle.textContent = title;
  renderCatalog();
}

function toggleFavorite(itemId) {
  const allItems = [...state.catalog, ...state.tmdbResults];
  const item = allItems.find((entry) => entry.id === itemId) || state.selectedItem;
  if (!item) return;
  if (state.favorites.has(itemId)) {
    state.favorites.delete(itemId);
    showToast(`${item.title} foi removido da sua lista.`);
  } else {
    state.favorites.add(itemId);
    showToast(`${item.title} foi adicionado à sua lista.`);
  }
  saveFavorites();
  renderCatalog();
  updateDetailFavoriteButton();
}

function updateDetailFavoriteButton() {
  const isFavorite = state.favorites.has(state.selectedItemId);
  elements.detailFavorite.textContent = isFavorite ? "♥ Remover da minha lista" : "♡ Adicionar à minha lista";
}

function getBrazilianCertification(item) {
  if (item.tmdbType === "movie") {
    const releases = item.release_dates?.results || [];
    const br = releases.find((entry) => entry.iso_3166_1 === "BR");
    const certification = br?.release_dates?.find((entry) => entry.certification)?.certification;
    return certification || "Classificação não informada";
  }
  const ratings = item.content_ratings?.results || [];
  return ratings.find((entry) => entry.iso_3166_1 === "BR")?.rating || "Classificação não informada";
}

async function openDetails(itemId) {
  const source = getActiveCatalog();
  const item = source.find((entry) => entry.id === itemId) || [...state.catalog, ...state.tmdbResults].find((entry) => entry.id === itemId);
  if (!item) return;
  state.selectedItemId = item.id;
  state.selectedItem = item;
  state.selectedTrailerKey = null;
  elements.detailTrailer.hidden = true;
  elements.detailTitle.textContent = item.title;
  elements.detailArt.className = `details-art ${item.art || ""}`;
  elements.detailArt.style.backgroundImage = item.backdrop
    ? `linear-gradient(0deg, rgba(8,8,16,.88), rgba(8,8,16,.12)), url("${item.backdrop}")`
    : (item.poster ? `linear-gradient(0deg, rgba(8,8,16,.88), rgba(8,8,16,.12)), url("${item.poster}")` : "");
  elements.detailArtTitle.textContent = item.title;
  elements.detailType.textContent = item.videoUrl ? "FILME COMPLETO · CC BY 3.0" : (item.type === "movie" ? "FILME · CATÁLOGO" : "SÉRIE · CATÁLOGO");
  elements.detailMeta.textContent = [item.year, item.genre, item.rating, item.duration].filter(Boolean).join("  •  ");
  elements.detailSynopsis.textContent = item.synopsis || "Sinopse ainda não disponível.";
  elements.detailWatch.textContent = item.videoUrl ? "▶ Assistir filme completo" : "▶ Testar player de demonstração";
  elements.detailDisclaimer.textContent = item.videoUrl
    ? "Obra compartilhada sob licença Creative Commons Atribuição 3.0. A reprodução depende de conexão com a internet. Créditos: Blender Foundation / bigbuckbunny.org."
    : (item.isTMDB ? "Informações, imagens e vídeos obtidos do TMDB. A disponibilidade de trailer depende do cadastro e das restrições de cada vídeo. Este catálogo não fornece o filme completo." : "Esta prévia é um vídeo técnico original do STREAMIX, não é o filme ou episódio selecionado. A reprodução integral depende de autorização de distribuição.");
  updateDetailFavoriteButton();
  if (typeof elements.dialog.showModal === "function" && !elements.dialog.open) elements.dialog.showModal();

  if (item.isTMDB && HAS_TMDB_PROXY) {
    try {
      const append = item.tmdbType === "movie" ? "videos,release_dates" : "videos,content_ratings";
      const details = await tmdbRequest(`${item.tmdbType}/${item.tmdbId}`, { append_to_response: append });
      if (state.selectedItemId !== itemId) return;
      const videos = details.videos?.results || [];
      const trailers = videos.filter((video) => video.site === "YouTube" && video.type === "Trailer" && video.key);
      const selected = trailers.find((video) => video.official && video.iso_639_1 === "pt") || trailers.find((video) => video.official);
      state.selectedTrailerKey = selected?.key || null;
      const certification = getBrazilianCertification({ ...details, tmdbType: item.tmdbType });
      const duration = item.tmdbType === "movie" && details.runtime ? `${details.runtime} min` : (item.tmdbType === "tv" && details.number_of_seasons ? `${details.number_of_seasons} temporada(s)` : "");
      const rating = details.vote_average ? `TMDB ★ ${details.vote_average.toFixed(1)}/10` : item.rating;
      elements.detailMeta.textContent = [item.year, item.genre, certification, duration, rating].filter(Boolean).join("  •  ");
      if (state.selectedTrailerKey) {
        elements.detailTrailer.hidden = false;
        elements.detailTrailer.textContent = "▷ Assistir trailer no YouTube";
      }
    } catch (error) {
      console.warn("Não foi possível carregar os detalhes TMDB:", error);
    }
  }
}

// PLAYER HTML5: demonstração técnica local ou obra CC BY 3.0 selecionada.
function formatPlayerTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function setPlayerStatus(message, visible = true) {
  elements.playerStatus.textContent = message;
  elements.playerStatus.hidden = !visible;
}

function updatePlayerProgress() {
  const video = elements.playerVideo;
  const duration = Number.isFinite(video.duration) ? video.duration : 0;
  const current = Number.isFinite(video.currentTime) ? video.currentTime : 0;
  elements.playerSeek.value = duration ? String((current / duration) * 100) : "0";
  elements.playerCurrentTime.textContent = formatPlayerTime(current);
  elements.playerDuration.textContent = formatPlayerTime(duration);
  elements.playerSeek.style.setProperty("--range-progress", `${duration ? (current / duration) * 100 : 0}%`);
}

function updatePlayerButtons() {
  const video = elements.playerVideo;
  const playing = !video.paused && !video.ended;
  elements.playerPlay.textContent = playing ? "Ⅱ" : "▶";
  elements.playerPlay.setAttribute("aria-label", playing ? "Pausar" : "Reproduzir");
  elements.playerMute.textContent = video.muted || video.volume === 0 ? "◖̸" : "◖";
  elements.playerMute.setAttribute("aria-label", video.muted || video.volume === 0 ? "Ativar som" : "Silenciar");
  elements.playerCaptions.classList.toggle("active", state.captionsEnabled);
  elements.playerCaptions.setAttribute("aria-pressed", String(state.captionsEnabled));
}

function resetPlayerToHTML5() {
  elements.playerStage.classList.remove("youtube-mode");
  elements.youtubeTrailer.hidden = true;
  elements.youtubeTrailer.src = "about:blank";
  elements.playerVideo.hidden = false;
  elements.playerStage.querySelector(".player-controls").hidden = false;
  elements.playerVideo.pause();
  elements.playerVideo.src = DEMO_VIDEO_URL;
  elements.playerVideo.load();
}

function openPlayer() {
  const item = state.selectedItem;
  if (!item) return;
  resetPlayerToHTML5();
  const isLicensedWork = Boolean(item.videoUrl);
  elements.playerTitle.textContent = isLicensedWork ? item.title : `Prévia técnica · ${item.title}`;
  elements.playerKicker.textContent = isLicensedWork ? "STREAMIX PLAYER · OBRA LICENCIADA" : "STREAMIX PLAYER · DEMONSTRAÇÃO";
  elements.playerFooterSource.textContent = isLicensedWork ? "Big Buck Bunny · Blender Foundation" : "Prévia local de demonstração";
  elements.playerFooterNote.textContent = isLicensedWork ? "CC BY 3.0 · mantenha os créditos finais da obra" : "Vídeo técnico original · não é o título selecionado";
  elements.playerVideo.pause();
  elements.playerVideo.src = isLicensedWork ? item.videoUrl : DEMO_VIDEO_URL;
  elements.playerVideo.poster = item.poster || "assets/videos/streamix-preview-poster.jpg";
  elements.playerVideo.load();
  elements.playerVideo.volume = Number(elements.playerVolume.value);
  elements.playerVideo.muted = false;
  state.captionsEnabled = false;
  const captionTrack = elements.playerVideo.textTracks[0];
  if (captionTrack) captionTrack.mode = "hidden";
  elements.playerCaptions.disabled = isLicensedWork;
  elements.playerCaptions.title = isLicensedWork ? "Legenda não fornecida nesta versão" : "Ativar ou desativar legendas";
  updatePlayerButtons();
  updatePlayerProgress();
  setPlayerStatus(isLicensedWork ? "Carregando Big Buck Bunny... a reprodução utiliza internet." : "Preparando a prévia...", true);
  if (elements.dialog.open) elements.dialog.close();
  if (!elements.playerDialog.open) elements.playerDialog.showModal();
  const playAttempt = elements.playerVideo.play();
  if (playAttempt?.catch) playAttempt.catch(() => setPlayerStatus("Vídeo pronto. Pressione reproduzir para começar.", true));
}

function openYouTubeTrailer() {
  if (!state.selectedTrailerKey) return;
  const item = state.selectedItem;
  resetPlayerToHTML5();
  elements.playerTitle.textContent = `Trailer · ${item?.title || "STREAMIX"}`;
  elements.playerKicker.textContent = "TRAILER DO YOUTUBE";
  elements.playerFooterSource.textContent = "Vídeo incorporado do YouTube";
  elements.playerFooterNote.textContent = "O vídeo e os controles são fornecidos pelo YouTube";
  elements.playerVideo.pause();
  elements.playerVideo.hidden = true;
  elements.playerStage.querySelector(".player-controls").hidden = true;
  elements.playerStage.classList.add("youtube-mode");
  elements.youtubeTrailer.hidden = false;
  elements.youtubeTrailer.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(state.selectedTrailerKey)}?autoplay=1&playsinline=1&rel=0`;
  if (elements.dialog.open) elements.dialog.close();
  if (!elements.playerDialog.open) elements.playerDialog.showModal();
}

function closePlayer() {
  if (elements.playerDialog.open) elements.playerDialog.close();
}

elements.detailWatch.addEventListener("click", openPlayer);
elements.detailTrailer.addEventListener("click", openYouTubeTrailer);
document.querySelector("#closePlayer").addEventListener("click", closePlayer);
elements.playerDialog.addEventListener("click", (event) => {
  if (event.target === elements.playerDialog) closePlayer();
});
elements.playerDialog.addEventListener("close", () => {
  elements.playerVideo.pause();
  elements.playerVideo.currentTime = 0;
  elements.youtubeTrailer.src = "about:blank";
  elements.youtubeTrailer.hidden = true;
  elements.playerVideo.hidden = false;
  elements.playerStage.classList.remove("youtube-mode");
  elements.playerStage.querySelector(".player-controls").hidden = false;
  elements.playerVideo.disabled = false;
  elements.playerVideo.src = DEMO_VIDEO_URL;
  elements.playerVideo.poster = "assets/videos/streamix-preview-poster.jpg";
  elements.playerVideo.load();
  elements.playerCaptions.disabled = false;
  updatePlayerProgress();
  updatePlayerButtons();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
});

elements.playerVideo.addEventListener("click", () => {
  if (elements.playerVideo.paused || elements.playerVideo.ended) {
    if (elements.playerVideo.ended) elements.playerVideo.currentTime = 0;
    elements.playerVideo.play().catch(() => setPlayerStatus("Não foi possível iniciar o vídeo. Tente novamente.", true));
  } else elements.playerVideo.pause();
});
elements.playerPlay.addEventListener("click", () => {
  if (elements.playerVideo.paused || elements.playerVideo.ended) {
    if (elements.playerVideo.ended) elements.playerVideo.currentTime = 0;
    elements.playerVideo.play().catch(() => setPlayerStatus("Não foi possível iniciar o vídeo. Tente novamente.", true));
  } else elements.playerVideo.pause();
});
elements.playerMute.addEventListener("click", () => {
  elements.playerVideo.muted = !elements.playerVideo.muted;
  updatePlayerButtons();
});
elements.playerVolume.addEventListener("input", () => {
  elements.playerVideo.volume = Number(elements.playerVolume.value);
  elements.playerVideo.muted = elements.playerVideo.volume === 0;
  updatePlayerButtons();
});
elements.playerSeek.addEventListener("input", () => {
  const duration = elements.playerVideo.duration;
  if (Number.isFinite(duration) && duration > 0) {
    elements.playerVideo.currentTime = (Number(elements.playerSeek.value) / 100) * duration;
    updatePlayerProgress();
  }
});
elements.playerCaptions.addEventListener("click", () => {
  const track = elements.playerVideo.textTracks[0];
  if (!track) { showToast("As legendas desta prévia não estão disponíveis."); return; }
  state.captionsEnabled = !state.captionsEnabled;
  track.mode = state.captionsEnabled ? "showing" : "hidden";
  updatePlayerButtons();
});
elements.playerFullscreen.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (elements.playerStage.requestFullscreen) await elements.playerStage.requestFullscreen();
  } catch (error) {
    console.warn("Não foi possível abrir a tela cheia:", error);
    showToast("A tela cheia não está disponível neste navegador.");
  }
});
elements.playerVideo.addEventListener("loadstart", () => setPlayerStatus("Carregando vídeo...", true));
elements.playerVideo.addEventListener("waiting", () => setPlayerStatus("Aguardando vídeo...", true));
elements.playerVideo.addEventListener("canplay", () => setPlayerStatus("", false));
elements.playerVideo.addEventListener("playing", () => { setPlayerStatus("", false); updatePlayerButtons(); });
elements.playerVideo.addEventListener("pause", updatePlayerButtons);
elements.playerVideo.addEventListener("play", updatePlayerButtons);
elements.playerVideo.addEventListener("timeupdate", updatePlayerProgress);
elements.playerVideo.addEventListener("loadedmetadata", () => {
  updatePlayerProgress();
  const track = elements.playerVideo.textTracks[0];
  if (track) track.mode = state.captionsEnabled ? "showing" : "hidden";
});
elements.playerVideo.addEventListener("ended", () => {
  updatePlayerButtons();
  setPlayerStatus("Reprodução concluída.", true);
});
elements.playerVideo.addEventListener("error", () => {
  updatePlayerButtons();
  const message = state.selectedItem?.videoUrl
    ? "Não foi possível carregar Big Buck Bunny. Verifique sua conexão com a internet."
    : "Não foi possível carregar a prévia. Confira se a pasta assets/videos foi extraída corretamente.";
  setPlayerStatus(message, true);
});
document.addEventListener("fullscreenchange", () => {
  const isFullscreen = document.fullscreenElement === elements.playerStage;
  elements.playerFullscreen.setAttribute("aria-label", isFullscreen ? "Sair da tela cheia" : "Tela cheia");
});

// MODO TMDB — resultados sob demanda; o catálogo local não depende da API.
async function showTrendingTMDB() {
  if (!HAS_TMDB_PROXY) {
    setTMDBStatus("Para ativar a busca online, configure o backend seguro do TMDB e a URL em js/config.js. O catálogo local continua funcionando normalmente.", "error");
    elements.tmdbStatus.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }
  setTMDBStatus("Buscando filmes e séries em alta no TMDB...");
  elements.gridTitle.textContent = "Em alta no TMDB";
  showCatalogLoading("Carregando filmes e séries em alta no TMDB...");
  try {
    await loadTMDBGenres();
    const data = await tmdbRequest("trending/all/week");
    state.tmdbResults = (data.results || []).map(mapTMDBItem).filter(Boolean);
    state.query = "";
    elements.search.value = "";
    renderCatalog();
    setTMDBStatus(`Mostrando ${state.tmdbResults.length} resultados em alta no TMDB. Os dados e imagens são fornecidos pelo TMDB.`, "success");
  } catch (error) {
    console.error(error);
    setTMDBStatus(`${error.message}. Confira a URL do backend e a chave secreta configurada no Worker.`, "error");
    elements.grid.innerHTML = "";
    elements.empty.hidden = false;
    elements.count.textContent = "Busca indisponível";
  }
}

async function searchTMDB(query) {
  if (!HAS_TMDB_PROXY) {
    setTMDBStatus("Configure o backend TMDB e sua URL em js/config.js para usar a pesquisa online.", "error");
    return;
  }
  if (state.requestController) state.requestController.abort();
  const controller = new AbortController();
  state.requestController = controller;
  setTMDBStatus(`Pesquisando “${query}” no TMDB...`);
  showCatalogLoading("Pesquisando no catálogo online...");
  try {
    const data = await tmdbRequest("search/multi", { query, page: "1" }, controller.signal);
    if (controller.signal.aborted) return;
    state.tmdbResults = (data.results || []).map(mapTMDBItem).filter(Boolean);
    state.query = "";
    elements.gridTitle.textContent = `Resultados: ${query}`;
    renderCatalog();
    setTMDBStatus(`${data.total_results || state.tmdbResults.length} resultados encontrados no TMDB.`, "success");
  } catch (error) {
    if (error.name === "AbortError") return;
    console.error(error);
    setTMDBStatus(`${error.message}. Confira o backend TMDB e tente novamente.`, "error");
    elements.grid.innerHTML = "";
    elements.empty.hidden = false;
    elements.count.textContent = "Busca indisponível";
  }
}

function switchTMDBMode() {
  if (!state.onlineMode && !HAS_TMDB_PROXY) {
    setTMDBStatus("A pesquisa online precisa do backend seguro TMDB. Configure TMDB_PROXY_URL em js/config.js; seu catálogo local continua ativo.", "error");
    showToast("Configure a URL do backend TMDB em js/config.js para ativar a busca online.");
    return;
  }
  state.onlineMode = !state.onlineMode;
  state.filter = "all";
  state.query = "";
  elements.search.value = "";
  elements.search.placeholder = state.onlineMode ? "Buscar filmes e séries no TMDB..." : "Buscar títulos...";
  elements.tmdbMode.textContent = state.onlineMode ? "Voltar ao catálogo local" : "Explorar TMDB ↗";
  elements.gridTitle.textContent = state.onlineMode ? "Em alta no TMDB" : "Em destaque";
  updateFilterButtons();
  if (state.onlineMode) showTrendingTMDB();
  else {
    if (state.requestController) state.requestController.abort();
    setTMDBStatus("Catálogo local de demonstração. Use “Explorar TMDB” para buscar mais obras online.");
    renderCatalog();
  }
}

elements.tmdbMode.addEventListener("click", switchTMDBMode);
elements.filterBar.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  const labels = { all: state.onlineMode ? "Em alta no TMDB" : "Em destaque", movie: "Filmes", series: "Séries", favorites: "Minha lista" };
  setFilter(button.dataset.filter, labels[button.dataset.filter]);
});

elements.search.addEventListener("input", () => {
  const value = elements.search.value.trim();
  if (state.onlineMode) {
    clearTimeout(state.searchTimer);
    if (value.length < 2) {
      state.tmdbResults = [];
      renderCatalog();
      setTMDBStatus("Digite pelo menos 2 caracteres para pesquisar no TMDB.");
      return;
    }
    state.searchTimer = setTimeout(() => searchTMDB(value), 450);
  } else {
    state.query = value.toLocaleLowerCase("pt-BR");
    renderCatalog();
  }
});

// Ações da interface existentes.
elements.detailFavorite.addEventListener("click", () => {
  if (state.selectedItemId) toggleFavorite(state.selectedItemId);
});
document.querySelector("#closeDetails").addEventListener("click", () => elements.dialog.close());
elements.dialog.addEventListener("click", (event) => { if (event.target === elements.dialog) elements.dialog.close(); });
elements.menuToggle.addEventListener("click", () => {
  const isOpen = elements.sidebar.classList.toggle("open");
  elements.menuToggle.setAttribute("aria-expanded", String(isOpen));
});
document.addEventListener("click", (event) => {
  const insideSidebar = elements.sidebar.contains(event.target);
  const clickedToggle = elements.menuToggle.contains(event.target);
  if (window.innerWidth <= 700 && !insideSidebar && !clickedToggle) {
    elements.sidebar.classList.remove("open");
    elements.menuToggle.setAttribute("aria-expanded", "false");
  }
});
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    const page = link.dataset.page;
    elements.currentSection.textContent = link.querySelector(".nav-text").textContent;
    elements.sidebar.classList.remove("open");
    elements.menuToggle.setAttribute("aria-expanded", "false");
    const navigation = {
      inicio: ["all", "Em destaque"], movie: ["movie", "Filmes"], filmes: ["movie", "Filmes"],
      series: ["series", "Séries"], favoritos: ["favorites", "Minha lista"]
    };
    if (page === "tv") { showToast("A área de TV ao vivo será desenvolvida em outra fase."); return; }
    if (state.onlineMode) switchTMDBMode();
    const [filter, title] = navigation[page] || navigation.inicio;
    setFilter(filter, title);
    document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
document.querySelector("#exploreButton").addEventListener("click", () => document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth" }));
document.querySelector("#aboutButton").addEventListener("click", () => document.querySelector("#creditos").scrollIntoView({ behavior: "smooth", block: "center" }));
document.querySelector("#noticeButton").addEventListener("click", () => showToast("O STREAMIX usa dados do TMDB quando a API está configurada."));

elements.grid.addEventListener("keydown", (event) => {
  const keys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"];
  if (!keys.includes(event.key)) return;
  const posters = [...elements.grid.querySelectorAll(".poster")];
  const currentIndex = posters.indexOf(document.activeElement);
  if (currentIndex < 0) return;
  const columns = Math.max(1, getComputedStyle(elements.grid).gridTemplateColumns.split(" ").length);
  const moves = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns };
  const next = posters[currentIndex + moves[event.key]];
  if (next) { event.preventDefault(); next.focus(); }
});

async function bootSTREAMIX() {
  // Failsafe: se uma rede externa demorar, a interface não fica presa no loading.
  const failsafe = window.setTimeout(hideAppLoader, 10000);
  try {
    updateAppLoader("Preparando sua biblioteca...", 22);
    await loadCatalog();

    updateAppLoader("Verificando a conexão segura...", 62);
    const backendCheck = checkTMDBBackend();
    await Promise.race([
      backendCheck,
      new Promise((resolve) => window.setTimeout(resolve, 1800))
    ]);

    updateAppLoader("Organizando filmes, séries e novidades...", 91);
    await new Promise((resolve) => window.setTimeout(resolve, 420));
    updateAppLoader("Tudo pronto. Bem-vindo ao STREAMIX!", 100);
    await new Promise((resolve) => window.setTimeout(resolve, 380));
  } catch (error) {
    console.error("Falha durante a inicialização do STREAMIX:", error);
  } finally {
    window.clearTimeout(failsafe);
    hideAppLoader();
  }
}

bootSTREAMIX();
console.info("STREAMIX inicializada. Fase 6 — TMDB via backend protegido, trailers, player e loading neon.");
