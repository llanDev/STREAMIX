// STREAMIX — Fase 8: perfis locais, histórico e integração TMDB protegida.
// A chave TMDB fica no Worker; o navegador conhece apenas a URL pública do proxy.

const elements = {
  search: document.querySelector("#searchInput"),
  grid: document.querySelector("#mediaGrid"),
  empty: document.querySelector("#emptyState"),
  emptyTitle: document.querySelector("#emptyTitle"),
  emptyMessage: document.querySelector("#emptyMessage"),
  emptyActionButton: document.querySelector("#emptyActionButton"),
  error: document.querySelector("#errorState"),
  count: document.querySelector("#catalogCount"),
  gridTitle: document.querySelector("#gridTitle"),
  filterBar: document.querySelector("#filterBar"),
  tmdbMode: document.querySelector("#tmdbModeButton"),
  tmdbModeLabel: document.querySelector("#tmdbModeLabel"),
  tmdbStatus: document.querySelector("#tmdbStatus"),
  toast: document.querySelector("#toast"),
  sidebar: document.querySelector("#sidebar"),
  menuToggle: document.querySelector("#menuToggle"),
  profileSwitcher: document.querySelector("#profileSwitcher"),
  activeProfileAvatar: document.querySelector("#activeProfileAvatar"),
  activeProfileName: document.querySelector("#activeProfileName"),
  compactProfileSwitcher: document.querySelector("#compactProfileSwitcher"),
  compactProfileAvatar: document.querySelector("#compactProfileAvatar"),
  compactProfileName: document.querySelector("#compactProfileName"),
  profilesDialog: document.querySelector("#profilesDialog"),
  profilesDialogHeader: document.querySelector(".profiles-dialog-header"),
  profilesDialogTitle: document.querySelector("#profilesDialogTitle"),
  profilesDescription: document.querySelector("#profilesDescription"),
  entryWelcomePanel: document.querySelector("#entryWelcomePanel"),
  enterStreamixButton: document.querySelector("#enterStreamixButton"),
  closeProfiles: document.querySelector("#closeProfiles"),
  profilesOverview: document.querySelector("#profilesOverview"),
  profileList: document.querySelector("#profileList"),
  addProfileButton: document.querySelector("#addProfileButton"),
  profileForm: document.querySelector("#profileForm"),
  profileFormTitle: document.querySelector("#profileFormTitle"),
  profileName: document.querySelector("#profileName"),
  profileAvatarOptions: document.querySelector("#profileAvatarOptions"),
  profileAvatarShapeOptions: document.querySelector("#profileAvatarShapeOptions"),
  profileFormError: document.querySelector("#profileFormError"),
  cancelProfileForm: document.querySelector("#cancelProfileForm"),
  profileDeleteConfirm: document.querySelector("#profileDeleteConfirm"),
  profileDeleteMessage: document.querySelector("#profileDeleteMessage"),
  cancelProfileDelete: document.querySelector("#cancelProfileDelete"),
  confirmProfileDelete: document.querySelector("#confirmProfileDelete"),
  currentSection: document.querySelector("#currentSection"),
  hero: document.querySelector("#homeHero"),
  heroImage: document.querySelector("#heroImage"),
  heroKicker: document.querySelector("#heroKicker"),
  heroTitle: document.querySelector("#heroTitle"),
  heroDescription: document.querySelector("#heroDescription"),
  heroTrailerButton: document.querySelector("#heroTrailerButton"),
  heroPagination: document.querySelector("#heroPagination"),
  heroAnnouncement: document.querySelector("#heroAnnouncement"),
  historyExploreButton: document.querySelector("#historyExploreButton"),
  liveSection: document.querySelector("#tv"),
  liveChannelControls: document.querySelector("#liveChannelControls"),
  liveSearch: document.querySelector("#liveChannelSearch"),
  liveFavoritesFilter: document.querySelector("#liveFavoritesFilter"),
  liveCategoryFilters: document.querySelector("#liveCategoryFilters"),
  liveChannelGrid: document.querySelector("#liveChannelGrid"),
  liveChannelEmpty: document.querySelector("#liveChannelEmpty"),
  liveEmptyTitle: document.querySelector("#liveEmptyTitle"),
  liveEmptyMessage: document.querySelector("#liveEmptyMessage"),
  liveCandidateLinks: document.querySelector("#liveCandidateLinks"),
  liveCandidateLinkList: document.querySelector("#liveCandidateLinkList"),
  liveEpgChannelName: document.querySelector("#liveEpgChannelName"),
  liveEpgList: document.querySelector("#liveEpgList"),
  liveEpgEmpty: document.querySelector("#liveEpgEmpty"),
  livePlayerDialog: document.querySelector("#livePlayerDialog"),
  livePlayerTitle: document.querySelector("#livePlayerTitle"),
  livePlayerStatus: document.querySelector("#livePlayerStatus"),
  closeLivePlayer: document.querySelector("#closeLivePlayer"),
  dialog: document.querySelector("#detailsDialog"),
  detailTitle: document.querySelector("#detailTitle"),
  detailArt: document.querySelector("#detailArt"),
  detailArtTitle: document.querySelector("#detailArtTitle"),
  detailType: document.querySelector("#detailType"),
  detailMeta: document.querySelector("#detailMeta"),
  detailSynopsis: document.querySelector("#detailSynopsis"),
  detailDisclaimer: document.querySelector("#detailDisclaimer"),
  detailAvailability: document.querySelector("#detailAvailability"),
  detailSeriesSection: document.querySelector("#detailSeriesSection"),
  detailSeasonList: document.querySelector("#detailSeasonList"),
  detailEpisodesEmpty: document.querySelector("#detailEpisodesEmpty"),
  detailFavorite: document.querySelector("#detailFavoriteButton"),
  detailWatch: document.querySelector("#detailWatchButton"),
  detailTrailer: document.querySelector("#detailTrailerButton"),
  playerDialog: document.querySelector("#playerDialog"),
  playerTitle: document.querySelector("#playerTitle"),
  playerKicker: document.querySelector("#playerKicker"),
  playerProfileSwitcher: document.querySelector("#playerProfileSwitcher"),
  playerProfileAvatar: document.querySelector("#playerProfileAvatar"),
  playerProfileName: document.querySelector("#playerProfileName"),
  liveFrame: document.querySelector("#liveFrame"),
  livePlayerSourceLink: document.querySelector("#livePlayerSourceLink"),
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
  playerQuality: document.querySelector("#playerQuality"),
  playerAudioTrack: document.querySelector("#playerAudioTrack"),
  playerFullscreen: document.querySelector("#playerFullscreen"),
  playerNextEpisode: document.querySelector("#playerNextEpisode"),
  playerFooterSource: document.querySelector("#playerFooterSource"),
  playerFooterNote: document.querySelector("#playerFooterNote"),
  appLoader: document.querySelector("#appLoader"),
  loaderMessage: document.querySelector("#loaderMessage"),
  loaderProgressFill: document.querySelector("#loaderProgressFill"),
  loaderProgress: document.querySelector(".loader-progress")
};

const PROFILE_STORE_KEY = "streamix-profiles-v1";
const PLAYER_AUDIO_PREFERENCES_KEY = "streamix-player-audio-v1";
const LEGACY_FAVORITES_KEY = "streamix-favorites";
const LEGACY_WATCH_HISTORY_KEY = "streamix-watch-history";
const DEFAULT_PROFILE_ID = "profile-default";
const WATCH_HISTORY_LIMIT = 50;
const WATCH_HISTORY_SAVE_INTERVAL = 10000;
const DEFAULT_PLAYER_AUDIO_PREFERENCES = {
  volume: 1,
  muted: false,
  lastNonZeroVolume: 1
};
const PROFILE_AVATARS = [
  { id: "violet", label: "Roxo", glyph: "✦" },
  { id: "blue", label: "Azul", glyph: "◈" },
  { id: "rose", label: "Rosa", glyph: "✿" },
  { id: "mint", label: "Verde", glyph: "❋" },
  { id: "gold", label: "Dourado", glyph: "★" },
  { id: "red", label: "Vermelho", glyph: "◆" },
  { id: "cyan", label: "Ciano", glyph: "✧" },
  { id: "orange", label: "Laranja", glyph: "●" }
];
const PROFILE_AVATAR_SHAPES = [
  { id: "rounded", label: "Quadrado arredondado" },
  { id: "circle", label: "Circular" }
];

function clampPlayerVolume(value, fallback = 1) {
  const volume = Number(value);
  return Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : fallback;
}

function loadPlayerAudioPreferences() {
  try {
    const saved = JSON.parse(localStorage.getItem(PLAYER_AUDIO_PREFERENCES_KEY) || "null");
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      return { ...DEFAULT_PLAYER_AUDIO_PREFERENCES };
    }
    const volume = clampPlayerVolume(saved.volume);
    const lastNonZeroVolume = clampPlayerVolume(
      saved.lastNonZeroVolume,
      volume > 0 ? volume : DEFAULT_PLAYER_AUDIO_PREFERENCES.lastNonZeroVolume
    );
    return {
      volume,
      muted: saved.muted === true || volume === 0,
      lastNonZeroVolume: lastNonZeroVolume > 0
        ? lastNonZeroVolume
        : DEFAULT_PLAYER_AUDIO_PREFERENCES.lastNonZeroVolume
    };
  } catch (error) {
    console.warn("Não foi possível ler as preferências de áudio do player:", error);
    return { ...DEFAULT_PLAYER_AUDIO_PREFERENCES };
  }
}

let playerAudioPreferences = loadPlayerAudioPreferences();

function savePlayerAudioPreferences() {
  try {
    localStorage.setItem(PLAYER_AUDIO_PREFERENCES_KEY, JSON.stringify(playerAudioPreferences));
    return true;
  } catch (error) {
    console.warn("Não foi possível salvar as preferências de áudio do player:", error);
    return false;
  }
}

function syncPlayerAudioPreferencesFromVideo() {
  const video = elements.playerVideo;
  playerAudioPreferences.volume = clampPlayerVolume(video.volume);
  playerAudioPreferences.muted = video.muted || playerAudioPreferences.volume === 0;
  if (playerAudioPreferences.volume > 0) {
    playerAudioPreferences.lastNonZeroVolume = playerAudioPreferences.volume;
  }
  elements.playerVolume.value = String(playerAudioPreferences.volume);
  elements.playerVolume.setAttribute("aria-valuetext", `${Math.round(playerAudioPreferences.volume * 100)}%`);
  updatePlayerButtons();
}

function applyPlayerAudioPreferences() {
  const video = elements.playerVideo;
  elements.playerVolume.min = "0";
  elements.playerVolume.max = "1";
  elements.playerVolume.step = "0.01";
  video.volume = playerAudioPreferences.volume;
  video.muted = playerAudioPreferences.muted || playerAudioPreferences.volume === 0;
  syncPlayerAudioPreferencesFromVideo();
}

function readLegacyFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(LEGACY_FAVORITES_KEY) || "[]");
    if (!Array.isArray(saved)) {
      console.warn("A lista antiga de favoritos tem um formato inválido.");
      return [];
    }
    return [...new Set(saved.filter((id) => typeof id === "string" && id.length > 0))];
  } catch (error) {
    console.warn("Não foi possível migrar os favoritos antigos:", error);
    return [];
  }
}

function normalizeWatchHistory(entries) {
  if (!Array.isArray(entries)) {
    console.warn("O histórico salvo tem um formato inválido.");
    return [];
  }
  const validEntries = entries.filter((entry) =>
    entry &&
    typeof entry.id === "string" &&
    Number.isFinite(entry.position) && entry.position >= 0 &&
    Number.isFinite(entry.duration) && entry.duration > 0 &&
    Number.isFinite(entry.updatedAt) &&
    typeof entry.completed === "boolean"
  );
  if (validEntries.length !== entries.length) {
    console.warn("Alguns registros inválidos do histórico foram ignorados.");
  }
  const latestById = new Map();
  validEntries.forEach((entry) => {
    const current = latestById.get(entry.id);
    if (!current || entry.updatedAt > current.updatedAt) latestById.set(entry.id, entry);
  });
  return [...latestById.values()]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, WATCH_HISTORY_LIMIT);
}

function readLegacyWatchHistory() {
  try {
    return normalizeWatchHistory(JSON.parse(localStorage.getItem(LEGACY_WATCH_HISTORY_KEY) || "[]"));
  } catch (error) {
    console.warn("Não foi possível migrar o histórico antigo:", error);
    return [];
  }
}

function createDefaultProfile() {
  return {
    id: DEFAULT_PROFILE_ID,
    name: "Visitante",
    avatarId: "violet",
    avatarShape: "rounded",
    createdAt: Date.now(),
    favorites: [],
    liveFavorites: [],
    watchHistory: []
  };
}

function makeInitialProfileStore() {
  const profile = createDefaultProfile();
  profile.favorites = readLegacyFavorites();
  profile.watchHistory = readLegacyWatchHistory();
  return {
    schemaVersion: 1,
    activeProfileId: DEFAULT_PROFILE_ID,
    migration: { legacyDataImported: true, importedAt: Date.now() },
    profiles: [profile]
  };
}

function normalizeProfileStore(saved) {
  if (!saved || saved.schemaVersion !== 1 || !Array.isArray(saved.profiles)) {
    throw new Error("O armazenamento de perfis tem um formato incompatível.");
  }
  const knownAvatarIds = new Set(PROFILE_AVATARS.map((avatar) => avatar.id));
  const knownAvatarShapes = new Set(PROFILE_AVATAR_SHAPES.map((shape) => shape.id));
  const profilesById = new Map();
  saved.profiles.forEach((profile) => {
    if (
      !profile ||
      typeof profile.id !== "string" || !profile.id ||
      typeof profile.name !== "string" || !profile.name.trim() ||
      !knownAvatarIds.has(profile.avatarId) ||
      (profile.avatarShape !== undefined && !knownAvatarShapes.has(profile.avatarShape)) ||
      !Array.isArray(profile.favorites) ||
      (profile.liveFavorites !== undefined && !Array.isArray(profile.liveFavorites)) ||
      !Array.isArray(profile.watchHistory) ||
      profile.watchHistory.length > WATCH_HISTORY_LIMIT
    ) throw new Error("Um perfil salvo contém campos inválidos.");
    if (profilesById.has(profile.id)) throw new Error("O armazenamento contém IDs de perfil duplicados.");
    const invalidFavorite = profile.favorites.some((id) => typeof id !== "string" || !id.length);
    const invalidLiveFavorite = (profile.liveFavorites || []).some((id) => typeof id !== "string" || !id.length);
    const invalidHistory = profile.watchHistory.some((entry) =>
      !entry ||
      typeof entry.id !== "string" ||
      !Number.isFinite(entry.position) || entry.position < 0 ||
      !Number.isFinite(entry.duration) || entry.duration <= 0 ||
      !Number.isFinite(entry.updatedAt) ||
      typeof entry.completed !== "boolean"
    );
    if (invalidFavorite || invalidLiveFavorite || invalidHistory) throw new Error("Um perfil salvo contém dados pessoais inválidos.");
    profilesById.set(profile.id, {
      id: profile.id,
      name: profile.name.trim(),
      avatarId: profile.avatarId,
      avatarShape: knownAvatarShapes.has(profile.avatarShape) ? profile.avatarShape : "rounded",
      createdAt: Number.isFinite(profile.createdAt) ? profile.createdAt : Date.now(),
      favorites: Array.isArray(profile.favorites)
        ? [...new Set(profile.favorites.filter((id) => typeof id === "string" && id.length > 0))]
        : [],
      liveFavorites: Array.isArray(profile.liveFavorites)
        ? [...new Set(profile.liveFavorites.filter((id) => typeof id === "string" && id.length > 0))]
        : [],
      watchHistory: normalizeWatchHistory(profile.watchHistory || [])
    });
  });
  const profiles = [...profilesById.values()];
  if (!profiles.length) throw new Error("O armazenamento de perfis não contém perfis válidos.");
  const activeProfileId = profiles.some((profile) => profile.id === saved.activeProfileId)
    ? saved.activeProfileId
    : profiles[0].id;
  const legacyDataImported = saved.migration?.legacyDataImported === true;
  return {
    schemaVersion: 1,
    activeProfileId,
    migration: {
      legacyDataImported,
      importedAt: Number.isFinite(saved.migration?.importedAt) ? saved.migration.importedAt : null
    },
    profiles
  };
}

function verifyProfileStore(expected) {
  const saved = JSON.parse(localStorage.getItem(PROFILE_STORE_KEY) || "null");
  if (
    !saved ||
    saved.schemaVersion !== 1 ||
    saved.activeProfileId !== expected.activeProfileId ||
    saved.migration?.legacyDataImported !== true ||
    !Array.isArray(saved.profiles) ||
    saved.profiles.length !== expected.profiles.length
  ) return false;
  return expected.profiles.every((profile) => {
    const persisted = saved.profiles.find((entry) => entry.id === profile.id);
    return persisted &&
      persisted.avatarShape === profile.avatarShape &&
      JSON.stringify(persisted.favorites) === JSON.stringify(profile.favorites) &&
      JSON.stringify(persisted.liveFavorites || []) === JSON.stringify(profile.liveFavorites) &&
      JSON.stringify(persisted.watchHistory) === JSON.stringify(profile.watchHistory);
  });
}

function loadProfileStore() {
  try {
    const raw = localStorage.getItem(PROFILE_STORE_KEY);
    if (raw === null) {
      const store = makeInitialProfileStore();
      try {
        localStorage.setItem(PROFILE_STORE_KEY, JSON.stringify(store));
        if (!verifyProfileStore(store)) throw new Error("A verificação do perfil inicial falhou.");
        return { store, blocked: false, warning: "" };
      } catch (error) {
        console.warn("A migração dos dados locais ainda não pôde ser persistida:", error);
        return { store, blocked: false, warning: "Os dados migrados estão disponíveis nesta sessão, mas não puderam ser salvos." };
      }
    }

    const store = normalizeProfileStore(JSON.parse(raw));
    if (!store.migration.legacyDataImported) {
      const initialProfile = store.profiles.find((profile) => profile.id === DEFAULT_PROFILE_ID);
      if (initialProfile) {
        initialProfile.favorites = [...new Set([...initialProfile.favorites, ...readLegacyFavorites()])];
        const mergedHistory = normalizeWatchHistory([...initialProfile.watchHistory, ...readLegacyWatchHistory()]);
        initialProfile.watchHistory = mergedHistory;
      }
      store.migration.legacyDataImported = true;
      store.migration.importedAt = Date.now();
      try {
        localStorage.setItem(PROFILE_STORE_KEY, JSON.stringify(store));
        if (!verifyProfileStore(store)) throw new Error("A verificação da migração dos perfis falhou.");
      } catch (error) {
        console.warn("A migração dos dados antigos não pôde ser confirmada:", error);
        return { store, blocked: false, warning: "A migração está pendente. Os dados antigos foram mantidos para nova tentativa." };
      }
    }
    return { store, blocked: false, warning: "" };
  } catch (error) {
    console.warn("Não foi possível ler os perfis salvos; o armazenamento original foi preservado:", error);
    return {
      store: makeInitialProfileStore(),
      blocked: true,
      warning: "O armazenamento de perfis está inválido ou indisponível. As alterações não serão persistidas."
    };
  }
}

const profileStoreLoad = loadProfileStore();
const initialActiveProfile = profileStoreLoad.store.profiles.find(
  (profile) => profile.id === profileStoreLoad.store.activeProfileId
) || profileStoreLoad.store.profiles[0];

const state = {
  catalog: [],
  vodCatalog: { version: 1, movies: [], series: [] },
  vodCatalogError: null,
  tmdbResults: [],
  genreMap: {},
  onlineMode: false,
  filter: "all",
  query: "",
  profileStore: profileStoreLoad.store,
  profileStorageBlocked: profileStoreLoad.blocked,
  profileStorageWarning: profileStoreLoad.warning,
  activeProfileId: initialActiveProfile.id,
  favorites: new Set(initialActiveProfile.favorites),
  liveFavorites: new Set(initialActiveProfile.liveFavorites || []),
  watchHistory: initialActiveProfile.watchHistory,
  liveChannels: [],
  liveCandidates: [],
  liveLoadError: false,
  liveCategory: "all",
  liveQuery: "",
  liveFavoritesOnly: false,
  selectedLiveChannelId: null,
  profileEditingId: null,
  profileEditingAvatarId: "violet",
  profileEditingAvatarShape: "rounded",
  profilePendingDeleteId: null,
  profileEntryGateOpen: false,
  entryExperienceShown: false,
  selectedItemId: null,
  selectedItem: null,
  selectedVODRecord: null,
  selectedVODSource: null,
  selectedTrailerKey: null,
  captionsEnabled: false,
  searchTimer: null,
  requestController: null
};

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
let activeHistoryItemId = null;
let playbackProfileId = null;
let heroSlides = [];
let activeHeroIndex = 0;
let heroTransitionTimer = null;
let pendingResumeTime = 0;
let pendingSourceSwitchTime = null;
let resumeAfterSourceSwitch = false;
let lastHistorySaveAt = 0;
let historyStorageWarningShown = false;

function getProfile(profileId = state.activeProfileId) {
  return state.profileStore.profiles.find((profile) => profile.id === profileId) || null;
}

function persistProfileStore(message = "O navegador não permitiu salvar seus dados locais.") {
  if (state.profileStorageBlocked) {
    showToast(state.profileStorageWarning || message);
    return false;
  }
  state.profileStore.activeProfileId = state.activeProfileId;
  try {
    localStorage.setItem(PROFILE_STORE_KEY, JSON.stringify(state.profileStore));
    historyStorageWarningShown = false;
    state.profileStorageWarning = "";
    return true;
  } catch (error) {
    console.warn("Não foi possível salvar os dados dos perfis:", error);
    if (!historyStorageWarningShown) {
      showToast(message);
      historyStorageWarningShown = true;
    }
    return false;
  }
}

function saveFavorites() {
  const profile = getProfile();
  if (!profile) {
    console.error("O perfil ativo não existe; os favoritos não foram salvos.");
    showToast("Não foi possível salvar os favoritos deste perfil.");
    return;
  }
  profile.favorites = [...state.favorites];
  persistProfileStore("O navegador não permitiu salvar sua lista.");
}

function saveLiveFavorites() {
  const profile = getProfile();
  if (!profile) {
    console.error("O perfil ativo não existe; os canais favoritos não foram salvos.");
    showToast("Não foi possível salvar os canais favoritos deste perfil.");
    return;
  }
  profile.liveFavorites = [...state.liveFavorites];
  persistProfileStore("O navegador não permitiu salvar os canais favoritos.");
}

function saveWatchHistory(profileId = state.activeProfileId, history = state.watchHistory) {
  const profile = getProfile(profileId);
  if (!profile) {
    console.error("O perfil associado ao histórico não existe; o progresso não foi salvo.");
    return false;
  }
  profile.watchHistory = history;
  if (profileId === state.activeProfileId) state.watchHistory = history;
  return persistProfileStore("O navegador não permitiu salvar seu histórico.");
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 2600);
}

function getProfileAvatar(avatarId) {
  return PROFILE_AVATARS.find((avatar) => avatar.id === avatarId) || PROFILE_AVATARS[0];
}

function updateActiveProfileUI() {
  const profile = getProfile();
  if (!profile) return;
  const avatar = getProfileAvatar(profile.avatarId);
  const avatarShapeClass = `profile-avatar-shape-${profile.avatarShape || "rounded"}`;
  elements.activeProfileAvatar.className = `profile-avatar avatar-${avatar.id} ${avatarShapeClass}`;
  elements.activeProfileAvatar.textContent = avatar.glyph;
  elements.activeProfileName.textContent = profile.name;
  elements.profileSwitcher.setAttribute("aria-label", `Perfil ativo: ${profile.name}. Selecionar ou gerenciar perfis`);
  elements.compactProfileAvatar.className = `profile-avatar avatar-${avatar.id} ${avatarShapeClass}`;
  elements.compactProfileAvatar.textContent = avatar.glyph;
  elements.compactProfileName.textContent = profile.name;
  elements.compactProfileSwitcher.setAttribute("aria-label", `Perfil ativo: ${profile.name}. Selecionar ou gerenciar perfis`);
  elements.playerProfileAvatar.className = `profile-avatar avatar-${avatar.id} ${avatarShapeClass}`;
  elements.playerProfileAvatar.textContent = avatar.glyph;
  elements.playerProfileName.textContent = profile.name;
  elements.playerProfileSwitcher.setAttribute("aria-label", `Perfil ativo: ${profile.name}. Trocar perfil durante a reprodução`);
}

function renderProfileList() {
  const addProfileButton = elements.addProfileButton;
  elements.profileList.replaceChildren();
  state.profileStore.profiles.forEach((profile) => {
    const row = document.createElement("article");
    row.className = "profile-row";
    const choice = document.createElement("button");
    choice.type = "button";
    choice.className = `profile-choice${profile.id === state.activeProfileId ? " active" : ""}`;
    choice.setAttribute("aria-pressed", String(profile.id === state.activeProfileId));
    const avatar = getProfileAvatar(profile.avatarId);
    const avatarNode = document.createElement("span");
    avatarNode.className = `profile-avatar avatar-${avatar.id} profile-avatar-shape-${profile.avatarShape || "rounded"}`;
    avatarNode.textContent = avatar.glyph;
    avatarNode.setAttribute("aria-hidden", "true");
    const name = document.createElement("strong");
    name.textContent = profile.name;
    const activeLabel = document.createElement("span");
    activeLabel.className = "profile-active-label";
    activeLabel.textContent = profile.id === state.activeProfileId ? "Ativo" : "Selecionar";
    choice.append(avatarNode, name, activeLabel);
    choice.addEventListener("click", () => switchProfile(profile.id));

    const actions = document.createElement("div");
    actions.className = "profile-row-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "profile-action-button";
    edit.textContent = "Editar";
    edit.setAttribute("aria-label", `Editar perfil ${profile.name}`);
    edit.addEventListener("click", () => openProfileForm(profile.id));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "profile-action-button profile-action-delete";
    remove.textContent = "Excluir";
    remove.setAttribute("aria-label", `Excluir perfil ${profile.name}`);
    remove.disabled = state.profileStore.profiles.length < 2;
    remove.addEventListener("click", () => requestProfileDeletion(profile.id));
    actions.append(edit, remove);

    row.append(choice, actions);
    elements.profileList.appendChild(row);
  });
  elements.profileList.appendChild(addProfileButton);
}

function renderProfileAvatarOptions() {
  elements.profileAvatarOptions.replaceChildren();
  PROFILE_AVATARS.forEach((avatar) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = `profile-avatar-option avatar-${avatar.id} profile-avatar-shape-${state.profileEditingAvatarShape}${state.profileEditingAvatarId === avatar.id ? " selected" : ""}`;
    option.textContent = avatar.glyph;
    option.setAttribute("aria-label", `Avatar ${avatar.label}`);
    option.setAttribute("aria-pressed", String(state.profileEditingAvatarId === avatar.id));
    option.addEventListener("click", () => {
      state.profileEditingAvatarId = avatar.id;
      renderProfileAvatarOptions();
    });
    elements.profileAvatarOptions.appendChild(option);
  });
}

function renderProfileAvatarShapeOptions() {
  elements.profileAvatarShapeOptions.replaceChildren();
  PROFILE_AVATAR_SHAPES.forEach((shape) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = `profile-shape-option${state.profileEditingAvatarShape === shape.id ? " selected" : ""}`;
    option.setAttribute("aria-label", shape.label);
    option.setAttribute("aria-pressed", String(state.profileEditingAvatarShape === shape.id));
    const preview = document.createElement("span");
    preview.className = `profile-shape-preview profile-avatar-shape-${shape.id}`;
    preview.textContent = getProfileAvatar(state.profileEditingAvatarId).glyph;
    preview.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.textContent = shape.label;
    option.append(preview, label);
    option.addEventListener("click", () => {
      state.profileEditingAvatarShape = shape.id;
      renderProfileAvatarShapeOptions();
      renderProfileAvatarOptions();
    });
    elements.profileAvatarShapeOptions.appendChild(option);
  });
}

function showProfileOverview() {
  state.profileEditingId = null;
  state.profilePendingDeleteId = null;
  elements.profilesOverview.hidden = false;
  elements.profileForm.hidden = true;
  elements.profileDeleteConfirm.hidden = true;
}

function resetProfileEntryState() {
  state.profileEntryGateOpen = false;
  elements.profilesDialog.classList.remove("entry-flow");
  elements.profilesDialog.setAttribute("aria-labelledby", "profilesDialogTitle");
  elements.entryWelcomePanel.hidden = true;
  elements.profilesDialogHeader.hidden = false;
  elements.closeProfiles.hidden = false;
  elements.profilesDialogTitle.textContent = "Who's watching?";
  elements.profilesDescription.textContent = "Cada perfil mantém sua própria lista e seu histórico neste navegador.";
}

function showEntryWelcome() {
  if (state.entryExperienceShown || !elements.profilesDialog) return;
  state.entryExperienceShown = true;
  state.profileEntryGateOpen = true;
  elements.profilesDialog.classList.add("entry-flow");
  elements.profilesDialog.setAttribute("aria-labelledby", "entryWelcomeTitle");
  elements.entryWelcomePanel.hidden = false;
  elements.profilesDialogHeader.hidden = true;
  elements.closeProfiles.hidden = true;
  elements.profilesOverview.hidden = true;
  elements.profileForm.hidden = true;
  elements.profileDeleteConfirm.hidden = true;
  elements.profilesDialog.showModal();
  elements.enterStreamixButton.focus();
}

function openProfileManager() {
  if (state.profileEntryGateOpen) return;
  resetProfileEntryState();
  showProfileOverview();
  renderProfileList();
  if (!elements.profilesDialog.open) elements.profilesDialog.showModal();
  const activeChoice = elements.profileList.querySelector(".profile-choice.active");
  activeChoice?.focus();
}

function openProfileForm(profileId = null) {
  const profile = profileId ? getProfile(profileId) : null;
  if (profileId && !profile) {
    showToast("Não foi possível encontrar esse perfil.");
    return;
  }
  state.profileEditingId = profile?.id || null;
  state.profileEditingAvatarId = profile?.avatarId || PROFILE_AVATARS[0].id;
  state.profileEditingAvatarShape = profile?.avatarShape || "rounded";
  elements.profilesOverview.hidden = true;
  elements.profileDeleteConfirm.hidden = true;
  elements.profileForm.hidden = false;
  elements.profileFormTitle.textContent = profile ? "Editar perfil" : "Criar perfil";
  elements.profileName.value = profile?.name || "";
  elements.profileFormError.textContent = "";
  renderProfileAvatarOptions();
  renderProfileAvatarShapeOptions();
  elements.profileName.focus();
}

function switchProfile(profileId) {
  const nextProfile = getProfile(profileId);
  if (!nextProfile) {
    showToast("Não foi possível encontrar esse perfil.");
    return;
  }
  if (playbackProfileId) savePlaybackProgress(true);
  const currentProfile = getProfile();
  if (currentProfile) {
    currentProfile.favorites = [...state.favorites];
    currentProfile.liveFavorites = [...state.liveFavorites];
    currentProfile.watchHistory = state.watchHistory;
  }
  state.activeProfileId = nextProfile.id;
  state.favorites = new Set(nextProfile.favorites);
  state.liveFavorites = new Set(nextProfile.liveFavorites || []);
  state.watchHistory = nextProfile.watchHistory;
  persistProfileStore();
  updateActiveProfileUI();
  renderCatalog();
  renderWatchHistory();
  renderLiveChannels();
  updateDetailFavoriteButton();
  renderProfileList();
  if (elements.profilesDialog.open) elements.profilesDialog.close();
  if (state.profileEntryGateOpen) resetProfileEntryState();
  if (currentProfile?.id !== nextProfile.id) showToast(`Perfil alterado para ${nextProfile.name}.`);
}

function requestProfileDeletion(profileId) {
  const profile = getProfile(profileId);
  if (!profile) {
    showToast("Não foi possível encontrar esse perfil.");
    return;
  }
  if (state.profileStore.profiles.length < 2) {
    showToast("Mantenha pelo menos um perfil na STREAMIX.");
    return;
  }
  state.profilePendingDeleteId = profile.id;
  elements.profileDeleteMessage.textContent =
    `Excluir “${profile.name}”? Os favoritos do catálogo, os canais STREAMIX favoritos e o histórico de reprodução deste perfil também serão removidos permanentemente.`;
  elements.profilesOverview.hidden = true;
  elements.profileForm.hidden = true;
  elements.profileDeleteConfirm.hidden = false;
  elements.confirmProfileDelete.focus();
}

function deletePendingProfile() {
  const profile = getProfile(state.profilePendingDeleteId);
  if (!profile || state.profileStore.profiles.length < 2) {
    showProfileOverview();
    renderProfileList();
    return;
  }
  if (playbackProfileId === profile.id) {
    savePlaybackProgress(true);
    activeHistoryItemId = null;
    playbackProfileId = null;
    pendingResumeTime = 0;
    if (elements.playerDialog.open) elements.playerDialog.close();
  }
  const wasActive = profile.id === state.activeProfileId;
  state.profileStore.profiles = state.profileStore.profiles.filter((entry) => entry.id !== profile.id);
  if (wasActive) {
    const nextProfile = state.profileStore.profiles[0];
    state.activeProfileId = nextProfile.id;
    state.favorites = new Set(nextProfile.favorites);
    state.liveFavorites = new Set(nextProfile.liveFavorites || []);
    state.watchHistory = nextProfile.watchHistory;
  }
  persistProfileStore();
  updateActiveProfileUI();
  renderCatalog();
  renderWatchHistory();
  renderLiveChannels();
  updateDetailFavoriteButton();
  showProfileOverview();
  renderProfileList();
  showToast(`Perfil ${profile.name} e seus dados locais foram removidos.`);
}

elements.profileSwitcher.addEventListener("click", openProfileManager);
elements.compactProfileSwitcher.addEventListener("click", openProfileManager);
elements.playerProfileSwitcher.addEventListener("click", openProfileManager);
elements.enterStreamixButton.addEventListener("click", () => {
  elements.entryWelcomePanel.hidden = true;
  elements.profilesDialogHeader.hidden = false;
  elements.profilesDialogTitle.textContent = "Who's watching?";
  elements.profilesDescription.textContent = "Escolha um perfil para abrir sua página inicial personalizada.";
  elements.profilesDialog.setAttribute("aria-labelledby", "profilesDialogTitle");
  showProfileOverview();
  renderProfileList();
  elements.profileList.querySelector(".profile-choice.active")?.focus();
});
elements.closeProfiles.addEventListener("click", () => {
  if (!state.profileEntryGateOpen) elements.profilesDialog.close();
});
elements.profilesDialog.addEventListener("cancel", (event) => {
  if (state.profileEntryGateOpen) event.preventDefault();
});
elements.profilesDialog.addEventListener("click", (event) => {
  if (event.target === elements.profilesDialog && !state.profileEntryGateOpen) elements.profilesDialog.close();
});
elements.addProfileButton.addEventListener("click", () => openProfileForm());
elements.cancelProfileForm.addEventListener("click", () => {
  showProfileOverview();
  renderProfileList();
});
elements.profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = elements.profileName.value.trim();
  if (!name) {
    elements.profileFormError.textContent = "Informe um nome para o perfil.";
    elements.profileName.focus();
    return;
  }
  const profile = state.profileEditingId ? getProfile(state.profileEditingId) : null;
  if (state.profileEditingId && !profile) {
    elements.profileFormError.textContent = "Esse perfil não está mais disponível.";
    return;
  }
  if (profile) {
    profile.name = name;
    profile.avatarId = state.profileEditingAvatarId;
    profile.avatarShape = state.profileEditingAvatarShape;
  } else {
    const newProfile = {
      id: `profile-${window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}`,
      name,
      avatarId: state.profileEditingAvatarId,
      avatarShape: state.profileEditingAvatarShape,
      createdAt: Date.now(),
      favorites: [],
      liveFavorites: [],
      watchHistory: []
    };
    state.profileStore.profiles.push(newProfile);
  }
  persistProfileStore();
  showProfileOverview();
  renderProfileList();
  if (!profile) {
    const newProfile = state.profileStore.profiles[state.profileStore.profiles.length - 1];
    switchProfile(newProfile.id);
  } else {
    updateActiveProfileUI();
    renderProfileList();
    elements.profileList.querySelector(".profile-choice.active")?.focus();
  }
});
elements.cancelProfileDelete.addEventListener("click", () => {
  showProfileOverview();
  renderProfileList();
});
elements.confirmProfileDelete.addEventListener("click", deletePendingProfile);
elements.profileList.addEventListener("keydown", (event) => {
  if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) return;
  const choices = [...elements.profileList.querySelectorAll(".profile-choice")];
  const index = choices.indexOf(document.activeElement);
  if (index < 0) return;
  const columns = Math.max(1, getComputedStyle(elements.profileList).gridTemplateColumns.split(" ").length);
  const direction = {
    ArrowRight: 1,
    ArrowDown: columns,
    ArrowLeft: -1,
    ArrowUp: -columns
  }[event.key];
  const next = choices[index + direction];
  if (next) {
    event.preventDefault();
    next.focus();
  }
});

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
  const transitionDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 750;
  window.setTimeout(() => {
    elements.appLoader.hidden = true;
    showEntryWelcome();
  }, transitionDelay);
}

function showCatalogLoading(message) {
  elements.grid.replaceChildren();
  elements.grid.setAttribute("aria-busy", "true");
  elements.empty.hidden = true;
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

function selectHeroSlide(index, animate = true) {
  if (!heroSlides.length) return;
  activeHeroIndex = (index + heroSlides.length) % heroSlides.length;
  const item = heroSlides[activeHeroIndex];
  elements.heroTrailerButton.hidden = !getOfficialYouTubeTrailerKey(item.trailer);
  if (animate) {
    const content = elements.hero.querySelector(".hero-content");
    content.classList.add("is-changing");
    window.clearTimeout(heroTransitionTimer);
    heroTransitionTimer = window.setTimeout(() => content.classList.remove("is-changing"), 180);
  }
  elements.heroKicker.textContent = `${item.type === "movie" ? "FILME" : "SÉRIE"} · ${item.year || "STREAMIX"}`;
  elements.heroTitle.textContent = item.title;
  elements.heroDescription.textContent = item.synopsis || "Confira este destaque no catálogo STREAMIX.";
  elements.heroAnnouncement.textContent = `Destaque ${activeHeroIndex + 1} de ${heroSlides.length}: ${item.title}`;

  elements.heroImage.classList.remove("is-ready");
  elements.heroImage.hidden = true;
  const imagePath = item.poster;
  elements.heroImage.onload = () => {
    if (elements.heroImage.getAttribute("src") !== imagePath) return;
    elements.heroImage.hidden = false;
    requestAnimationFrame(() => elements.heroImage.classList.add("is-ready"));
  };
  elements.heroImage.onerror = () => {
    if (elements.heroImage.getAttribute("src") === imagePath) elements.heroImage.hidden = true;
  };
  elements.heroImage.src = imagePath;

  elements.heroPagination.querySelectorAll("button").forEach((button, buttonIndex) => {
    const active = buttonIndex === activeHeroIndex;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function renderHeroSlides(catalog) {
  heroSlides = catalog
    .filter((item) => item?.featured && typeof item.title === "string" && typeof item.poster === "string" && item.poster)
    .slice(0, 3);
  if (!heroSlides.length) {
    heroSlides = catalog
      .filter((item) => item && typeof item.title === "string" && typeof item.poster === "string" && item.poster)
      .slice(0, 3);
  }

  elements.heroPagination.replaceChildren();
  elements.heroPagination.hidden = heroSlides.length < 2;
  if (!heroSlides.length) {
    elements.heroImage.hidden = true;
    elements.heroTrailerButton.hidden = true;
    elements.heroTitle.textContent = "Destaques indisponíveis";
    elements.heroKicker.textContent = "CATÁLOGO STREAMIX";
    elements.heroDescription.textContent = "Não foi possível carregar os destaques. Consulte o catálogo abaixo.";
    return;
  }

  heroSlides.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hero-pagination-button";
    button.setAttribute("aria-label", `Mostrar destaque ${index + 1}: ${item.title}`);
    button.setAttribute("aria-controls", "heroTitle");
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => selectHeroSlide(index));
    elements.heroPagination.appendChild(button);
  });
  selectHeroSlide(0, false);
}

elements.heroPagination.addEventListener("keydown", (event) => {
  const buttons = [...elements.heroPagination.querySelectorAll("button")];
  const currentIndex = buttons.indexOf(event.target);
  if (currentIndex < 0 || !buttons.length) return;
  let nextIndex = currentIndex;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % buttons.length;
  else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
  else if (event.key === "Home") nextIndex = 0;
  else if (event.key === "End") nextIndex = buttons.length - 1;
  else return;
  event.preventDefault();
  buttons[nextIndex].focus();
  selectHeroSlide(nextIndex);
});

function updateCatalogEmptyState(items) {
  if (items.length) {
    elements.empty.hidden = true;
    return;
  }

  const query = elements.search.value.trim();
  let title = "Nenhum título encontrado";
  let message = "Tente outra busca ou filtro.";
  let actionLabel = "Ver catálogo completo";
  let action = "all";

  if (state.filter === "favorites") {
    title = query ? "Sua lista não tem resultados para essa busca" : "Sua lista está vazia";
    message = query ? "Limpe a busca para ver todos os títulos salvos neste perfil." : "Salve um título pelo ícone de coração para encontrá-lo aqui.";
    actionLabel = query ? "Limpar busca" : "Explorar catálogo";
    action = query ? "clear-search" : "all";
  } else if (query) {
    title = `Nenhum resultado para “${query}”`;
    message = state.onlineMode ? "Experimente outros termos ou confira a ortografia." : "Tente um título, gênero, ano ou sinopse diferente.";
    actionLabel = "Limpar busca";
    action = "clear-search";
  } else if (state.filter === "movie" || state.filter === "series") {
    title = state.filter === "movie" ? "Nenhum filme nesta seleção" : "Nenhuma série nesta seleção";
    message = "Veja todos os títulos disponíveis no catálogo.";
  } else if (state.onlineMode) {
    title = "Nenhum destaque do TMDB disponível";
    message = "O catálogo local continua disponível enquanto o serviço online não retorna resultados.";
    actionLabel = "Voltar ao catálogo local";
    action = "local";
  }

  elements.emptyTitle.textContent = title;
  elements.emptyMessage.textContent = message;
  elements.emptyActionButton.textContent = actionLabel;
  elements.emptyActionButton.hidden = false;
  elements.emptyActionButton.onclick = () => {
    if (action === "clear-search") {
      elements.search.value = "";
      elements.search.dispatchEvent(new Event("input", { bubbles: true }));
      elements.search.focus();
    } else if (action === "local") {
      switchTMDBMode();
    } else {
      setFilter("all", state.onlineMode ? "Em alta no TMDB" : "Em destaque");
    }
  };
  elements.empty.hidden = false;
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
    setTMDBStatus("Backend seguro conectado. Use “Trailers TMDB” para consultar filmes e séries online.", "success");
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
    synopsis: raw.overview || "Sinopse ainda não disponível em português."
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
    renderHeroSlides(data);
    renderCatalog();
    renderWatchHistory();
  } catch (error) {
    console.error(error);
    renderHeroSlides([]);
    elements.grid.innerHTML = "";
    elements.grid.setAttribute("aria-busy", "false");
    elements.error.hidden = false;
    elements.count.textContent = "Catálogo indisponível";
  }
}

async function loadVODCatalog() {
  try {
    const response = await fetch("data/vod-catalog.json");
    if (!response.ok) throw new Error(`Falha ao carregar manifesto VOD: HTTP ${response.status}`);
    const data = await response.json();
    if (
      data?.version !== 1 ||
      !Array.isArray(data.movies) ||
      !Array.isArray(data.series)
    ) {
      throw new Error("O manifesto VOD não corresponde ao formato esperado.");
    }

    state.vodCatalog = data;
    state.vodCatalogError = null;
  } catch (error) {
    state.vodCatalog = { version: 1, movies: [], series: [] };
    state.vodCatalogError = error;
    console.error("A disponibilidade VOD não pôde ser verificada:", error);
  }
}

const LIVE_EMBED_HOSTS = new Set(["www2.camara.leg.br", "aovivo.ebc.com.br"]);
const LIVE_SOURCE_HOSTS = new Set(["www2.camara.leg.br", "canalgov.ebc.com.br"]);

function isOfficialLiveUrl(value, allowedHosts) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && allowedHosts.has(url.hostname);
  } catch (error) {
    return false;
  }
}

function validateLiveProgram(program) {
  return Boolean(
    program &&
    typeof program.title === "string" && program.title.trim() &&
    typeof program.startsAt === "string" && Number.isFinite(Date.parse(program.startsAt)) &&
    typeof program.endsAt === "string" && Number.isFinite(Date.parse(program.endsAt)) &&
    Date.parse(program.endsAt) > Date.parse(program.startsAt) &&
    (program.description === undefined || typeof program.description === "string")
  );
}

function validateLiveCandidate(candidate) {
  return Boolean(
    candidate &&
    typeof candidate.id === "string" && candidate.id.trim() &&
    typeof candidate.name === "string" && candidate.name.trim() &&
    typeof candidate.category === "string" && candidate.category.trim() &&
    candidate.status === "pending-manual-validation" &&
    isOfficialLiveUrl(candidate.sourcePageUrl, LIVE_SOURCE_HOSTS) &&
    isOfficialLiveUrl(candidate.embedUrl, LIVE_EMBED_HOSTS)
  );
}

function validateLiveChannel(channel) {
  const validation = channel?.manualValidation;
  return Boolean(
    channel &&
    typeof channel.id === "string" && channel.id.trim() &&
    typeof channel.name === "string" && channel.name.trim() &&
    typeof channel.category === "string" && channel.category.trim() &&
    typeof channel.description === "string" &&
    channel.kind === "official-embed" &&
    channel.status === "available" &&
    isOfficialLiveUrl(channel.sourcePageUrl, LIVE_SOURCE_HOSTS) &&
    isOfficialLiveUrl(channel.embedUrl, LIVE_EMBED_HOSTS) &&
    validation?.audioConfirmed === true &&
    validation?.videoConfirmed === true &&
    typeof validation.confirmedAt === "string" &&
    Number.isFinite(Date.parse(validation.confirmedAt)) &&
    Array.isArray(channel.programs) &&
    channel.programs.every(validateLiveProgram)
  );
}

async function loadLiveChannels() {
  elements.liveChannelGrid.setAttribute("aria-busy", "true");
  try {
    const response = await fetch("data/live-channels.json");
    if (!response.ok) throw new Error(`Falha ao carregar canais STREAMIX: HTTP ${response.status}`);
    const data = await response.json();
    if (
      !data ||
      !Array.isArray(data.available) ||
      !data.available.every(validateLiveChannel) ||
      !Array.isArray(data.candidates) ||
      !data.candidates.every(validateLiveCandidate)
    ) {
      throw new Error("O catálogo de canais STREAMIX contém dados inválidos.");
    }
    const allItems = [...data.available, ...data.candidates];
    const ids = allItems.map((channel) => channel.id);
    if (new Set(ids).size !== ids.length) {
      throw new Error("O catálogo de canais STREAMIX contém identificadores duplicados.");
    }
    state.liveChannels = data.available;
    state.liveCandidates = data.candidates;
    state.liveLoadError = false;
    state.selectedLiveChannelId = data.available[0]?.id || null;
    elements.liveChannelControls.hidden = data.available.length === 0;
    renderLiveCategoryFilters();
    renderLiveChannels();
    renderLiveEPG();
  } catch (error) {
    console.error("Não foi possível carregar os canais STREAMIX:", error);
    state.liveChannels = [];
    state.liveCandidates = [];
    state.liveLoadError = true;
    state.selectedLiveChannelId = null;
    elements.liveChannelControls.hidden = true;
    elements.liveCandidateLinks.hidden = true;
    elements.liveChannelGrid.replaceChildren();
    elements.liveChannelGrid.setAttribute("aria-busy", "false");
    elements.liveChannelEmpty.hidden = false;
    elements.liveEmptyTitle.textContent = "Canais indisponíveis";
    elements.liveEmptyMessage.textContent = "Não foi possível carregar o catálogo local de canais. Tente atualizar a página.";
    renderLiveCategoryFilters();
    renderLiveEPG();
  }
}

function renderLiveCandidateLinks() {
  elements.liveCandidateLinkList.replaceChildren();
  const showCandidates = !state.liveLoadError && state.liveChannels.length === 0 && state.liveCandidates.length > 0;
  elements.liveCandidateLinks.hidden = !showCandidates;
  if (!showCandidates) return;

  state.liveCandidates.forEach((candidate) => {
    const link = document.createElement("a");
    link.href = candidate.sourcePageUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${candidate.name} · página oficial ↗`;
    elements.liveCandidateLinkList.appendChild(link);
  });
}

function renderLiveCategoryFilters() {
  elements.liveCategoryFilters.replaceChildren();
  const categories = [...new Set(state.liveChannels.map((channel) => channel.category))]
    .sort((a, b) => a.localeCompare(b, "pt-BR"));
  const options = [["all", "Todos"], ...categories.map((category) => [category, category])];
  options.forEach(([value, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "live-category-button";
    button.textContent = label;
    button.setAttribute("aria-pressed", String(state.liveCategory === value));
    button.addEventListener("click", () => {
      state.liveCategory = value;
      renderLiveCategoryFilters();
      renderLiveChannels();
    });
    elements.liveCategoryFilters.append(button);
  });
}

function toggleLiveFavorite(channelId) {
  if (state.liveFavorites.has(channelId)) state.liveFavorites.delete(channelId);
  else state.liveFavorites.add(channelId);
  saveLiveFavorites();
  renderLiveChannels();
}

function renderLiveChannels() {
  const query = state.liveQuery.trim().toLocaleLowerCase("pt-BR");
  const channels = state.liveChannels.filter((channel) => {
    const matchesQuery = !query ||
      `${channel.name} ${channel.category} ${channel.description}`.toLocaleLowerCase("pt-BR").includes(query);
    const matchesCategory = state.liveCategory === "all" || channel.category === state.liveCategory;
    const matchesFavorites = !state.liveFavoritesOnly || state.liveFavorites.has(channel.id);
    return matchesQuery && matchesCategory && matchesFavorites;
  });
  elements.liveChannelControls.hidden = state.liveChannels.length === 0;
  elements.liveChannelGrid.replaceChildren();
  elements.liveChannelGrid.setAttribute("aria-busy", "false");
  elements.liveChannelEmpty.hidden = channels.length > 0 || state.liveLoadError;

  if (!channels.length && !state.liveLoadError) {
    if (state.liveFavoritesOnly && !state.liveFavorites.size) {
      elements.liveEmptyTitle.textContent = "Nenhum canal favorito";
      elements.liveEmptyMessage.textContent = "Marque canais STREAMIX com a estrela para encontrá-los aqui neste perfil.";
    } else if (state.liveFavoritesOnly) {
      elements.liveEmptyTitle.textContent = "Nenhum favorito encontrado";
      elements.liveEmptyMessage.textContent = "Tente outro termo de busca ou remova filtros de categoria.";
    } else if (state.liveChannels.length === 0 && state.liveCandidates.length > 0) {
      elements.liveEmptyTitle.textContent = "Nenhum canal validado disponível";
      elements.liveEmptyMessage.textContent = `${state.liveCandidates.map((candidate) => candidate.name).join(" e ")} aguardam confirmação manual de áudio e vídeo. Até lá, não são exibidos como canais disponíveis.`;
    } else {
      elements.liveEmptyTitle.textContent = "Nenhum canal encontrado";
      elements.liveEmptyMessage.textContent = "Tente outro termo ou filtro.";
    }
  }
  renderLiveCandidateLinks();

  channels.forEach((channel) => {
    const card = document.createElement("article");
    card.className = "live-channel-card";

    const heading = document.createElement("div");
    heading.className = "live-channel-card-heading";
    const identity = document.createElement("div");
    const title = document.createElement("h4");
    title.textContent = channel.name;
    const category = document.createElement("span");
    category.className = "live-channel-category";
    category.textContent = channel.category;
    identity.append(title, category);

    const status = document.createElement("span");
    status.className = "live-channel-status";
    status.textContent = "ÁUDIO E VÍDEO VALIDADOS";
    heading.append(identity, status);

    const description = document.createElement("p");
    description.className = "live-channel-description";
    description.textContent = channel.description;

    const actions = document.createElement("div");
    actions.className = "live-channel-actions";
    const playButton = document.createElement("button");
    playButton.type = "button";
    playButton.className = "button button-primary";
    playButton.textContent = "Abrir canal";
    playButton.setAttribute("aria-label", `Abrir ${channel.name}`);
    playButton.addEventListener("click", () => openLivePlayer(channel));

    const guideButton = document.createElement("button");
    guideButton.type = "button";
    guideButton.className = "button button-ghost live-guide-button";
    guideButton.textContent = "Ver EPG";
    guideButton.setAttribute("aria-label", `Ver guia de programação de ${channel.name}`);
    guideButton.addEventListener("click", () => {
      state.selectedLiveChannelId = channel.id;
      renderLiveEPG();
    });

    const favoriteButton = document.createElement("button");
    const isFavorite = state.liveFavorites.has(channel.id);
    favoriteButton.type = "button";
    favoriteButton.className = "live-channel-favorite";
    favoriteButton.textContent = isFavorite ? "★" : "☆";
    favoriteButton.setAttribute("aria-pressed", String(isFavorite));
    favoriteButton.setAttribute("aria-label", `${isFavorite ? "Remover dos" : "Adicionar aos"} favoritos de canais STREAMIX: ${channel.name}`);
    favoriteButton.addEventListener("click", () => toggleLiveFavorite(channel.id));
    actions.append(playButton, guideButton, favoriteButton);

    card.append(heading, description, actions);
    elements.liveChannelGrid.append(card);
  });
}

function renderLiveEPG() {
  elements.liveEpgList.replaceChildren();
  const channel = state.liveChannels.find((entry) => entry.id === state.selectedLiveChannelId);
  const programs = channel
    ? [...channel.programs].sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
    : [];
  elements.liveEpgChannelName.textContent = channel ? `Guia de ${channel.name}` : "";
  elements.liveEpgEmpty.hidden = programs.length > 0;
  if (!programs.length) {
    elements.liveEpgEmpty.textContent = channel
      ? `Nenhuma programação autorizada foi fornecida para ${channel.name}. Não exibimos horários ou programas inventados.`
      : "O EPG permanece vazio até que existam canais disponíveis e dados de programação autorizados.";
    return;
  }

  const formatter = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
  programs.forEach((program) => {
    const item = document.createElement("li");
    item.className = "live-epg-item";
    const time = document.createElement("div");
    time.className = "live-epg-time";
    const startsAt = document.createElement("time");
    startsAt.dateTime = program.startsAt;
    startsAt.textContent = formatter.format(new Date(program.startsAt));
    const endsAt = document.createElement("time");
    endsAt.dateTime = program.endsAt;
    endsAt.textContent = formatter.format(new Date(program.endsAt));
    time.append(startsAt, document.createTextNode(" – "), endsAt);
    const details = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = program.title;
    details.append(title);
    if (program.description) {
      const description = document.createElement("p");
      description.textContent = program.description;
      details.append(description);
    }
    item.append(time, details);
    elements.liveEpgList.append(item);
  });
}

function setLivePlayerStatus(message) {
  elements.livePlayerStatus.hidden = false;
  elements.livePlayerStatus.textContent = message;
}

function openLivePlayer(channel) {
  const availableChannel = state.liveChannels.find((entry) => entry.id === channel.id);
  if (!availableChannel || !validateLiveChannel(availableChannel)) {
    showToast("Este canal não foi validado para reprodução dentro da STREAMIX.");
    return;
  }
  state.selectedLiveChannelId = channel.id;
  renderLiveEPG();
  elements.livePlayerTitle.textContent = channel.name;
  elements.liveFrame.removeAttribute("src");
  elements.liveFrame.title = `Player oficial de ${channel.name}`;
  elements.liveFrame.src = channel.embedUrl;
  elements.liveFrame.hidden = false;
  setLivePlayerStatus("Este é o player oficial incorporado. A STREAMIX não consegue confirmar a reprodução dentro do iframe; verifique áudio e vídeo no player. Se houver falha, abra a página oficial.");
  elements.livePlayerSourceLink.href = channel.sourcePageUrl;
  elements.livePlayerSourceLink.hidden = false;
  if (!elements.livePlayerDialog.open) elements.livePlayerDialog.showModal();
}

function closeLivePlayerDialog() {
  elements.liveFrame.removeAttribute("src");
  elements.liveFrame.hidden = true;
  elements.livePlayerSourceLink.hidden = true;
  if (elements.livePlayerDialog.open) elements.livePlayerDialog.close();
}

elements.liveSearch.addEventListener("input", () => {
  state.liveQuery = elements.liveSearch.value;
  renderLiveChannels();
});
elements.liveFavoritesFilter.addEventListener("click", () => {
  state.liveFavoritesOnly = !state.liveFavoritesOnly;
  elements.liveFavoritesFilter.setAttribute("aria-pressed", String(state.liveFavoritesOnly));
  renderLiveChannels();
});
elements.closeLivePlayer.addEventListener("click", closeLivePlayerDialog);
elements.livePlayerDialog.addEventListener("close", () => {
  elements.liveFrame.removeAttribute("src");
  elements.liveFrame.hidden = true;
  elements.livePlayerSourceLink.hidden = true;
});
elements.livePlayerDialog.addEventListener("click", (event) => {
  if (event.target === elements.livePlayerDialog) closeLivePlayerDialog();
});

function getActiveCatalog() {
  return state.onlineMode ? state.tmdbResults : state.catalog;
}

const VOD_MIME_TYPES = Object.freeze({
  mp4: "video/mp4",
  webm: "video/webm"
});

function isValidVODRecord(record) {
  if (!record || typeof record !== "object" || !record.source || !record.rights) return false;
  const { source, rights } = record;
  if (
    !record.id ||
    record.availability !== "available" ||
    !isValidVODSource(source) ||
    !rights.license ||
    !rights.licenseUrl ||
    !rights.sourceUrl ||
    !rights.attribution
  ) return false;

  try {
    const licenseURL = new URL(rights.licenseUrl);
    const sourcePageURL = new URL(rights.sourceUrl);
    return (!record.sources || (
      Array.isArray(record.sources) &&
      record.sources.every(isValidVODSource)
    )) &&
      licenseURL.protocol === "https:" &&
      sourcePageURL.protocol === "https:";
  } catch {
    return false;
  }
}

function isValidVODSource(source) {
  const expectedMimeType = VOD_MIME_TYPES[source?.format];
  if (!expectedMimeType || source.mimeType !== expectedMimeType || typeof source.url !== "string") return false;
  try {
    const sourceURL = new URL(source.url, window.location.href);
    const sameOriginSource = sourceURL.origin === window.location.origin &&
      sourceURL.protocol === window.location.protocol;
    return sourceURL.protocol === "https:" || sameOriginSource;
  } catch {
    return false;
  }
}

function isValidVODTextTrack(track) {
  if (!(
    track &&
    (track.kind === "captions" || track.kind === "subtitles") &&
    typeof track.url === "string" &&
    typeof track.language === "string" &&
    typeof track.label === "string" &&
    track.label
  )) return false;
  try {
    const trackURL = new URL(track.url, window.location.href);
    return trackURL.protocol === "https:" ||
      (trackURL.origin === window.location.origin && trackURL.protocol === window.location.protocol);
  } catch {
    return false;
  }
}

function getVODMovieRecord(itemId) {
  return state.vodCatalog.movies.find((record) => record.catalogId === itemId) || null;
}

function getVODSeriesRecord(itemId) {
  return state.vodCatalog.series.find((record) => record.catalogId === itemId) || null;
}

function getVODEpisodeContext(episodeId) {
  for (const series of state.vodCatalog.series) {
    for (const season of Array.isArray(series.seasons) ? series.seasons : []) {
      if (!Number.isInteger(season.number) || season.number < 1) continue;
      const episodes = Array.isArray(season.episodes) ? season.episodes : [];
      const episode = episodes.find((record) => isVODEpisodeMetadata(record) && record.id === episodeId);
      if (episode) return { episode, series, season };
    }
  }
  return null;
}

function isVODEpisodeMetadata(episode) {
  return Boolean(
    episode &&
    typeof episode.id === "string" &&
    episode.id.trim() &&
    typeof episode.title === "string" &&
    episode.title.trim() &&
    Number.isInteger(episode.number) &&
    episode.number > 0
  );
}

function getVODEpisodeRecord(episodeId) {
  return getVODEpisodeContext(episodeId)?.episode || null;
}

function getNextPlayableEpisode(episodeId) {
  const context = getVODEpisodeContext(episodeId);
  if (!context) return null;
  const orderedEpisodes = (Array.isArray(context.series.seasons) ? context.series.seasons : [])
    .filter((season) => Number.isInteger(season.number) && season.number > 0 && Array.isArray(season.episodes))
    .flatMap((season) => season.episodes
      .filter(isVODEpisodeMetadata)
      .map((episode) => ({ season, episode })))
    .sort((a, b) => a.season.number - b.season.number || a.episode.number - b.episode.number);
  const currentIndex = orderedEpisodes.findIndex(({ episode }) => episode.id === episodeId);
  const next = orderedEpisodes[currentIndex + 1];
  if (!next || !isAuthorizedPlayable({ id: next.episode.id, type: "episode" })) return null;
  return getEpisodeCatalogItem(next.episode.id);
}

function getEpisodeCatalogItem(episodeId) {
  const context = getVODEpisodeContext(episodeId);
  if (!context?.episode?.title || !context.series.catalogId) return null;
  const seriesItem = state.catalog.find((item) => item.id === context.series.catalogId);
  if (!seriesItem) return null;
  const { episode, season } = context;
  return {
    id: episode.id,
    type: "episode",
    title: episode.title,
    originalTitle: episode.originalTitle || episode.title,
    genre: seriesItem.genre,
    year: episode.year || seriesItem.year,
    rating: seriesItem.rating,
    duration: episode.duration || "",
    art: seriesItem.art,
    poster: episode.poster || seriesItem.poster,
    synopsis: episode.synopsis || seriesItem.synopsis,
    seriesId: seriesItem.id,
    seriesTitle: seriesItem.title,
    seasonNumber: season.number,
    episodeNumber: episode.number
  };
}

function renderSeriesEpisodes(item) {
  const record = getVODSeriesRecord(item.id);
  const seasons = (Array.isArray(record?.seasons) ? record.seasons : [])
    .filter((season) => Number.isInteger(season.number) && season.number > 0 && Array.isArray(season.episodes));
  const episodes = seasons.flatMap((season) =>
    season.episodes
      .filter(isVODEpisodeMetadata)
      .map((episode) => ({ season, episode }))
  );
  const playableEpisodes = episodes.filter(({ episode }) =>
    isAuthorizedPlayable({ id: episode.id, type: "episode" })
  );
  elements.detailSeasonList.replaceChildren();
  elements.detailEpisodesEmpty.hidden = playableEpisodes.length > 0;
  elements.detailEpisodesEmpty.textContent = episodes.length
    ? "Os episódios cadastrados ainda não têm fontes completas autorizadas e validadas."
    : "Ainda não existem temporadas ou episódios cadastrados para reprodução na STREAMIX.";

  seasons.forEach((season) => {
    const seasonEpisodes = season.episodes.filter(isVODEpisodeMetadata);
    if (!seasonEpisodes.length) return;
    const section = document.createElement("section");
    section.className = "episode-season";
    const heading = document.createElement("h4");
    heading.textContent = `Temporada ${season.number}`;
    const list = document.createElement("div");
    list.className = "episode-list";

    seasonEpisodes.forEach((episode) => {
      const episodeItem = getEpisodeCatalogItem(episode.id);
      if (!episodeItem) return;
      const playable = isAuthorizedPlayable(episodeItem);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "episode-choice";
      button.disabled = !playable;
      button.textContent = `E${String(episode.number).padStart(2, "0")} · ${episode.title}${playable ? "" : " · indisponível"}`;
      if (playable) {
        button.addEventListener("click", () => {
          state.selectedItemId = episodeItem.id;
          state.selectedItem = episodeItem;
          state.selectedVODRecord = episode;
          openPlayer(false);
        });
      }
      list.appendChild(button);
    });

    section.append(heading, list);
    elements.detailSeasonList.appendChild(section);
  });
}

function isAuthorizedPlayable(item) {
  if (!item) return false;
  const record = item.type === "episode"
    ? getVODEpisodeRecord(item.id)
    : item.type === "series"
      ? null
      : getVODMovieRecord(item.id);
  return Boolean(
    record &&
    isValidVODRecord(record) &&
    record.validation?.status === "verified"
  );
}

function renderWatchHistory() {
  const list = document.querySelector("#watchHistoryList");
  const empty = document.querySelector("#watchHistoryEmpty");
  if (!list || !empty) return;

  const entries = state.watchHistory
    .map((record) => ({
      record,
      item: state.catalog.find((candidate) => candidate.id === record.id) || getEpisodeCatalogItem(record.id)
    }))
    .filter(({ item }) => Boolean(item))
    .sort((a, b) => b.record.updatedAt - a.record.updatedAt);
  list.replaceChildren();
  empty.hidden = entries.length > 0;

  entries.forEach(({ record, item }) => {
    const canContinue = isAuthorizedPlayable(item);
    const card = document.createElement("article");
    card.className = "watch-history-card";

    const poster = document.createElement("button");
    poster.type = "button";
    poster.className = "watch-history-poster";
    poster.setAttribute("aria-label", canContinue
      ? `${record.completed ? "Assistir novamente" : "Continuar"} ${item.title}`
      : `${item.title}; reprodução indisponível`);
    poster.disabled = !canContinue;
    if (item.poster) {
      const image = document.createElement("img");
      image.src = item.poster;
      image.alt = `Pôster de ${item.title}`;
      image.loading = "lazy";
      poster.appendChild(image);
    }
    const posterTitle = document.createElement("span");
    posterTitle.textContent = item.title;
    poster.appendChild(posterTitle);
    poster.addEventListener("click", () => continueWatching(item.id));

    const info = document.createElement("div");
    info.className = "watch-history-info";
    const title = document.createElement("strong");
    title.textContent = item.type === "episode"
      ? `${item.seriesTitle} · T${item.seasonNumber} E${item.episodeNumber} · ${item.title}`
      : item.title;
    const status = document.createElement("span");
    const percent = record.completed
      ? 100
      : record.duration > 0
        ? Math.min(99, Math.max(0, Math.floor((record.position / record.duration) * 100)))
        : 0;
    status.textContent = canContinue
      ? (record.completed ? "Concluído · assistir novamente" : `Assistido ${percent}%`)
      : `Reprodução indisponível · progresso ${record.completed ? "concluído" : `${percent}%`} preservado`;
    const progress = document.createElement("div");
    progress.className = "watch-history-progress";
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", `Progresso de ${item.title}`);
    progress.setAttribute("aria-valuemin", "0");
    progress.setAttribute("aria-valuemax", "100");
    progress.setAttribute("aria-valuenow", String(percent));
    const progressFill = document.createElement("span");
    progressFill.style.width = `${percent}%`;
    progress.appendChild(progressFill);
    info.append(title, status, progress);

    const actions = document.createElement("div");
    actions.className = "watch-history-actions";
    const resume = document.createElement("button");
    resume.type = "button";
    resume.className = "button button-primary";
    resume.textContent = canContinue
      ? (record.completed ? "Assistir novamente" : "Continuar")
      : "Indisponível";
    resume.disabled = !canContinue;
    resume.addEventListener("click", () => continueWatching(item.id));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "watch-history-remove";
    remove.textContent = "Remover";
    remove.setAttribute("aria-label", `Remover ${item.title} do histórico`);
    remove.addEventListener("click", () => removeFromWatchHistory(item.id));
    actions.append(resume, remove);

    card.append(poster, info, actions);
    list.appendChild(card);
  });
}

function continueWatching(itemId) {
  const item = state.catalog.find((entry) => entry.id === itemId) || getEpisodeCatalogItem(itemId);
  if (!item) {
    showToast("Este conteúdo não está disponível para reprodução autorizada.");
    return;
  }
  if (!isAuthorizedPlayable(item)) {
    showToast("Este conteúdo não está disponível para reprodução autorizada.");
    return;
  }
  state.selectedItemId = item.id;
  state.selectedItem = item;
  openPlayer(true);
}

function removeFromWatchHistory(itemId) {
  state.watchHistory = state.watchHistory.filter((entry) => entry.id !== itemId);
  saveWatchHistory();
  renderWatchHistory();
  showToast("Conteúdo removido do histórico.");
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
  const trailerKey = getOfficialYouTubeTrailerKey(item.trailer);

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
  posterHint.textContent = isAuthorizedPlayable(item) ? "FILME COMPLETO ↗" : "VER DETALHES ↗";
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
  typeFact.textContent = isAuthorizedPlayable(item)
    ? "Obra completa disponível"
    : (item.type === "movie" ? "Longa-metragem" : "Série");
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
  if (trailerKey) {
    const actions = document.createElement("div");
    actions.className = "media-card-actions";
    const trailerButton = document.createElement("button");
    trailerButton.type = "button";
    trailerButton.className = "button button-ghost media-trailer-button";
    trailerButton.textContent = "▷ Assistir trailer";
    trailerButton.setAttribute("aria-label", `Assistir trailer de ${item.title}`);
    trailerButton.addEventListener("click", () => {
      state.selectedItemId = item.id;
      state.selectedItem = item;
      state.selectedTrailerKey = trailerKey;
      state.selectedVODRecord = null;
      openYouTubeTrailer();
    });
    actions.appendChild(trailerButton);
    article.appendChild(actions);
  }
  return article;
}

function renderCatalog() {
  const items = getFilteredCatalog();
  elements.grid.innerHTML = "";
  items.forEach((item) => elements.grid.appendChild(createMediaCard(item)));
  elements.grid.setAttribute("aria-busy", "false");
  updateCatalogEmptyState(items);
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

function getOfficialYouTubeTrailerKey(video) {
  const key = video?.key;
  return video?.site === "YouTube" &&
    video?.type === "Trailer" &&
    video?.official === true &&
    typeof key === "string" &&
    /^[A-Za-z0-9_-]{11}$/.test(key)
    ? key
    : null;
}

async function openDetails(itemId) {
  const source = getActiveCatalog();
  const item = source.find((entry) => entry.id === itemId) || [...state.catalog, ...state.tmdbResults].find((entry) => entry.id === itemId);
  if (!item) return;
  state.selectedItemId = item.id;
  state.selectedItem = item;
  state.selectedVODRecord = item.type === "movie" ? getVODMovieRecord(item.id) : null;
  state.selectedTrailerKey = getOfficialYouTubeTrailerKey(item.trailer);
  elements.detailTrailer.hidden = !state.selectedTrailerKey;
  elements.detailTrailer.textContent = "▷ Assistir trailer";
  elements.detailTitle.textContent = item.title;
  elements.detailArt.className = `details-art ${item.art || ""}`;
  elements.detailArt.style.backgroundImage = item.backdrop
    ? `linear-gradient(0deg, rgba(8,8,16,.88), rgba(8,8,16,.12)), url("${item.backdrop}")`
    : (item.poster ? `linear-gradient(0deg, rgba(8,8,16,.88), rgba(8,8,16,.12)), url("${item.poster}")` : "");
  elements.detailArtTitle.textContent = item.title;
  const isPlayable = isAuthorizedPlayable(item);
  elements.detailType.textContent = isPlayable
    ? "FILME COMPLETO · FONTE AUTORIZADA"
    : (item.type === "movie" ? "FILME · CATÁLOGO" : "SÉRIE · CATÁLOGO");
  elements.detailMeta.textContent = [item.year, item.genre, item.rating, item.duration].filter(Boolean).join("  •  ");
  elements.detailSynopsis.textContent = item.synopsis || "Sinopse ainda não disponível.";
  elements.detailWatch.hidden = !isPlayable;
  elements.detailWatch.textContent = "▶ Assistir filme completo";
  elements.detailAvailability.hidden = isPlayable || item.type === "series";
  elements.detailAvailability.textContent = state.vodCatalogError
    ? "Não foi possível verificar a disponibilidade de reprodução deste título. Tente novamente mais tarde."
    : state.selectedVODRecord
      ? state.selectedVODRecord.validation?.note ||
        "A fonte licenciada está cadastrada, mas a reprodução ainda não foi validada. O botão Assistir permanece indisponível."
      : "Este título ainda não está disponível para reprodução completa na STREAMIX.";
  elements.detailSeriesSection.hidden = item.type !== "series";
  elements.detailSeasonList.replaceChildren();
  elements.detailEpisodesEmpty.hidden = false;
  if (item.type === "series") renderSeriesEpisodes(item);
  const rights = state.selectedVODRecord?.rights;
  elements.detailDisclaimer.textContent = rights
    ? `${rights.attribution}. Licença: ${rights.license} (${rights.licenseUrl}). Fonte: ${rights.sourceUrl}.`
    : (item.isTMDB
      ? "Informações, imagens e trailers fornecidos pelo TMDB são metadados; não representam autorização para reproduzir o conteúdo completo."
      : "A reprodução integral depende de uma fonte completa e autorização verificadas para este título.");
  updateDetailFavoriteButton();
  if (typeof elements.dialog.showModal === "function" && !elements.dialog.open) elements.dialog.showModal();

  if (item.isTMDB && HAS_TMDB_PROXY) {
    try {
      const append = item.tmdbType === "movie" ? "videos,release_dates" : "videos,content_ratings";
      const details = await tmdbRequest(`${item.tmdbType}/${item.tmdbId}`, { append_to_response: append });
      if (state.selectedItemId !== itemId) return;
      const videos = details.videos?.results || [];
      const trailers = videos.filter((video) => getOfficialYouTubeTrailerKey(video));
      const selected = trailers.find((video) => video.iso_639_1 === "pt") || trailers[0];
      state.selectedTrailerKey = getOfficialYouTubeTrailerKey(selected) || state.selectedTrailerKey;
      const certification = getBrazilianCertification({ ...details, tmdbType: item.tmdbType });
      const duration = item.tmdbType === "movie" && details.runtime ? `${details.runtime} min` : (item.tmdbType === "tv" && details.number_of_seasons ? `${details.number_of_seasons} temporada(s)` : "");
      const rating = details.vote_average ? `TMDB ★ ${details.vote_average.toFixed(1)}/10` : item.rating;
      elements.detailMeta.textContent = [item.year, item.genre, certification, duration, rating].filter(Boolean).join("  •  ");
      elements.detailTrailer.hidden = !state.selectedTrailerKey;
    } catch (error) {
      console.warn("Não foi possível carregar os detalhes TMDB:", error);
    }
  }
}

// Player HTML5 para obras completas com autorização e reprodução validadas.
function formatPlayerTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

function savePlaybackProgress(force = false, completed = false) {
  const item = state.selectedItem;
  const video = elements.playerVideo;
  if (!activeHistoryItemId || !playbackProfileId || !isAuthorizedPlayable(item) || item.id !== activeHistoryItemId) return;

  const duration = Number.isFinite(video.duration) ? video.duration : 0;
  const position = Number.isFinite(video.currentTime) ? video.currentTime : 0;
  if (duration <= 0 || (!completed && position < 1)) return;

  const now = Date.now();
  if (!force && now - lastHistorySaveAt < WATCH_HISTORY_SAVE_INTERVAL) return;
  const isComplete = completed || position / duration >= 0.95;
  const record = {
    id: item.id,
    position: isComplete ? duration : Math.min(position, duration),
    duration,
    completed: isComplete,
    updatedAt: now
  };
  const profile = getProfile(playbackProfileId);
  if (!profile) {
    console.warn("O perfil que iniciou a reprodução não existe mais; o progresso desta sessão foi descartado.");
    return;
  }
  const history = [record, ...profile.watchHistory.filter((entry) => entry.id !== item.id)]
    .slice(0, WATCH_HISTORY_LIMIT);
  lastHistorySaveAt = now;
  saveWatchHistory(playbackProfileId, history);
  if (playbackProfileId === state.activeProfileId) renderWatchHistory();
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
  const muted = video.muted || video.volume === 0;
  elements.playerPlay.textContent = playing ? "Ⅱ" : "▶";
  elements.playerPlay.setAttribute("aria-label", playing ? "Pausar" : "Reproduzir");
  elements.playerMute.textContent = muted ? "◖̸" : "◖";
  elements.playerMute.setAttribute("aria-label", muted ? "Ativar som" : "Silenciar");
  elements.playerMute.setAttribute("title", muted ? "Ativar som" : "Silenciar");
  elements.playerMute.setAttribute("aria-pressed", String(muted));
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
  elements.playerVideo.removeAttribute("src");
  elements.playerVideo.querySelectorAll("track[data-vod-track]").forEach((track) => track.remove());
  elements.playerVideo.load();
  elements.playerQuality.replaceChildren();
  elements.playerQuality.hidden = true;
  elements.playerAudioTrack.replaceChildren();
  elements.playerAudioTrack.hidden = true;
  elements.playerCaptions.disabled = true;
  elements.playerNextEpisode.hidden = true;
  state.selectedVODSource = null;
}

function getVODMediaSources(record) {
  return [record.source, ...(Array.isArray(record.sources) ? record.sources : [])]
    .filter(isValidVODSource);
}

function configurePlayerQuality(record) {
  const sources = getVODMediaSources(record);
  elements.playerQuality.replaceChildren();
  if (sources.length < 2) {
    elements.playerQuality.hidden = true;
    return;
  }
  sources.forEach((source, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = source.quality || source.label || `Opção ${index + 1}`;
    elements.playerQuality.appendChild(option);
  });
  elements.playerQuality.hidden = false;
  elements.playerQuality.value = "0";
}

function configurePlayerTextTracks(record) {
  const tracks = Array.isArray(record.tracks) ? record.tracks.filter(isValidVODTextTrack) : [];
  tracks.forEach((trackData) => {
    const track = document.createElement("track");
    track.dataset.vodTrack = "true";
    track.kind = trackData.kind;
    track.src = trackData.url;
    track.srclang = trackData.language;
    track.label = trackData.label;
    elements.playerVideo.appendChild(track);
  });
  elements.playerCaptions.disabled = tracks.length === 0;
  elements.playerCaptions.title = tracks.length
    ? "Ativar ou desativar legendas"
    : "Esta fonte não fornece legendas";
}

function configurePlayerAudioTracks() {
  const audioTracks = elements.playerVideo.audioTracks;
  elements.playerAudioTrack.replaceChildren();
  if (!audioTracks || audioTracks.length < 2) {
    elements.playerAudioTrack.hidden = true;
    return;
  }
  Array.from(audioTracks).forEach((track, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = track.label || track.language || `Faixa ${index + 1}`;
    elements.playerAudioTrack.appendChild(option);
  });
  elements.playerAudioTrack.hidden = false;
}

function openPlayer(resumeFromHistory = false, profileId = state.activeProfileId) {
  const item = state.selectedItem;
  if (!item) return;
  const record = item.type === "episode"
    ? getVODEpisodeRecord(item.id)
    : item.type === "movie"
      ? getVODMovieRecord(item.id)
      : null;
  const profile = getProfile(profileId);
  if (!isAuthorizedPlayable(item) || !record || !profile) {
    showToast("Este título ainda não está disponível para reprodução completa na STREAMIX.");
    return;
  }
  state.selectedVODRecord = record;
  resetPlayerToHTML5();
  state.selectedVODSource = record.source;
  const savedProgress = profile.watchHistory.find((entry) => entry.id === item.id);
  activeHistoryItemId = item.id;
  playbackProfileId = profile.id;
  pendingResumeTime = resumeFromHistory && savedProgress && !savedProgress.completed ? savedProgress.position : 0;
  pendingSourceSwitchTime = null;
  resumeAfterSourceSwitch = false;
  lastHistorySaveAt = Date.now();
  elements.playerTitle.textContent = item.type === "episode"
    ? `${item.seriesTitle} · T${item.seasonNumber} E${item.episodeNumber} · ${item.title}`
    : item.title;
  elements.playerKicker.textContent = item.type === "episode"
    ? "STREAMIX PLAYER · EPISÓDIO AUTORIZADO"
    : "STREAMIX PLAYER · OBRA COMPLETA AUTORIZADA";
  elements.playerFooterSource.textContent = `${record.rights.attribution} · ${record.rights.sourceUrl}`;
  elements.playerFooterNote.textContent = `${record.rights.license} · ${record.rights.licenseUrl}`;
  elements.playerVideo.pause();
  elements.playerVideo.crossOrigin = "anonymous";
  elements.playerVideo.src = record.source.url;
  if (item.poster) elements.playerVideo.poster = item.poster;
  else elements.playerVideo.removeAttribute("poster");
  configurePlayerTextTracks(record);
  configurePlayerQuality(record);
  elements.playerVideo.load();
  applyPlayerAudioPreferences();
  state.captionsEnabled = false;
  updatePlayerButtons();
  updatePlayerProgress();
  setPlayerStatus("Conectando à fonte autorizada...", true);
  if (elements.dialog.open) elements.dialog.close();
  if (!elements.playerDialog.open) elements.playerDialog.showModal();
  const playAttempt = elements.playerVideo.play();
  if (playAttempt?.catch) playAttempt.catch((error) => {
    if (error.name === "NotAllowedError") {
      setPlayerStatus("A reprodução automática foi bloqueada. Pressione Reproduzir para começar.", true);
    } else {
      console.error("Falha ao iniciar a fonte VOD autorizada:", error);
      setPlayerStatus("Não foi possível iniciar a reprodução desta fonte autorizada.", true);
    }
  });
}

function openYouTubeTrailer() {
  if (!/^[A-Za-z0-9_-]{11}$/.test(state.selectedTrailerKey || "")) return;
  const item = state.selectedItem;
  resetPlayerToHTML5();
  activeHistoryItemId = null;
  playbackProfileId = null;
  pendingResumeTime = 0;
  elements.playerTitle.textContent = `Trailer · ${item?.title || "STREAMIX"}`;
  elements.playerKicker.textContent = "TRAILER DO YOUTUBE";
  elements.playerFooterSource.textContent = "Vídeo incorporado do YouTube";
  elements.playerFooterNote.textContent = "Se o YouTube bloquear a incorporação, o trailer ficará indisponível aqui; a STREAMIX não redireciona.";
  elements.playerVideo.pause();
  elements.playerVideo.hidden = true;
  elements.playerStage.querySelector(".player-controls").hidden = true;
  elements.playerStage.classList.add("youtube-mode");
  elements.youtubeTrailer.hidden = false;
  elements.youtubeTrailer.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(state.selectedTrailerKey)}?autoplay=0&playsinline=1&rel=0&controls=1`;
  if (elements.dialog.open) elements.dialog.close();
  if (!elements.playerDialog.open) elements.playerDialog.showModal();
}

function openNextEpisode() {
  const currentItem = state.selectedItem;
  if (currentItem?.type !== "episode") return;
  const nextItem = getNextPlayableEpisode(currentItem.id);
  if (!nextItem) return;
  const sessionProfileId = playbackProfileId || state.activeProfileId;
  state.selectedItemId = nextItem.id;
  state.selectedItem = nextItem;
  openPlayer(false, sessionProfileId);
}

function closePlayer() {
  if (elements.playerDialog.open) elements.playerDialog.close();
}

elements.detailWatch.addEventListener("click", () => openPlayer(false));
elements.detailTrailer.addEventListener("click", openYouTubeTrailer);
elements.heroTrailerButton.addEventListener("click", () => {
  const item = heroSlides[activeHeroIndex];
  const trailerKey = getOfficialYouTubeTrailerKey(item?.trailer);
  if (!item || !trailerKey) return;
  state.selectedItemId = item.id;
  state.selectedItem = item;
  state.selectedTrailerKey = trailerKey;
  state.selectedVODRecord = null;
  openYouTubeTrailer();
});
elements.playerNextEpisode.addEventListener("click", openNextEpisode);
document.querySelector("#closePlayer").addEventListener("click", closePlayer);
elements.playerDialog.addEventListener("click", (event) => {
  if (event.target === elements.playerDialog) closePlayer();
});
elements.playerDialog.addEventListener("close", () => {
  elements.playerVideo.pause();
  activeHistoryItemId = null;
  playbackProfileId = null;
  pendingResumeTime = 0;
  pendingSourceSwitchTime = null;
  resumeAfterSourceSwitch = false;
  elements.youtubeTrailer.src = "about:blank";
  elements.youtubeTrailer.hidden = true;
  elements.playerVideo.hidden = false;
  elements.playerStage.classList.remove("youtube-mode");
  elements.playerStage.querySelector(".player-controls").hidden = false;
  elements.playerVideo.removeAttribute("src");
  elements.playerVideo.querySelectorAll("track[data-vod-track]").forEach((track) => track.remove());
  elements.playerVideo.load();
  elements.playerCaptions.disabled = true;
  elements.playerNextEpisode.hidden = true;
  elements.playerQuality.replaceChildren();
  elements.playerQuality.hidden = true;
  elements.playerAudioTrack.replaceChildren();
  elements.playerAudioTrack.hidden = true;
  state.selectedVODRecord = null;
  state.selectedVODSource = null;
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
  const video = elements.playerVideo;
  if (video.muted || video.volume === 0) {
    const restoreVolume = playerAudioPreferences.lastNonZeroVolume > 0
      ? playerAudioPreferences.lastNonZeroVolume
      : DEFAULT_PLAYER_AUDIO_PREFERENCES.lastNonZeroVolume;
    video.volume = restoreVolume;
    video.muted = false;
  } else {
    if (video.volume > 0) playerAudioPreferences.lastNonZeroVolume = video.volume;
    video.muted = true;
  }
  syncPlayerAudioPreferencesFromVideo();
  savePlayerAudioPreferences();
});
elements.playerVolume.addEventListener("input", () => {
  const video = elements.playerVideo;
  video.volume = clampPlayerVolume(elements.playerVolume.value);
  video.muted = video.volume === 0;
  syncPlayerAudioPreferencesFromVideo();
  savePlayerAudioPreferences();
});
elements.playerVideo.addEventListener("volumechange", () => {
  syncPlayerAudioPreferencesFromVideo();
  savePlayerAudioPreferences();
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
  if (!track) { showToast("As legendas desta fonte não estão disponíveis."); return; }
  state.captionsEnabled = !state.captionsEnabled;
  track.mode = state.captionsEnabled ? "showing" : "hidden";
  updatePlayerButtons();
});
elements.playerQuality.addEventListener("change", () => {
  const record = state.selectedVODRecord;
  const sourceIndex = Number(elements.playerQuality.value);
  const source = record && getVODMediaSources(record)[sourceIndex];
  if (!source || !isValidVODSource(source)) return;
  pendingSourceSwitchTime = Number.isFinite(elements.playerVideo.currentTime)
    ? elements.playerVideo.currentTime
    : 0;
  resumeAfterSourceSwitch = !elements.playerVideo.paused;
  elements.playerVideo.pause();
  state.selectedVODSource = source;
  elements.playerVideo.src = source.url;
  elements.playerVideo.load();
  setPlayerStatus(`Carregando ${source.quality || source.label || "a fonte selecionada"}...`, true);
});
elements.playerAudioTrack.addEventListener("change", () => {
  const audioTracks = elements.playerVideo.audioTracks;
  if (!audioTracks) return;
  const selectedIndex = Number(elements.playerAudioTrack.value);
  Array.from(audioTracks).forEach((track, index) => {
    track.enabled = index === selectedIndex;
  });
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
elements.playerVideo.addEventListener("pause", () => {
  updatePlayerButtons();
  savePlaybackProgress(true);
});
elements.playerVideo.addEventListener("play", updatePlayerButtons);
elements.playerVideo.addEventListener("timeupdate", () => {
  updatePlayerProgress();
  savePlaybackProgress();
});
elements.playerVideo.addEventListener("loadedmetadata", () => {
  if (pendingSourceSwitchTime !== null && Number.isFinite(elements.playerVideo.duration)) {
    elements.playerVideo.currentTime = Math.min(
      pendingSourceSwitchTime,
      Math.max(0, elements.playerVideo.duration - 1)
    );
    pendingSourceSwitchTime = null;
    if (resumeAfterSourceSwitch) {
      elements.playerVideo.play().catch(() => setPlayerStatus("A fonte foi alterada. Pressione Reproduzir para continuar.", true));
    }
    resumeAfterSourceSwitch = false;
  } else if (activeHistoryItemId && pendingResumeTime > 0 && Number.isFinite(elements.playerVideo.duration)) {
    elements.playerVideo.currentTime = Math.min(pendingResumeTime, Math.max(0, elements.playerVideo.duration - 1));
  }
  pendingResumeTime = 0;
  configurePlayerAudioTracks();
  updatePlayerProgress();
  const track = elements.playerVideo.textTracks[0];
  if (track) track.mode = state.captionsEnabled ? "showing" : "hidden";
});
elements.playerVideo.addEventListener("ended", () => {
  updatePlayerButtons();
  savePlaybackProgress(true, true);
  const nextEpisode = state.selectedItem?.type === "episode"
    ? getNextPlayableEpisode(state.selectedItem.id)
    : null;
  elements.playerNextEpisode.hidden = !nextEpisode;
  if (nextEpisode) elements.playerNextEpisode.textContent = `Próximo episódio: ${nextEpisode.title} →`;
  setPlayerStatus("Reprodução concluída.", true);
});
elements.playerVideo.addEventListener("error", () => {
  updatePlayerButtons();
  const title = state.selectedItem?.title || "este título";
  setPlayerStatus(`Não foi possível reproduzir ${title} a partir da fonte autorizada. Verifique a conexão ou tente novamente mais tarde.`, true);
});
document.addEventListener("fullscreenchange", () => {
  const isFullscreen = document.fullscreenElement === elements.playerStage;
  elements.playerFullscreen.setAttribute("aria-label", isFullscreen ? "Sair da tela cheia" : "Tela cheia");
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") savePlaybackProgress();
});
window.addEventListener("pagehide", () => savePlaybackProgress(true));

applyPlayerAudioPreferences();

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
  const modeLabel = state.onlineMode ? "Voltar ao catálogo local" : "Trailers TMDB";
  elements.tmdbModeLabel.textContent = modeLabel;
  elements.tmdbMode.setAttribute("aria-label", modeLabel);
  elements.tmdbMode.setAttribute("title", modeLabel);
  elements.tmdbMode.setAttribute("aria-pressed", String(state.onlineMode));
  elements.gridTitle.textContent = state.onlineMode ? "Em alta no TMDB" : "Em destaque";
  updateFilterButtons();
  if (state.onlineMode) showTrendingTMDB();
  else {
    if (state.requestController) state.requestController.abort();
    setTMDBStatus("Catálogo local disponível. Use “Trailers TMDB” para buscar mais obras online.");
    renderCatalog();
  }
}

elements.tmdbMode.addEventListener("click", () => {
  switchTMDBMode();
  elements.sidebar.classList.remove("open");
  elements.menuToggle.setAttribute("aria-expanded", "false");
});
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
document.querySelectorAll(".nav-link[data-page]").forEach((link) => {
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
    if (page === "tv") {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      elements.liveSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      elements.liveSection.focus({ preventScroll: true });
      return;
    }
    if (state.onlineMode) switchTMDBMode();
    const [filter, title] = navigation[page] || navigation.inicio;
    setFilter(filter, title);
    document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
document.querySelector("#exploreButton").addEventListener("click", () => document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth" }));
document.querySelector("#aboutButton").addEventListener("click", () => document.querySelector("#creditos").scrollIntoView({ behavior: "smooth", block: "center" }));
elements.historyExploreButton.addEventListener("click", () => {
  document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
});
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

elements.liveCategoryFilters.addEventListener("keydown", (event) => {
  if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)) return;
  const buttons = [...elements.liveCategoryFilters.querySelectorAll("button")];
  const index = buttons.indexOf(document.activeElement);
  if (index < 0) return;
  const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
  const next = buttons[index + direction];
  if (next) {
    event.preventDefault();
    next.focus();
  }
});

elements.liveChannelGrid.addEventListener("keydown", (event) => {
  const keys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"];
  if (!keys.includes(event.key)) return;
  const buttons = [...elements.liveChannelGrid.querySelectorAll(".live-channel-card button")];
  const currentIndex = buttons.indexOf(document.activeElement);
  if (currentIndex < 0) return;
  const cards = [...elements.liveChannelGrid.querySelectorAll(".live-channel-card")];
  const columns = Math.max(1, getComputedStyle(elements.liveChannelGrid).gridTemplateColumns.split(" ").length);
  const currentCardIndex = cards.indexOf(document.activeElement.closest(".live-channel-card"));
  const targetCardIndex = currentCardIndex + (
    event.key === "ArrowRight" ? 1 :
      event.key === "ArrowLeft" ? -1 :
        event.key === "ArrowDown" ? columns : -columns
  );
  const targetCard = cards[targetCardIndex];
  if (!targetCard) return;
  const targetButtons = [...targetCard.querySelectorAll("button")];
  const buttonIndex = [...document.activeElement.closest(".live-channel-card").querySelectorAll("button")]
    .indexOf(document.activeElement);
  const next = targetButtons[Math.min(buttonIndex, targetButtons.length - 1)];
  if (next) {
    event.preventDefault();
    next.focus();
  }
});

async function bootSTREAMIX() {
  // Failsafe: se uma rede externa demorar, a interface não fica presa no loading.
  const failsafe = window.setTimeout(hideAppLoader, 10000);
  try {
    updateAppLoader("Preparando sua biblioteca...", 22);
    await loadVODCatalog();
    await loadCatalog();
    await loadLiveChannels();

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

updateActiveProfileUI();
if (state.profileStorageWarning) {
  window.setTimeout(() => showToast(state.profileStorageWarning), 0);
}
bootSTREAMIX();
console.info("STREAMIX inicializada. Fase 8 — perfis locais, histórico, player e integração TMDB.");
