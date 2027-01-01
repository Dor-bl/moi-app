// Application Core - Main UI Orchestration & Event Dispatching

// State
// Through readStoredState (js/utils.js, loaded first) rather than a bare
// JSON.parse: a value that is not valid JSON (a write cut short, a hand edit)
// would otherwise throw here at the top level, and nothing below would run —
// an empty page instead of an empty list.
let completedItems = readStoredState() || {};
// Validated on read, not just on write: a stored value that is not a language we
// ship ('undefined' from an older build, a hand-edited key, 'constructor' and
// friends off the prototype) otherwise reaches UI_TRANSLATIONS[currentLang] and
// throws during init, which renders an empty page rather than a wrong language.
// Blocked site data makes any touch of localStorage throw (SecurityError); at
// the top level that would stop this whole script, so fall back to defaults.
let storedLang = null;
try {
    storedLang = localStorage.getItem('moiCheckLang');
} catch { /* storage blocked: default language */ }
let currentLang = ALLOWED_LANGS.includes(storedLang) ? storedLang : 'en';
let currentFilter = 'All';
// Independent toggles, ANDed together: an event must match every active key to
// show. Keys are EVENTS field names directly, so adding a filter is adding one
// entry here plus a pill in index.html rather than a parallel vocabulary.
const activeEventFilters = new Set();
let currentView = 'list';
let selectedItemId = null;
let lastSurpriseId = null;
let detailModalFromSurprise = false;
// Element that had focus when the detail modal opened, so closing can hand it back.
let detailModalReturnFocus = null;
// null = no explicit choice yet, so the section auto-collapses once it grows.
let completedCollapsedPref = null;
try {
    completedCollapsedPref = localStorage.getItem('moiCheckCompletedCollapsed');
} catch { /* storage blocked, as for storedLang above */ }
let resortTimer = null;
let listNeedsResort = false;
// The occurrence key of a check-in waiting on a GPS fix, or null. It does two
// jobs, and a cold fix is allowed 15 seconds, so neither window is narrow.
//
// It suppresses the staleness re-renders in setupEventListeners: the minute tick
// would otherwise rebuild the card mid-request and drop the verdict into a
// detached node — a silently swallowed error message. A card at most a minute
// stale is the trade, and a successful check-in re-renders on its own.
//
// And it survives the re-renders it cannot suppress, because they are the user's
// own doing: switching language or toggling a filter calls renderEvents directly.
// Holding the key rather than a boolean lets buildCheckInBlock rebuild that card
// still busy, instead of handing back a fresh enabled button that a second tap
// turns into a second location read for one intent.
let pendingCheckInKey = null;
let leafletMap = null;
let markersGroup = null;

// BUCKET_LIST is static, so it is indexed once at load and the lookups below read
// from these maps. Each category's array keeps BUCKET_LIST order, which renderList's
// todo/done partition relies on.
const itemsByCategory = BUCKET_LIST.reduce((acc, item) => {
    const cat = item.category.en;
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
}, {});

// Lookup by id. Null-prototype: ids reaching this map come from persisted state
// (localStorage and the cloud sync), so a stale key like "constructor" must miss
// rather than inherit.
const itemsById = BUCKET_LIST.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
}, Object.create(null));

// The list, the map pins and the filter pills all narrow to the same set.
function getFilteredItems(filter) {
    return filter === 'All' ? BUCKET_LIST : (itemsByCategory[filter] || []);
}

// An event must be truthy on every active key, so turning on both "Kids" and
// "Free" narrows to events that are both, not either.
function getFilteredEvents(events, filters) {
    if (filters.size === 0) return events;
    return events.filter(event => [...filters].every(key => event[key]));
}

// DOM Elements
const listContainer = document.getElementById('listContainer');
const wordOfDaySection = document.getElementById('wordOfDay');
const filterPills = document.querySelectorAll('.filter-pill');
const surpriseBtn = document.getElementById('surpriseBtn');
const txtSurpriseMe = document.getElementById('txtSurpriseMe');
const progressCount = document.getElementById('progressCount');
const progressFill = document.getElementById('progressFill');
const currentMilestone = document.getElementById('currentMilestone');
const langBtns = document.querySelectorAll('.lang-option-btn');
const listViewBtn = document.getElementById('listViewBtn');
const mapViewBtn = document.getElementById('mapViewBtn');
const eventsViewBtn = document.getElementById('eventsViewBtn');
const eventsContainer = document.getElementById('eventsContainer');
const memoriesViewBtn = document.getElementById('memoriesViewBtn');
const memoriesList = document.getElementById('memoriesList');
const eventFilterPills = document.querySelectorAll('.event-filter-pill');
const eventFilterKidsBtn = document.getElementById('eventFilterKidsBtn');
const eventFilterFreeBtn = document.getElementById('eventFilterFreeBtn');
const eventFilterHolidayBtn = document.getElementById('eventFilterHolidayBtn');

// Detail Modal Elements
const detailModal = document.getElementById('detailModal');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalTip = document.getElementById('modalTip');
const memoryNote = document.getElementById('memoryNote');
const modalCheckBtn = document.getElementById('modalCheckBtn');
const modalSurpriseBtn = document.getElementById('modalSurpriseBtn');
const modalUncheckBtn = document.getElementById('modalUncheckBtn');
const closeDetailModalBtn = document.getElementById('closeDetailModal');

// Profile Modal Elements
const profileModal = document.getElementById('profileModal');
const profileBtn = document.getElementById('profileBtn');
const closeProfileModalBtn = document.getElementById('closeProfileModal');
const shareBtn = document.getElementById('shareBtn');
const profileMilestone = document.getElementById('profileMilestone');
const profileProgressText = document.getElementById('profileProgressText');
const completedList = document.getElementById('completedList');
const seeAllMemoriesBtn = document.getElementById('seeAllMemoriesBtn');
const accountDangerZone = document.getElementById('accountDangerZone');
const deleteAccountBtn = document.getElementById('deleteAccountBtn');
const exportDataBtn = document.getElementById('exportDataBtn');
const exportDataError = document.getElementById('exportDataError');
const exportDataNotice = document.getElementById('exportDataNotice');
const signOutBtn = document.getElementById('signOutBtn');

// Delete Account Modal Elements
const deleteAccountModal = document.getElementById('deleteAccountModal');
const closeDeleteAccountModalBtn = document.getElementById('closeDeleteAccountModal');
const confirmDeleteAccountBtn = document.getElementById('confirmDeleteAccountBtn');
const cancelDeleteAccountBtn = document.getElementById('cancelDeleteAccountBtn');
const deleteAccountError = document.getElementById('deleteAccountError');

// Sign-out Modal Elements
const signOutModal = document.getElementById('signOutModal');
const closeSignOutModalBtn = document.getElementById('closeSignOutModal');
const confirmSignOutBtn = document.getElementById('confirmSignOutBtn');
const cancelSignOutBtn = document.getElementById('cancelSignOutBtn');

// Contact Modal Elements
const contactModal = document.getElementById('contactModal');
const contactBtn = document.getElementById('contactBtn');
const closeContactModalBtn = document.getElementById('closeContactModal');
const contactForm = document.getElementById('contactForm');
const contactFormView = document.getElementById('contactFormView');
const contactSuccess = document.getElementById('contactSuccess');
const contactSuccessClose = document.getElementById('contactSuccessClose');

// Auth Modal Elements
const authModal = document.getElementById('authModal');
const authBtn = document.getElementById('authBtn');
const closeAuthModalBtn = document.getElementById('closeAuthModal');
const googleAuthBtn = document.getElementById('googleAuthBtn');
const magicLinkForm = document.getElementById('magicLinkForm');
const magicLinkSuccess = document.getElementById('magicLinkSuccess');
const magicSuccessClose = document.getElementById('magicSuccessClose');
const authActions = document.getElementById('authActions');

// Settings Modal Elements
const settingsModal = document.getElementById('settingsModal');
const settingsBtn = document.getElementById('settingsBtn');
const closeSettingsModalBtn = document.getElementById('closeSettingsModal');
const themeOptionBtns = document.querySelectorAll('.theme-option-btn');
const wordSettingBtns = document.querySelectorAll('.word-setting-btn');

function init() {
    initTheme();
    updateLanguageUI();
    renderWordOfDay();
    renderList();
    updateProgress();
    setupEventListeners();
    initAuth();
}

/**
 * Updates category filter pill labels, remaining counts, and accessible status text,
 * and refreshes the Surprise Me button enabled state.
 */
function renderFilterPills() {
    const t = UI_TRANSLATIONS[currentLang];

    const categoryKeys = {
        'All': t.filterAll,
        'Food & Drink': t.filterFood,
        'Culture & Sights': t.filterCulture,
        'Daily Life': t.filterDaily,
        'Groningen Classics': t.filterClassics,
        'Nature & Wildlife': t.filterNature
    };

    filterPills.forEach(pill => {
        const cat = pill.dataset.filter;
        const label = categoryKeys[cat];
        if (!label) return;

        const items = getFilteredItems(cat);
        const remaining = items.filter(i => !completedItems[i.id]).length;

        let labelEl = pill.querySelector('.filter-pill-label');
        let countEl = pill.querySelector('.filter-pill-count');

        if (!labelEl || !countEl) {
            labelEl = document.createElement('span');
            labelEl.className = 'filter-pill-label';

            countEl = document.createElement('span');
            countEl.className = 'filter-pill-count';
            // The badge on its own reads as a bare number; the pill's aria-label below
            // says what it counts, so hide this from the accessibility tree.
            countEl.setAttribute('aria-hidden', 'true');
            pill.replaceChildren(labelEl, countEl);
        }

        if (labelEl.textContent !== label) {
            labelEl.textContent = label;
        }

        const countText = remaining > 0 ? remaining : '✓';
        if (countEl.textContent !== String(countText)) {
            countEl.textContent = countText;
        }

        const status = remaining > 0
            ? t.remainingCount.replace('{count}', remaining)
            : t.allDone;
        pill.setAttribute('aria-label', `${label}, ${status}`);
    });
    updateSurpriseButton();
}

/**
 * Disables the Surprise Me button when every item in the active category filter is completed.
 */
function updateSurpriseButton() {
    if (!surpriseBtn) return;
    const hasRemaining = getFilteredItems(currentFilter).some(i => !completedItems[i.id]);
    surpriseBtn.disabled = !hasRemaining;
}

/**
 * Applies the active language translations (EN/NL) to all static UI labels and controls.
 */
function updateLanguageUI() {
    const t = UI_TRANSLATIONS[currentLang];
    // Screen readers pick their voice from the document language (WCAG 3.1.1).
    document.documentElement.lang = currentLang;

    langBtns.forEach(btn => {
        const isCurrent = btn.dataset.lang === currentLang;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });

    document.getElementById('txtListView').textContent = t.viewList;
    document.getElementById('txtMapView').textContent = t.viewMap;
    document.getElementById('txtEventsView').textContent = t.viewEvents;
    document.getElementById('txtMemoriesView').textContent = t.viewMemories;
    document.getElementById('txtMemoriesHeading').textContent = t.completedMemories;
    eventFilterKidsBtn.textContent = t.eventsFilterKids;
    eventFilterFreeBtn.textContent = t.eventsFilterFree;
    eventFilterHolidayBtn.textContent = t.eventsFilterHoliday;

    document.querySelector('.memory-section h3').textContent = t.addMemory;
    memoryNote.placeholder = t.memoryPlaceholder;
    updateMemoryHint();
    modalUncheckBtn.textContent = t.markNotDone;
    if (txtSurpriseMe) txtSurpriseMe.textContent = t.surpriseMe;
    if (modalSurpriseBtn) modalSurpriseBtn.textContent = t.surpriseAnother;
    document.querySelector('#profileModal h2').textContent = t.yourJourney;
    document.getElementById('txtCompletedMemories').textContent = t.recentMemories;
    const txtCatBadges = document.getElementById('txtCategoryBadges');
    if (txtCatBadges) txtCatBadges.textContent = t.achievementBadges;
    shareBtn.textContent = t.shareMilestone;

    const txtAccountHeader = document.getElementById('txtAccountHeader');
    if (txtAccountHeader) txtAccountHeader.textContent = t.accountHeader;
    const txtDeleteAccountNotice = document.getElementById('txtDeleteAccountNotice');
    if (txtDeleteAccountNotice) txtDeleteAccountNotice.textContent = t.deleteAccountNotice;
    if (deleteAccountBtn) deleteAccountBtn.textContent = t.deleteAccountBtn;
    if (exportDataBtn) exportDataBtn.textContent = t.exportDataBtn;
    // A failed export leaves its message on screen; keep it in step with the
    // language switch, as the magic-link error below does.
    if (exportDataError && exportDataError.textContent) exportDataError.textContent = t.exportDataError;
    if (exportDataNotice && exportDataNotice.textContent) exportDataNotice.textContent = t.exportDataUnsynced;

    const deleteModalTitle = document.getElementById('deleteModalTitle');
    if (deleteModalTitle) deleteModalTitle.textContent = t.deleteModalTitle;
    const deleteModalWarning = document.getElementById('deleteModalWarning');
    if (deleteModalWarning) deleteModalWarning.textContent = t.deleteModalWarning;
    const deleteModalLocalNote = document.getElementById('deleteModalLocalNote');
    if (deleteModalLocalNote) deleteModalLocalNote.textContent = t.deleteModalLocalNote;
    if (confirmDeleteAccountBtn) confirmDeleteAccountBtn.textContent = t.confirmDelete;
    if (cancelDeleteAccountBtn) cancelDeleteAccountBtn.textContent = t.cancel;
    if (closeDeleteAccountModalBtn) closeDeleteAccountModalBtn.setAttribute('aria-label', t.closeDialog);

    const signOutModalTitle = document.getElementById('signOutModalTitle');
    if (signOutModalTitle) signOutModalTitle.textContent = t.signOutModalTitle;
    const signOutModalWarning = document.getElementById('signOutModalWarning');
    if (signOutModalWarning) signOutModalWarning.textContent = t.signOutModalWarning;
    if (confirmSignOutBtn) confirmSignOutBtn.textContent = t.confirmSignOut;
    if (cancelSignOutBtn) cancelSignOutBtn.textContent = t.cancel;
    if (closeSignOutModalBtn) closeSignOutModalBtn.setAttribute('aria-label', t.closeDialog);

    // Contact modal translations
    document.getElementById('contactModalTitle').textContent = t.contactTitle;
    document.getElementById('contactModalSubtitle').textContent = t.contactSubtitle;
    document.getElementById('lblContactName').textContent = t.contactName;
    document.getElementById('lblContactEmail').textContent = t.contactEmail;
    document.getElementById('lblContactSubject').textContent = t.contactSubject;
    document.getElementById('lblContactMessage').textContent = t.contactMessage;
    document.getElementById('contactSubmitBtn').textContent = t.sendMessage;
    document.getElementById('contactBtn').textContent = t.contactBtnText;
    document.getElementById('contactPrivacyNote').innerHTML = t.contactPrivacyNote;
    document.getElementById('contactSuccessTitle').textContent = t.successTitle;
    document.getElementById('contactSuccessText').textContent = t.successText;
    contactSuccessClose.textContent = t.closeDialog;

    const select = document.getElementById('contactSubject');
    select.options[0].text = t.optSuggest;
    select.options[1].text = t.optFeedback;
    select.options[2].text = t.optBug;
    select.options[3].text = t.optMoi;

    // Settings modal translations
    if (settingsBtn) {
        settingsBtn.setAttribute('aria-label', t.settingsTitle);
    }
    document.getElementById('settingsModalTitle').textContent = t.settingsTitle;
    document.getElementById('settingsModalSubtitle').textContent = t.settingsSubtitle;
    document.getElementById('txtThemeHeader').textContent = t.themeAppearance;
    document.getElementById('txtThemeLight').textContent = t.themeLight;
    document.getElementById('txtThemeDark').textContent = t.themeDark;
    document.getElementById('txtThemeSystem').textContent = t.themeSystem;
    const txtLanguageHeader = document.getElementById('txtLanguageHeader');
    if (txtLanguageHeader) txtLanguageHeader.textContent = t.languageHeader;
    const txtWordHeader = document.getElementById('txtWordHeader');
    if (txtWordHeader) txtWordHeader.textContent = t.wordTag;
    const txtWordShow = document.getElementById('txtWordShow');
    if (txtWordShow) txtWordShow.textContent = t.wordSettingShow;
    const txtWordHide = document.getElementById('txtWordHide');
    if (txtWordHide) txtWordHide.textContent = t.wordSettingHide;

    const footerPrivacyLink = document.getElementById('footerPrivacyLink');
    if (footerPrivacyLink) footerPrivacyLink.textContent = t.footerPrivacy;

    // Auth modal & header translations
    document.getElementById('authModalTitle').textContent = t.authTitle;
    document.getElementById('authModalSubtitle').textContent = t.authSubtitle;
    document.getElementById('authPrivacyNote').innerHTML = t.authPrivacyNote;
    document.getElementById('txtGoogleBtn').textContent = t.continueGoogle;
    renderGoogleButton();
    document.getElementById('txtAuthOr').textContent = t.orText;
    document.getElementById('lblMagicEmail').textContent = t.contactEmail;
    document.getElementById('magicLinkSubmitBtn').textContent = t.sendMagicLink;
    document.getElementById('magicSuccessTitle').textContent = t.magicTitle;
    document.getElementById('magicSuccessText').textContent = t.magicText;
    document.getElementById('magicSuccessClose').textContent = t.gotIt;
    document.getElementById('magicFinishTitle').textContent = t.magicFinishTitle;
    document.getElementById('magicFinishText').textContent = t.magicFinishText;
    const magicFinishBtn = document.getElementById('magicFinishBtn');
    if (!magicFinishBtn.disabled) {
        magicFinishBtn.textContent = magicFinishBtn.dataset.retry ? t.magicFinishRetry : t.magicFinishBtn;
    }
    // The error line is only ever shown in the retry state; keep it in step
    // with the language switch too.
    if (magicFinishBtn.dataset.retry) {
        document.getElementById('magicFinishError').textContent = t.magicFinishExpired;
    }

    updateAuthBtnState(!!currentUser);
}

/**
 * Switches the active application language, persists the choice, and re-renders active views.
 *
 * @param {string} lang - Language code ('en' or 'nl').
 */
function setLanguage(lang) {
    if (!ALLOWED_LANGS.includes(lang) || lang === currentLang) return;
    currentLang = lang;
    // A refused write (storage full, site data blocked) only means the choice
    // lasts for this page view. Letting it throw would leave currentLang
    // switched with nothing re-rendered, and the early return above would then
    // swallow every retry until a reload.
    try {
        localStorage.setItem('moiCheckLang', currentLang);
    } catch { /* see above */ }
    updateLanguageUI();
    renderWordOfDay();
    renderList();
    updateProgress();
    if (currentView === 'events') renderEvents();
    // The pins carry no text, and popups are built on open, so the map needs
    // nothing here beyond closing a popup that is already showing the old
    // language. renderList re-syncs the markers themselves when the map is up.
    if (leafletMap) leafletMap.closePopup();
    
    if (detailModal.classList.contains('active') && selectedItemId) {
        persistOpenNote();
        const item = itemsById[selectedItemId];
        if (item) openDetailModal(item, { fromSurprise: detailModalFromSurprise });
    }
}

function switchView(view) {
    const previousView = currentView;
    currentView = view;

    // Which containers show is a CSS concern keyed off this one attribute, so
    // adding a view means adding a selector rather than another display toggle
    // in here. The buttons still carry .active themselves.
    document.body.dataset.activeView = view;
    [listViewBtn, mapViewBtn, eventsViewBtn, memoriesViewBtn].forEach(btn => {
        const isCurrent = btn.dataset.view === view;
        btn.classList.toggle('active', isCurrent);
        // .active is a colour change and nothing more, so which view is showing
        // has to be announced too — same aria-pressed treatment the language
        // buttons get. The initial state is in the markup, since switchView does
        // not run until someone picks a view.
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });

    // Which views people actually open is the missing input for deciding whether
    // the Events tab earns its place. Note this counts *switches*, not views: the
    // initial list view never reaches here, so view_list means "came back to the
    // list" rather than "saw the list". view_map and view_events are comparable
    // to each other, since both take a deliberate tap.
    //
    // Only on an actual change: the buttons stay clickable while active, so
    // tapping the current one re-enters this function, and counting that would
    // inflate whichever view people happen to tap twice. Everything above and
    // below still runs, so a same-view tap keeps refreshing the view as before.
    //
    // Optional call because an ad blocker can block js/analytics.js outright, and
    // losing analytics must not take view switching down with it.
    if (previousView !== view) {
        window.va?.('event', { name: `view_${view}` });
    }

    if (view === 'list') {
        refreshWordOfDayIfDayTurned();
        if (listNeedsResort) {
            listNeedsResort = false;
            renderList();
        }
    }

    if (view === 'map') {
        // initOrUpdateMap awaits the Leaflet load, so anything that throws past
        // it — Leaflet itself failing to build the map, say — would come back as
        // an unhandled rejection rather than the plain console error it was
        // while this ran synchronously.
        initOrUpdateMap().catch(err => console.error('Map view failed to open:', err));
    }

    if (view === 'events') {
        renderEvents();
    }

    if (view === 'memories') {
        renderMemories();
    }
}

// Leaflet is only needed once someone opens the map, so its stylesheet and
// script are fetched on first use rather than on every page load. A visitor who
// never leaves the list view makes no request to unpkg at all.
const LEAFLET_CSS_URL = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS_URL = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
const LEAFLET_CSS_SRI = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
const LEAFLET_JS_SRI = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';

let leafletLoad = null;

function loadLeaflet() {
    if (window.L) return Promise.resolve();
    if (leafletLoad) return leafletLoad;

    const styles = document.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = LEAFLET_CSS_URL;
    styles.integrity = LEAFLET_CSS_SRI;
    styles.crossOrigin = '';
    // Leaflet lays the map out from its stylesheet, so the map is built only
    // once that has settled — the head tags this replaced gave the same
    // ordering for free. A stylesheet that never arrives shouldn't cost the
    // visitor the map itself, though, so failure here settles rather than
    // throws and the map comes up unstyled instead of not at all.
    const stylesSettled = new Promise(settle => {
        styles.onload = settle;
        styles.onerror = settle;
    });
    document.head.appendChild(styles);

    const script = document.createElement('script');
    script.src = LEAFLET_JS_URL;
    script.integrity = LEAFLET_JS_SRI;
    script.crossOrigin = '';
    const scriptLoaded = new Promise((resolve, reject) => {
        script.onload = resolve;
        script.onerror = () => {
            // Take the dead tags back out. Re-opening the map appends a fresh
            // pair, and against a blocked CDN that would otherwise stack up a
            // link and a script in the head on every attempt.
            styles.remove();
            script.remove();
            reject(new Error('Leaflet failed to load'));
        };
    });
    document.head.appendChild(script);

    leafletLoad = Promise.all([stylesSettled, scriptLoaded]).then(() => undefined);
    leafletLoad.catch(() => {
        // Forget the failed attempt so re-opening the map tries again, the way
        // a reload used to after a blocked or dropped CDN request.
        leafletLoad = null;
    });

    return leafletLoad;
}

async function initOrUpdateMap() {
    try {
        await loadLeaflet();
    } catch {
        // Same outcome as the old `if (!window.L) return`: no map, but the rest
        // of the app carries on working.
        return;
    }

    // The script can land after the visitor has gone back to the list; building
    // the map into a hidden container measures nothing useful, so leave it for
    // the next time they open the map.
    if (currentView !== 'map') return;

    if (!leafletMap) {
        leafletMap = L.map('mapContainer').setView([53.2194, 6.5665], 13);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(leafletMap);

        markersGroup = L.layerGroup().addTo(leafletMap);
    }

    // The container is only sized once mapWrapper is visible, so re-measure
    // before any bounds maths runs off a stale (or zero) size.
    leafletMap.invalidateSize();

    // Opening the map always reframes it: the filter may well have changed while
    // the list was up, and the previous view could be pointing anywhere.
    renderMapMarkers({ refit: true });

    // Some browsers report the final container size only after layout settles,
    // which would leave that first fit framed off the old size.
    setTimeout(() => {
        if (!leafletMap) return;
        leafletMap.invalidateSize();
        fitMapToVisibleMarkers();
    }, 100);
}

// ⚡ Bolt Performance Optimization:
// Cache L.divIcon instances to prevent O(N) memory allocations per render cycle.
// Impact: Reduces garbage collection pressure and speeds up map rendering significantly
// when toggling completed status or switching filters.
const cachedMapIcons = {
    todo: null,
    done: null
};

function getMapIcon(isCompleted) {
    const cacheKey = isCompleted ? 'done' : 'todo';
    if (!cachedMapIcons[cacheKey]) {
        const pinColor = isCompleted ? '#047857' : '#B45309';
        cachedMapIcons[cacheKey] = L.divIcon({
            className: 'custom-map-pin',
            html: `<div style="background-color: ${pinColor}; width: 28px; height: 28px; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 2px 6px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-weight: bold;">
                    ${isCompleted ? '✓' : '•'}
                   </div>`,
            iconSize: [28, 28],
            iconAnchor: [14, 14]
        });
    }
    return cachedMapIcons[cacheKey];
}

// Markers are built once per item and kept for the life of the map. Leaflet
// destroys a marker's pin element whenever the marker leaves the map, so
// clearing the group on every render rebuilt all 33 pins just to recolour the
// single one that was toggled.
const mapMarkers = new Map();

// Popup content is built when the popup opens rather than up front, so the DOM
// is only paid for on the pins that are actually opened and a card cannot hold
// text in a language the user has since switched away from. Leaflet calls this
// each time it fills the popup.
function buildMapPopup(item) {
    const t = UI_TRANSLATIONS[currentLang];

    const popupContent = document.createElement('div');
    popupContent.className = 'map-popup-card';
    popupContent.innerHTML = `
        <span class="card-category">${item.category[currentLang]}</span>
        <h3>${item.title[currentLang]}</h3>
        <p>${item.tip[currentLang]}</p>
        <button class="map-popup-btn">${t.viewDetails}</button>
    `;

    popupContent.querySelector('.map-popup-btn').addEventListener('click', () => {
        openDetailModal(item);
    });

    return popupContent;
}

function getMapMarker(item) {
    let marker = mapMarkers.get(item.id);
    if (!marker) {
        marker = L.marker(item.coords, { icon: getMapIcon(!!completedItems[item.id]) });
        marker.bindPopup(() => buildMapPopup(item));
        mapMarkers.set(item.id, marker);
    }
    return marker;
}

// getMapIcon hands back one of two shared instances, so comparing against the
// marker's current icon is enough to tell whether the pin needs repainting.
function setMarkerIcon(marker, isCompleted) {
    const icon = getMapIcon(isCompleted);
    if (marker.options.icon !== icon) {
        marker.setIcon(icon);
    }
}

// Keeps every visible pin on screen. Padding leaves room for the pin graphic and
// the popup nub at the edges of the container, and the zoom cap keeps a filter
// that matches a single item from slamming the map into street level.
const MAP_FIT_PADDING = [48, 48];
const MAP_FIT_MAX_ZOOM = 15;

function fitMapToVisibleMarkers() {
    if (!leafletMap || !markersGroup) return;

    const bounds = L.latLngBounds([]);
    markersGroup.eachLayer(marker => bounds.extend(marker.getLatLng()));

    // A filter with nothing left to show has no bounds to fit; leave the view
    // where it is rather than throwing the user somewhere arbitrary.
    if (!bounds.isValid()) return;

    leafletMap.fitBounds(bounds, {
        padding: MAP_FIT_PADDING,
        maxZoom: MAP_FIT_MAX_ZOOM
    });
}

// The set of pins the map was last framed around. Refitting is tied to this
// changing rather than to every render, so ticking an item off or switching
// language repaints pins without yanking the map away from wherever the user
// has panned it.
let fittedMarkerKey = null;

// Brings the map in line with the current filter and completion state: adds and
// removes only the markers whose visibility changed, and repaints only the pins
// whose colour is wrong. Whenever that changes which pins are on the map, the
// view is refitted so the whole filtered set stays in frame.
function renderMapMarkers({ refit = false } = {}) {
    if (!leafletMap || !markersGroup) return;

    const visibleIds = new Set();

    getFilteredItems(currentFilter).forEach(item => {
        visibleIds.add(item.id);
        const marker = getMapMarker(item);
        setMarkerIcon(marker, !!completedItems[item.id]);
        if (!markersGroup.hasLayer(marker)) {
            markersGroup.addLayer(marker);
        }
    });

    mapMarkers.forEach((marker, id) => {
        if (!visibleIds.has(id) && markersGroup.hasLayer(marker)) {
            markersGroup.removeLayer(marker);
        }
    });

    const markerKey = [...visibleIds].join('|');
    if (refit || markerKey !== fittedMarkerKey) {
        fittedMarkerKey = markerKey;
        fitMapToVisibleMarkers();
    }
}

// Toggling an item repaints exactly one pin, so the rest of the map is left
// untouched. A no-op until the map has been opened and the marker exists.
function updateMapMarker(id) {
    const marker = mapMarkers.get(id);
    if (marker) {
        setMarkerIcon(marker, !!completedItems[id]);
    }
}

function isCompletedCollapsed(count) {
    if (completedCollapsedPref === null) return count > 2;
    return completedCollapsedPref === 'true';
}

// ⚡ Bolt Performance Optimization:
// Cache DOM nodes for bucket cards based on id and language.
// Impact: Prevents rebuilding identical DOM nodes on every render/filter/toggle,
// drastically reducing memory allocation, garbage collection, and render time.
const cardCache = new Map();

function buildCard(item) {
    const cacheKey = `${item.id}_${currentLang}`;
    const isCompleted = !!completedItems[item.id];

    let card = cardCache.get(cacheKey);

    if (!card) {
        card = document.createElement('div');
        card.className = `bucket-card ${isCompleted ? 'completed' : ''}`;
        card.dataset.id = item.id;

        card.innerHTML = `
            <div class="checkbox-container">
                <div class="checkbox" data-id="${item.id}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
            </div>
            <div class="card-content">
                <span class="card-category">${item.category[currentLang]}</span>
                <h2 class="card-title">${item.title[currentLang]}</h2>
                <p class="card-tip">${item.tip[currentLang]}</p>
            </div>
        `;
        cardCache.set(cacheKey, card);
    } else {
        const wasCompleted = card.classList.contains('completed');
        if (wasCompleted !== isCompleted) {
            card.classList.toggle('completed', isCompleted);
        }
    }

    return card;
}

function buildCompletedDivider(count, collapsed) {
    const t = UI_TRANSLATIONS[currentLang];

    const divider = document.createElement('button');
    divider.type = 'button';
    divider.className = `completed-divider ${collapsed ? 'collapsed' : ''}`;
    divider.setAttribute('aria-expanded', String(!collapsed));
    divider.innerHTML = `
        <span class="completed-divider-label">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            ${t.completedSection}
        </span>
        <span class="completed-divider-count">${count}</span>
        <svg aria-hidden="true" class="completed-divider-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
    `;

    divider.addEventListener('click', () => {
        completedCollapsedPref = String(!collapsed);
        // A refused write only means the choice lasts for this page view; it
        // must not stop the toggle itself.
        try {
            localStorage.setItem('moiCheckCompletedCollapsed', completedCollapsedPref);
        } catch { /* see above */ }
        renderList();
    });

    return divider;
}

// Today's quiz as rendered: the day it is for, the word, and the options in the
// order shown, so a tap can be judged by index without the answer sitting in the
// DOM. Rebuilt on every render; null until the first one.
let wordQuiz = null;
// The stored answers, read once and then kept here, so an answer still shows for
// the rest of this page view when the write was refused (see recordWordAnswer).
let wordProgress = null;
// An answered card is put away on load and comes back on a tap; answering opens
// it. In memory only: tomorrow's word is unanswered and opens on its own, so
// there is nothing worth remembering across visits.
let wordExpanded = false;
let wordSetting = readWordSetting();

const WORD_CHEVRON = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';
const WORD_SPEAKER = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';
// The clip being played, made on the first tap rather than with the card, so a
// visit that never asks to hear the word never downloads it.
let wordAudio = null;

function updateWordSettingButtons() {
    wordSettingBtns.forEach(btn => {
        const isCurrent = btn.dataset.wordSetting === wordSetting;
        btn.classList.toggle('active', isCurrent);
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });
}

function setWordSetting(value) {
    wordSetting = value === 'off' ? 'off' : 'on';
    saveWordSetting(wordSetting);
    updateWordSettingButtons();
    renderWordOfDay();
}

// Where focus goes back to when the sign-in sheet closes: whichever control
// opened it (the header button or the nudge under the word card). Same shape
// as the sign-out and delete dialogs further down.
let authModalReturnFocus = null;

// Opens the sign-in sheet in its starting state. Shared by the header button
// and the nudge under an answered word card.
function openAuthModal() {
    authModalReturnFocus = document.activeElement;
    authActions.style.display = 'block';
    magicLinkSuccess.style.display = 'none';
    document.getElementById('magicFinish').style.display = 'none';
    authModal.classList.add('active');
    // Focus moves into the sheet, so Tab walks its controls rather than the
    // page behind it. The close button rather than the email field: focusing
    // an input raises the keyboard on a phone before anyone has chosen how to
    // sign in.
    closeAuthModalBtn.focus();
    // Google's button is fetched from Google only now, when someone has
    // chosen to sign in. Not awaited: the custom button stays usable
    // until Google's replaces it.
    initGoogleSignIn();
}

// Closes the sheet and hands focus back to its opener. The opener can be gone
// by then (the nudge is rebuilt with the card, and disappears on sign-in), and
// so can the header sign-in button (hidden once signed in), so the fallbacks
// are the header button and then the profile button, which is always there.
// Every way of closing the sheet goes through here: the close buttons, a tap
// on the backdrop, and a completed Google sign-in.
function closeAuthModal() {
    authModal.classList.remove('active');
    const opener = authModalReturnFocus;
    authModalReturnFocus = null;
    const canTakeFocus = el => !!el && typeof el.focus === 'function' && el.isConnected
        && !el.disabled && el.getClientRects().length > 0;
    const target = [opener, authBtn, profileBtn].find(canTakeFocus);
    if (target) target.focus();
}

function renderWordOfDay() {
    if (!wordOfDaySection) return;
    if (wordSetting === 'off') {
        wordOfDaySection.hidden = true;
        wordOfDaySection.replaceChildren();
        return;
    }
    wordOfDaySection.hidden = false;

    const t = UI_TRANSLATIONS[currentLang];
    const today = todayInGroningen();
    const word = wordForDate(today);
    const options = quizOptionsFor(word, currentLang, today);
    wordQuiz = { today, word, options };

    if (wordProgress === null) wordProgress = readWordProgress();
    // Only an answer for *this* word counts: a record from a different word on
    // the same day can only come from a hand-edited store or a list change, and
    // showing its verdict against today's options would be wrong either way.
    const answered = wordProgress[today]?.id === word.id ? wordProgress[today] : null;

    const card = document.createElement('div');
    card.className = 'word-card';

    const tag = document.createElement('span');
    tag.className = 'word-tag';
    tag.id = 'wordOfDayTag';
    tag.textContent = t.wordTag;

    if (answered && !wordExpanded) {
        card.classList.add('is-collapsed');
        const strip = document.createElement('button');
        strip.type = 'button';
        strip.className = 'word-strip';
        strip.setAttribute('aria-expanded', 'false');
        // No aria-label: it would replace the button's text as its accessible
        // name, and the text is the point - tag, word, verdict. The action is
        // appended off-screen instead, so a screen reader hears all of it.
        // The short label: the word is what the strip is for, and on a phone the
        // full tag plus "Kop d'r veur" plus the verdict does not fit on one line.
        tag.textContent = t.wordTagShort;

        const term = document.createElement('span');
        term.className = 'word-strip-term';
        term.lang = 'gos';
        term.textContent = word.word;

        const verdict = document.createElement('span');
        verdict.className = `word-strip-verdict ${answered.correct ? 'is-right' : 'is-wrong'}`;
        const glyph = document.createElement('span');
        glyph.setAttribute('aria-hidden', 'true');
        glyph.textContent = answered.correct ? '✓' : '✗';
        const spoken = document.createElement('span');
        spoken.className = 'word-sr-only';
        spoken.textContent = answered.correct ? t.wordVerdictRight : t.wordVerdictWrong;
        verdict.append(glyph, spoken);

        const action = document.createElement('span');
        action.className = 'word-sr-only';
        action.textContent = t.wordExpand;

        strip.append(tag, term, verdict, action);
        strip.insertAdjacentHTML('beforeend', WORD_CHEVRON);
        card.appendChild(strip);
        wordOfDaySection.replaceChildren(card);
        return;
    }

    const head = document.createElement('div');
    head.className = 'word-head';
    head.appendChild(tag);
    if (answered) {
        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'word-toggle';
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', t.wordCollapse);
        toggle.style.transform = 'rotate(180deg)';
        toggle.insertAdjacentHTML('beforeend', WORD_CHEVRON);
        head.appendChild(toggle);
    }
    card.appendChild(head);

    const term = document.createElement('h2');
    term.className = 'word-term';
    term.lang = 'gos';
    term.textContent = word.word;
    const audioSrc = wordAudioSrc(word);
    if (audioSrc) {
        // Before the answer as well as after: hearing a word gives away how it
        // sounds, not what it means.
        const row = document.createElement('div');
        row.className = 'word-term-row';
        const listen = document.createElement('button');
        listen.type = 'button';
        listen.className = 'word-listen';
        const label = document.createElement('span');
        label.textContent = t.wordListen;
        listen.insertAdjacentHTML('afterbegin', WORD_SPEAKER);
        listen.appendChild(label);
        row.append(term, listen);
        // Next to the button, not after the answer: a learner should know the
        // voice is a computer's before copying it.
        const voice = document.createElement('p');
        voice.className = 'word-voice';
        voice.textContent = t.wordVoiceNote;
        card.append(row, voice);
    } else {
        card.appendChild(term);
    }

    const prompt = document.createElement('p');
    prompt.className = 'word-prompt';
    prompt.id = 'wordOfDayPrompt';
    prompt.textContent = t.wordPrompt;
    card.appendChild(prompt);

    const group = document.createElement('div');
    group.className = 'word-options';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-labelledby', 'wordOfDayPrompt');
    options.forEach((option, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'word-option';
        button.dataset.index = String(index);
        button.textContent = option.text;
        if (answered) {
            button.disabled = true;
            if (option.correct) button.classList.add('is-correct');
            // `picked` is only set in this page view (see handleWordOptionClick),
            // so after a reload a wrong answer shows the right one and nothing else.
            else if (option.id === answered.picked) button.classList.add('is-wrong');
        }
        group.appendChild(button);
    });
    card.appendChild(group);

    // Live region, so a screen reader hears the verdict without leaving the button.
    // Focusable by script only: the answered buttons are disabled and cannot take
    // focus back, so this is where a keyboard user lands after a tap.
    const feedback = document.createElement('p');
    feedback.className = 'word-feedback';
    feedback.setAttribute('aria-live', 'polite');
    feedback.tabIndex = -1;
    if (answered) {
        feedback.textContent = answered.correct
            ? t.wordCorrect
            : t.wordWrong.replace('{word}', word.word).replace('{meaning}', word.meaning[currentLang]);
    }
    card.appendChild(feedback);

    if (answered) {
        const example = document.createElement('div');
        example.className = 'word-example';
        const label = document.createElement('span');
        label.className = 'word-example-label';
        label.textContent = t.wordExampleLabel;
        const gr = document.createElement('span');
        gr.className = 'word-example-gr';
        gr.lang = 'gos';
        gr.textContent = word.example.gr;
        const tr = document.createElement('span');
        tr.className = 'word-example-tr';
        tr.textContent = word.example[currentLang];
        example.append(label, gr, tr);
        card.appendChild(example);

        if (word.note) {
            const note = document.createElement('p');
            note.className = 'word-note';
            note.textContent = word.note[currentLang];
            card.appendChild(note);
        }
    }

    // A guest who has just answered is in a good moment to hear what signing in
    // is for. One quiet line, only on the open answered card, so it is seen at
    // most once a day and never on the unanswered card or the folded strip.
    // It promises what sync does today (progress and memories); the word count
    // itself is local, so it is not mentioned until it syncs too.
    if (answered && !currentUser) {
        const nudge = document.createElement('p');
        nudge.className = 'word-nudge';
        const text = document.createElement('span');
        text.textContent = t.wordNudge;
        const action = document.createElement('button');
        action.type = 'button';
        action.className = 'word-nudge-btn';
        action.textContent = t.signIn;
        nudge.append(text, action);
        card.appendChild(nudge);
    }

    // Distinct words, not answered days: the list cycles, so after one full
    // round a day count would keep climbing past the number of words there are.
    const learned = new Set(Object.values(wordProgress).map(entry => entry?.id).filter(Boolean)).size;
    if (answered || learned > 0) {
        const footer = document.createElement('p');
        footer.className = 'word-footer';
        if (answered) {
            const tomorrow = document.createElement('span');
            tomorrow.textContent = t.wordTomorrow;
            footer.appendChild(tomorrow);
        }
        if (learned > 0) {
            const count = document.createElement('span');
            count.textContent = learned === 1 ? t.wordLearnedOne : t.wordLearned.replace('{count}', learned);
            footer.appendChild(count);
        }
        card.appendChild(footer);
    }

    wordOfDaySection.replaceChildren(card);
}

// A tab left open across midnight would keep showing yesterday's word until
// something else re-rendered it. Called from the minute tick, on resume, and
// when the list view comes back; it only redraws when the day has turned, so a
// same-day call never disturbs focus or an answer in progress.
function refreshWordOfDayIfDayTurned() {
    if (!wordQuiz || wordQuiz.today === todayInGroningen()) return;
    wordExpanded = false;
    renderWordOfDay();
}

function toggleWordExpanded() {
    wordExpanded = !wordExpanded;
    renderWordOfDay();
    // The control that was pressed is gone with the re-render; land on its
    // counterpart so a keyboard user is not dropped on <body>.
    wordOfDaySection.querySelector(wordExpanded ? '.word-toggle' : '.word-strip')?.focus({ preventScroll: true });
}

function playWordAudio() {
    const src = wordQuiz && wordAudioSrc(wordQuiz.word);
    if (!src) return;
    // One element for the page view, reused while the word stays the same, so
    // a second tap replays from the cached clip instead of fetching it again.
    // An element whose load failed (offline, say) stays failed, so a later tap
    // starts a fresh one rather than replaying the error.
    if (!wordAudio || wordAudio.dataset.src !== src || wordAudio.error) {
        wordAudio?.pause();
        wordAudio = new Audio(src);
        wordAudio.dataset.src = src;
    }
    wordAudio.currentTime = 0;
    // play() rejects when the clip cannot load (offline, say) or the browser
    // refuses; the button simply does nothing then, as there is nothing to fix.
    wordAudio.play().catch(() => {});
    // Optional call: an ad blocker can block js/analytics.js outright.
    window.va?.('event', { name: 'word_listen' });
}

function handleWordOptionClick(button) {
    if (!wordQuiz || button.disabled) return;
    const option = wordQuiz.options[Number(button.dataset.index)];
    if (!option) return;

    // The day may have turned since the card was drawn; a tap after midnight
    // answers yesterday's word, and the re-render below then shows today's.
    wordProgress = recordWordAnswer(wordQuiz.today, wordQuiz.word.id, option.correct, wordProgress);
    // `picked` is for the re-render to mark the chosen button; it is kept in
    // memory only, the stored record holds just the verdict. It is the option's
    // id, not its text, so the mark survives a language switch.
    wordProgress[wordQuiz.today].picked = option.id;

    wordExpanded = true;

    if (option.correct) {
        const rect = button.getBoundingClientRect();
        createConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
    // Optional call: an ad blocker can block js/analytics.js outright.
    window.va?.('event', { name: option.correct ? 'word_correct' : 'word_wrong' });

    renderWordOfDay();
    // The buttons were rebuilt and are now disabled, so focus would otherwise
    // fall to <body>; the verdict is the natural place to land instead.
    wordOfDaySection.querySelector('.word-feedback')?.focus({ preventScroll: true });
}

function renderList() {
    // ⚡ Bolt Performance Optimization:
    // Use listContainer.replaceChildren(fragment) instead of listContainer.innerHTML = ''
    // Impact: Avoids HTML parser overhead and intermediate empty DOM states.
    const filteredList = getFilteredItems(currentFilter);

    // ⚡ Bolt Performance Optimization:
    // Replace two sequential O(N) filter passes with a single O(N) partitioning loop.
    // Impact: Halves the iterations over the filtered list array on every UI re-render,
    // reducing processing time when changing categories or marking items done.
    const todo = [];
    const done = [];
    for (let i = 0; i < filteredList.length; i++) {
        if (completedItems[filteredList[i].id]) {
            done.push(filteredList[i]);
        } else {
            todo.push(filteredList[i]);
        }
    }

    // ⚡ Bolt Performance Optimization:
    // Use a DocumentFragment to batch all DOM insertions.
    // Impact: Reduces browser reflows/repaints from O(N) to O(1) when rendering the list,
    // improving render speed.
    const fragment = document.createDocumentFragment();

    todo.forEach(item => fragment.appendChild(buildCard(item)));

    if (done.length > 0) {
        const collapsed = isCompletedCollapsed(done.length);
        fragment.appendChild(buildCompletedDivider(done.length, collapsed));
        if (!collapsed) {
            done.forEach(item => fragment.appendChild(buildCard(item)));
        }
    }

    listContainer.replaceChildren(fragment);

    if (currentView === 'map' && leafletMap) {
        renderMapMarkers();
    }
}

// Ongoing cards show only when the run ends and never the "now" badge: for an
// event open for months, "happening now" is true every day and so says nothing.
function buildEventCard(event, today, ongoing = false) {
    const t = UI_TRANSLATIONS[currentLang];
    const now = !ongoing && isHappeningNow(event, today);

    const card = document.createElement('article');
    card.className = `event-card ${now ? 'happening-now' : ''}`;

    const date = document.createElement('div');
    date.className = 'event-date';
    const dateText = document.createElement('span');
    dateText.textContent = ongoing
        ? t.eventsOngoingUntil.replace('{date}', formatEventEnd(event, currentLang, today))
        : [formatEventDate(event, currentLang, today), formatEventTimes(event)].filter(Boolean).join(' \u00b7 ');
    date.appendChild(dateText);

    if (now) {
        const badge = document.createElement('span');
        badge.className = 'event-now-badge';
        badge.textContent = t.eventsHappeningNow;
        date.appendChild(badge);
    }

    if (event.kidFriendly) {
        const badge = document.createElement('span');
        badge.className = 'event-kid-badge';
        badge.textContent = t.eventsKidFriendly;
        date.appendChild(badge);
    }
    card.appendChild(date);

    const title = document.createElement('h2');
    title.className = 'event-title';
    title.textContent = event.title[currentLang];
    card.appendChild(title);

    if (event.location) {
        const location = document.createElement('div');
        location.className = 'event-location';
        location.textContent = event.location[currentLang];
        card.appendChild(location);
    }

    if (event.tip) {
        const tip = document.createElement('p');
        const expanded = expandedEventTips.has(event.id);
        tip.className = `event-tip${expanded ? '' : ' clamped'}`;
        tip.id = `event-tip-${event.id}`;
        tip.textContent = event.tip[currentLang];
        card.appendChild(tip);

        // Hidden until renderEvents() has measured the clamped text: a tip short
        // enough to fit needs no button. Once expanded it stays shown, since the
        // full text no longer overflows but the user still needs a way back.
        const more = document.createElement('button');
        more.type = 'button';
        more.className = 'event-tip-toggle';
        more.dataset.eventId = event.id;
        more.setAttribute('aria-controls', tip.id);
        more.setAttribute('aria-expanded', String(expanded));
        more.textContent = expanded ? t.eventsShowLess : t.eventsShowMore;
        more.hidden = !expanded;
        card.appendChild(more);
    }

    if (event.url) {
        const link = document.createElement('a');
        link.className = 'event-link';
        link.href = event.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = `${t.eventsMoreInfo} →`;
        card.appendChild(link);
    }

    // Only while the event is genuinely on and has a point to stand near, so the
    // button's presence is itself the signal that this is earnable right now
    // rather than something to come back for.
    //
    // The exception is a check-in already in flight for this occurrence. A fix
    // is allowed 15 seconds and canCheckIn() can go false inside that window —
    // a day's `hours` cutoff passing on a multi-day event, which leaves the card
    // itself on screen. Dropping the block from a render the user triggered
    // (language, filter, view) would leave the completion handler no status line
    // to write to, so the tap would resolve into silence on a card still in
    // front of them. pendingCheckInKey already keeps the button rendered busy
    // across the renders it cannot suppress; this keeps the block it lives in.
    if (canCheckIn(event, today) || pendingCheckInKey === checkInKeyFor(event)) {
        card.appendChild(buildCheckInBlock(event));
    }

    return card;
}

// Verdict reason → translation key. Null-prototyped so an unmapped reason misses
// and falls through to the generic message rather than inheriting off
// Object.prototype and rendering a function as a status line.
const CHECKIN_MESSAGE_KEYS = Object.assign(Object.create(null), {
    tooFar: 'eventsCheckInTooFar',
    imprecise: 'eventsCheckInImprecise',
    denied: 'eventsCheckInDenied',
    unavailable: 'eventsCheckInUnavailable',
    timeout: 'eventsCheckInTimeout',
    saveFailed: 'eventsCheckInSaveFailed'
});

function buildCheckInBlock(event) {
    const t = UI_TRANSLATIONS[currentLang];
    const block = document.createElement('div');
    block.className = 'event-checkin';
    // The button carries this too, but the earned state has no button, and after a
    // successful check-in the card has to be found again to put focus back on it.
    block.dataset.checkinKey = checkInKeyFor(event);

    const status = document.createElement('p');
    status.className = 'event-checkin-status';
    // Every outcome here is written into this paragraph asynchronously, seconds
    // after the tap. Without a live region a screen reader announces none of it:
    // not the refusal, not the reason, not the badge.
    status.setAttribute('role', 'status');

    // Already earned: no button, because there is nothing left to ask the
    // device for. Re-reading a location to confirm what is already stored would
    // be a location read with no purpose, which is the one thing this feature
    // is built not to do.
    if (hasCheckedIn(event)) {
        block.classList.add('done');
        status.textContent = t.eventsCheckInDone;
        block.appendChild(status);
        return block;
    }

    const button = document.createElement('button');
    button.className = 'event-checkin-btn';
    button.type = 'button';
    // The occurrence key, not the event id: the click is handled by delegation,
    // so this is what tells the handler which card it came from — and an annual
    // event's id alone would not say which year's occurrence.
    button.dataset.checkinKey = checkInKeyFor(event);

    // Rebuilt mid-request by a render the user triggered themselves, this card
    // comes back in the state its check-in is actually in.
    const busy = pendingCheckInKey === button.dataset.checkinKey;
    button.textContent = busy ? t.eventsCheckInBusy : t.eventsCheckIn;
    button.disabled = busy;

    // Stated before the tap, not after: the browser's permission prompt says
    // "wants to know your location" and says nothing about what happens to it.
    status.textContent = t.eventsCheckInHint;

    block.appendChild(button);
    block.appendChild(status);
    return block;
}

// Re-resolves the occurrence a button was rendered for, re-checking the window
// rather than trusting it: renderEvents only ticks once a minute, so an event
// whose endTime passed since the last render must not still be earnable. The
// alternative — holding the event in a closure per card — is the per-item
// listener that delegation exists to avoid.
function findCheckInEvent(key) {
    const today = todayInGroningen();
    return getUpcomingEvents(EVENTS, today)
        .find(event => canCheckIn(event, today) && checkInKeyFor(event) === key) || null;
}

async function handleCheckInClick(button) {
    const key = button.dataset.checkinKey;
    const block = button.closest('.event-checkin');

    const event = findCheckInEvent(key);
    if (!event) {
        // The window closed between the render and the tap — the card is at most
        // a minute stale, and the next tick drops it. Its own message, because
        // "could not work out a location" would be a plain lie here. Nothing has
        // been awaited yet, so these are still the nodes on screen.
        block.classList.add('failed');
        block.querySelector('.event-checkin-status').textContent =
            UI_TRANSLATIONS[currentLang].eventsCheckInClosed;

        // Read this before disabling, not after. The two other outcomes test for
        // <body> because by then the tap's blur is long past; here nothing has
        // been awaited, so the button is still focused from the keypress that
        // got here and disabling it is what would drop them. The button cannot
        // take them back either way: the window is shut, so it stays disabled.
        // So the status line, exactly as on the success path.
        const refocus = document.activeElement === button;
        button.disabled = true;
        if (refocus) focusCheckInStatus(block);
        return;
    }

    button.disabled = true;
    button.textContent = UI_TRANSLATIONS[currentLang].eventsCheckInBusy;
    block.classList.remove('failed');
    pendingCheckInKey = key;

    let verdict;
    try {
        verdict = await runCheckIn(event);
    } catch (err) {
        // runCheckIn turns every geolocation failure, and the refused write, into
        // a verdict of its own, so nothing should reach here. It stays as a
        // backstop because the alternative is an unhandled rejection leaving the
        // button disabled on "Checking…" for the rest of the visit, with nothing
        // on screen saying why. saveFailed rather than a geolocation reason: by
        // this point the position was fine, so blaming it would be a false
        // diagnosis of a real failure.
        console.warn('Check-in failed unexpectedly:', err);
        verdict = { ok: false, reason: 'saveFailed' };
    } finally {
        pendingCheckInKey = null;
    }

    if (verdict.ok) {
        // Re-render rather than patch this card in place: the earned state is
        // then produced by exactly the path a filter change or a language
        // switch takes, so there is one description of "checked in" to keep
        // right instead of two.
        //
        // But the re-render destroys the button that was just pressed, which
        // costs two things the failure path already protects. Read whether focus
        // is ours to move BEFORE rendering, for the same reason as below: the tap
        // disabled the button, and disabling a focused button drops focus to
        // <body>, so that is what "still here" looks like. Someone who tabbed
        // away while waiting has not.
        const refocus = document.activeElement === document.body;

        // renderEvents() draws a check-in block only while canCheckIn() holds, so
        // that is the predicate here too — the same one buildEventCard() asks,
        // deliberately, because anything narrower answers a different question
        // than the one that matters: will the re-render still draw this?
        //
        // A fix is allowed 15 seconds, so a window that shut while the request was
        // in flight leaves nothing to carry the earned line, in two different
        // ways. An event that has ended is filtered out of getUpcomingEvents()
        // and the card goes with it. An event still inside its span whose hours
        // for today have closed keeps its card and loses just the block. Asking
        // hasEnded() caught only the first: it tests the span's final date, so on
        // day one of a multi-day event with per-day `hours` it is still false well
        // past that day's closing time.
        //
        // The check-in is recorded either way — what disappears is every sign of
        // it, for the one person who cut it finest. So patch the card still on
        // screen, the way the failure path does, and leave retiring it to the next
        // tick. By then it has been seen.
        if (!canCheckIn(event, todayInGroningen())) {
            markCheckInEarned(key, refocus);
            return;
        }

        renderEvents();
        if (refocus) focusEarnedCard(key);
        return;
    }

    // Deliberately not `block` and `button`: see showCheckInFailure.
    showCheckInFailure(key, verdict.reason);
}

// Success is the one outcome with nothing left on screen to speak or land on: the
// button is gone, replaced by "You were there ✓". Moving focus onto that line
// fixes both halves at once — the keyboard user keeps their place in the page
// instead of being dumped at the top of the document, and screen readers read a
// newly focused element, which is what actually gets the result announced.
//
// The role="status" on that paragraph does not cover this. A live region
// announces mutations to a region already in the document; this one arrives from
// renderEvents() with its text in place, and that is not reliably spoken. The
// badge toast cannot stand in either — it is a plain div with no live region.
//
// tabindex="-1" so it can take focus without joining the tab order. Nothing to
// focus (the card filtered out of view, say) means nobody to tell, exactly as on
// the failure path.
function focusEarnedCard(key) {
    const block = [...eventsContainer.querySelectorAll('.event-checkin')]
        .find(node => node.dataset.checkinKey === key);
    focusCheckInStatus(block);
}

// The earned state, written into the card on screen rather than produced by a
// re-render. Only for the occurrence that retired mid-request: every other
// success goes through renderEvents(), so there is still one description of
// "checked in" doing the normal work. This one mirrors the `done` branch of
// buildCheckInBlock — no button, because there is nothing left to ask the
// device for.
function markCheckInEarned(key, refocus) {
    const block = [...eventsContainer.querySelectorAll('.event-checkin')]
        .find(node => node.dataset.checkinKey === key);
    if (!block) return;

    const button = block.querySelector('.event-checkin-btn');
    if (button) button.remove();

    block.classList.remove('failed');
    block.classList.add('done');

    const status = block.querySelector('.event-checkin-status');
    if (status) status.textContent = UI_TRANSLATIONS[currentLang].eventsCheckInDone;

    if (refocus) focusCheckInStatus(block);
}

// Moving focus to the status line is what gets the result announced, since a
// live region whose text arrives with it already in place is not reliably read
// but a newly focused element is. tabIndex rather than a tabindex attribute in
// the markup: it should be reachable this way without joining the tab order.
function focusCheckInStatus(block) {
    const status = block && block.querySelector('.event-checkin-status');
    if (!status) return;

    status.tabIndex = -1;
    status.focus();
}

// Nothing captured before the await is safe to write to afterwards. A render the
// user triggered mid-request — language, filter, view — replaces the card, and
// those nodes are then detached: the verdict would land somewhere nobody can see
// while the card actually on screen sits disabled on "Checking…" with no message
// and no way to retry. pendingCheckInKey is already cleared by then, so nothing
// would ever free it.
//
// So the live button is found again by its key and updated in place. In place
// rather than via renderEvents() because a re-render moves keyboard focus off the
// button the user just pressed, and this is the path where they most need to stay
// on it. UI_TRANSLATIONS is re-read for the same reason the nodes are: the
// language may have changed while the fix was in flight.
//
// Matched by walking the buttons rather than with an attribute selector, so there
// is no question of escaping a key that contains an "@".
function showCheckInFailure(key, reason) {
    const t = UI_TRANSLATIONS[currentLang];
    const button = [...eventsContainer.querySelectorAll('.event-checkin-btn')]
        .find(candidate => candidate.dataset.checkinKey === key);

    // The card is off screen entirely — another view, or a filter that excludes
    // it. There is nobody to tell, and the next render rebuilds it enabled.
    if (!button) return;

    const block = button.closest('.event-checkin');
    block.classList.add('failed');
    block.querySelector('.event-checkin-status').textContent =
        t[CHECKIN_MESSAGE_KEYS[reason] || 'eventsCheckInUnavailable'];

    // Disabling a focused button blurs it, so someone who pressed this with the
    // keyboard has been sitting on <body> ever since the tap — and re-enabling
    // does not bring them back. Restore them, but only from <body>: if they
    // tabbed elsewhere while waiting, stealing focus back would be worse than
    // leaving it.
    const refocus = document.activeElement === document.body;
    button.disabled = false;
    button.textContent = t.eventsCheckIn;
    if (refocus) button.focus();
}

// Expanded descriptions, by event id, so the minute tick's re-render does not
// collapse a description the user is reading.
const expandedEventTips = new Set();

// Toggled in place rather than via renderEvents(), which would move focus off
// the button the user just pressed.
function toggleEventTip(toggle) {
    const t = UI_TRANSLATIONS[currentLang];
    const id = toggle.dataset.eventId;
    const tip = document.getElementById(toggle.getAttribute('aria-controls'));
    const expand = !expandedEventTips.has(id);
    if (expand) expandedEventTips.add(id);
    else expandedEventTips.delete(id);
    tip?.classList.toggle('clamped', !expand);
    toggle.setAttribute('aria-expanded', String(expand));
    toggle.textContent = expand ? t.eventsShowLess : t.eventsShowMore;
}

function renderEvents() {
    const today = todayInGroningen();

    const upcoming = getUpcomingEvents(EVENTS, today);
    const t = UI_TRANSLATIONS[currentLang];

    if (upcoming.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'events-empty';
        empty.textContent = t.eventsEmpty;
        eventsContainer.replaceChildren(empty);
        return;
    }

    // Coverage reads off the full list regardless of active filters: it states
    // how far the underlying data reaches, not what is currently narrowed to.
    const freshness = document.createElement('p');
    freshness.className = 'events-freshness';
    freshness.textContent = t.eventsCoverage.replace('{through}', formatEventsCoverageEnd(upcoming, currentLang));

    const fragment = document.createDocumentFragment();
    fragment.appendChild(freshness);

    const visible = getFilteredEvents(upcoming, activeEventFilters);
    if (visible.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'events-empty';
        empty.textContent = t.eventsFilterEmpty;
        fragment.appendChild(empty);
    } else {
        // Dated events first, in start order; ongoing ones after, under their own
        // heading and soonest-closing first, so the last chance to go is on top.
        const dated = visible.filter(event => !isOngoing(event, today));
        const ongoing = visible
            .filter(event => isOngoing(event, today))
            .sort((a, b) => (a.endDate || a.date).localeCompare(b.endDate || b.date));

        dated.forEach(event => fragment.appendChild(buildEventCard(event, today)));

        if (ongoing.length > 0) {
            const heading = document.createElement('h2');
            heading.className = 'events-section-heading';
            heading.textContent = t.eventsOngoing;
            fragment.appendChild(heading);
            ongoing.forEach(event => fragment.appendChild(buildEventCard(event, today, true)));
        }
    }

    // The minute tick rebuilds every card; put keyboard focus back on the same
    // event's toggle so a keyboard user does not lose their place in the list.
    const focusedTipId = document.activeElement?.closest?.('.event-tip-toggle')?.dataset.eventId;
    eventsContainer.replaceChildren(fragment);
    revealOverflowingTipToggles();
    if (focusedTipId) {
        eventsContainer.querySelector(`.event-tip-toggle[data-event-id="${CSS.escape(focusedTipId)}"]:not([hidden])`)
            ?.focus({ preventScroll: true });
    }
}

// Line-clamping hides overflow without saying whether there was any, so measure
// after the cards are in the DOM and only offer "Show more" where text was cut.
function revealOverflowingTipToggles() {
    eventsContainer.querySelectorAll('.event-tip.clamped').forEach(tip => {
        const toggle = tip.nextElementSibling;
        if (toggle?.classList.contains('event-tip-toggle')) {
            toggle.hidden = tip.scrollHeight <= tip.clientHeight + 1;
        }
    });
}

function updateProgress() {
    const t = UI_TRANSLATIONS[currentLang];
    const completedCount = Object.keys(completedItems).length;
    const totalCount = BUCKET_LIST.length;
    const percentage = (completedCount / totalCount) * 100;
    
    progressCount.textContent = t.completedText.replace('{completed}', completedCount).replace('{total}', totalCount);
    progressFill.style.width = `${percentage}%`;
    
    const milestoneObj = getMilestoneObj(completedCount);
    const milestoneTitle = milestoneObj.title[currentLang];
    
    currentMilestone.textContent = milestoneTitle;
    profileMilestone.textContent = milestoneTitle;
    profileProgressText.textContent = t.completedText.replace('{completed}', completedCount).replace('{total}', totalCount);

    renderFilterPills();

    // Runs after every change to completedItems (toggle, cloud sync, sign-out)
    // and on a language switch, so this one call keeps an open Memories tab current.
    if (currentView === 'memories') renderMemories();
}

// The checked card stays put while the confetti plays, then re-sorts into (or out
// of) the completed section. Deliberately not immediate: a card that teleports away
// mid-celebration reads as if the app lost it. Rapid toggles coalesce into one render.
function scheduleListResort() {
    clearTimeout(resortTimer);
    listNeedsResort = true;
    resortTimer = setTimeout(() => {
        resortTimer = null;
        if (currentView !== 'list') return;
        listNeedsResort = false;
        renderList();
    }, 700);
}

function toggleComplete(id, event = null) {
    const isCompleted = !!completedItems[id];
    
    if (isCompleted) {
        delete completedItems[id];
        syncItemToCloud(id, false);
    } else {
        const isEditingThisItem = detailModal.classList.contains('active') && selectedItemId === id;
        const noteVal = isEditingThisItem ? (memoryNote.value || '') : '';
        completedItems[id] = {
            date: new Date().toISOString(),
            note: noteVal
        };
        if (event) createConfetti(event.clientX, event.clientY);
        syncItemToCloud(id, true, noteVal);
    }
    
    // A refused write (storage full or blocked) keeps the tick for this session:
    // saveItems leaves the id pending, and the next save that works writes it out. The
    // card, the progress and the modal still have to follow it, or the tick looks like
    // it did nothing and the next click on the box unticks it. Treated like a blocked
    // save (null) below.
    let adopted;
    try {
        adopted = saveItems([id]);
    } catch (err) {
        console.warn('Progress not saved in this browser:', err);
        adopted = null;
    }

    // After the save, not before it: saveItems() has by then folded in whatever other
    // tabs ticked, so the category count includes their items. Checked beforehand, two
    // tabs that each finish one of a category's last two items would both count one
    // short, and the category would complete with no toast in either. A save that was
    // refused, or that the account guard blocked (null: another tab took the store
    // over), gets no toast: nothing was saved to celebrate.
    if (!isCompleted && adopted !== null) checkBadgeUnlocks(id, false);

    const card = document.querySelector(`.bucket-card[data-id="${id}"]`);
    if (card) {
        card.classList.toggle('completed', !isCompleted);
    }
    // The save folded in items another tab ticked: the list still shows them unchecked,
    // and a click on such a box would untick what the user means to tick. Repaint so
    // what is shown is what is held.
    if (adopted) renderList();
    else scheduleListResort();
    updateMapMarker(id);

    updateProgress();
    
    if (detailModal.classList.contains('active') && selectedItemId === id) {
        updateModalButtonState(!isCompleted);
    }
}

function checkBadgeUnlocks(itemId, wasCompleted) {
    if (wasCompleted) return;
    const item = itemsById[itemId];
    if (!item) return;

    const categoryName = item.category.en;
    const badge = CATEGORY_BADGES.find(b => b.category === categoryName);
    if (!badge) return;

    const categoryItems = itemsByCategory[categoryName] || [];
    const total = categoryItems.length;
    const completedCount = categoryItems.filter(i => !!completedItems[i.id]).length;

    if (total > 0 && completedCount === total) {
        showBadgeToast(badge);
    }
}

function renderBadges() {
    const badgesGrid = document.getElementById('badgesGrid');
    if (!badgesGrid) return;
    const fragment = document.createDocumentFragment();
    const t = UI_TRANSLATIONS[currentLang];

    // ⚡ Bolt Performance Optimization:
    // Use replaceChildren(fragment) instead of innerHTML = '' + appendChild in a loop
    // Impact: Avoids multiple reflows/repaints, HTML parser overhead, and intermediate empty DOM states.
    CATEGORY_BADGES.forEach(badge => {
        const categoryItems = itemsByCategory[badge.category] || [];
        const total = categoryItems.length;
        const completedCount = categoryItems.filter(item => !!completedItems[item.id]).length;
        const isUnlocked = total > 0 && completedCount === total;

        const card = document.createElement('div');
        card.className = `badge-card ${isUnlocked ? 'unlocked' : 'locked'}`;
        card.innerHTML = `
            <div class="badge-icon">${badge.icon}</div>
            <div class="badge-info">
                <div class="badge-title">${badge.title[currentLang]}</div>
                <div class="badge-desc">${badge.desc[currentLang]}</div>
                <span class="badge-progress-tag">${isUnlocked ? t.unlockedTag : `${completedCount} / ${total}`}</span>
            </div>
        `;
        fragment.appendChild(card);
    });

    // Event check-in badges share this grid rather than getting a screen of
    // their own: one place to look for "my badges" beats two, and a second
    // screen would need its own nav entry to hold a handful of cards.
    //
    // Earned ones only, and deliberately no locked counterparts. A locked card
    // per checkable event would grow the grid every time the monthly events
    // refresh adds one, advertise festivals rather than report achievements,
    // and promise something this screen cannot deliver — an event badge is
    // earned by standing in the event, not from here.
    // Headed as its own group rather than run on from the category cards. The
    // two answer different questions — a category badge is progress through the
    // list ("3 / 5"), an event badge is a place on a date — and unlabelled they
    // read as one undifferentiated pile.
    //
    // The heading renders only when something has been earned, so nobody who has
    // never checked in sees a new empty section, and the existing grid is
    // untouched for them.
    const earned = earnedEventBadges(EVENTS);
    if (earned.length > 0) {
        const heading = document.createElement('h4');
        heading.className = 'badges-group-heading';
        heading.textContent = t.achievementEventBadges;
        fragment.appendChild(heading);

        earned.forEach(badge => fragment.appendChild(buildEventBadgeCard(badge, t)));
    }

    badgesGrid.replaceChildren(fragment);
}

// createElement/textContent throughout, rather than the innerHTML the category
// cards above are built with. That is the repo's rule for new code and what the
// check-in block already follows; the existing call site is left alone because
// rewriting it is not this change's job.
function buildEventBadgeCard({ badge, date }, t) {
    const card = document.createElement('div');
    card.className = 'badge-card unlocked';

    const icon = document.createElement('div');
    icon.className = 'badge-icon';
    icon.textContent = badge.icon;

    const title = document.createElement('div');
    title.className = 'badge-title';
    title.textContent = badge.title[currentLang];

    const desc = document.createElement('div');
    desc.className = 'badge-desc';
    desc.textContent = badge.desc[currentLang];

    const tag = document.createElement('span');
    tag.className = 'badge-progress-tag';
    // A stored date that will not parse falls back to the plain unlocked tag.
    // The badge was still earned, and "Earned " trailing into nothing would
    // read as a bug in the thing being celebrated.
    const earnedOn = formatEarnedDate(date);
    tag.textContent = earnedOn ? t.eventsCheckInEarnedOn.replace('{date}', earnedOn) : t.unlockedTag;

    const info = document.createElement('div');
    info.className = 'badge-info';
    info.append(title, desc, tag);

    card.append(icon, info);
    return card;
}

// Says where a memory note will be stored, so people can choose what to write.
// Guest notes stay local until sign-in merges them into the account.
function updateMemoryHint() {
    const t = UI_TRANSLATIONS[currentLang];
    document.getElementById('memoryNoteHint').textContent =
        (currentUser && supabaseClient) ? t.memoryHintSignedIn : t.memoryHintGuest;
}

/**
 * Populates and opens the item detail modal.
 *
 * @param {object} item - Bucket-list item to display.
 * @param {{fromSurprise?: boolean}} [options] - Whether the modal was opened via Surprise Me.
 */
function openDetailModal(item, { fromSurprise = false } = {}) {
    detailModalFromSurprise = fromSurprise;
    selectedItemId = item.id;
    const isCompleted = !!completedItems[item.id];
    const t = UI_TRANSLATIONS[currentLang];
    
    modalCategory.textContent = item.category[currentLang];
    modalTitle.textContent = item.title[currentLang];
    modalTip.textContent = item.tip[currentLang];
    document.querySelector('.modal-tip strong').textContent = t.tipLabel;

    const modalLinkContainer = document.getElementById('modalLinkContainer');
    if (item.url) {
        const linkText = item.urlLabel ? item.urlLabel[currentLang] : t.itemLinkFallback;
        const linkEl = document.createElement('a');
        linkEl.href = item.url;
        linkEl.target = '_blank';
        linkEl.rel = 'noopener noreferrer';
        linkEl.className = 'item-link-btn';
        linkEl.textContent = `${linkText} ↗`;
        modalLinkContainer.replaceChildren(linkEl);
    } else {
        modalLinkContainer.replaceChildren();
    }
    
    if (isCompleted) {
        memoryNote.value = completedItems[item.id].note || '';
    } else {
        memoryNote.value = '';
    }
    
    updateMemoryHint();
    updateModalButtonState(isCompleted);
    // Only a fresh open moves focus; a re-render (e.g. language change) leaves it be.
    if (!detailModal.classList.contains('active')) {
        detailModalReturnFocus = document.activeElement;
        detailModal.removeAttribute('inert');
        detailModal.classList.add('active');
        if (surpriseBtn) surpriseBtn.setAttribute('inert', '');
        modalTitle.focus();
    }
}

// A note only belongs to an item that is already completed; for anything else the
// textarea is a draft that the "Mark as Complete" path picks up. Called on every way
// out of the modal so typing is never silently discarded.
function persistOpenNote() {
    if (!selectedItemId) return;
    const entry = completedItems[selectedItemId];
    if (!entry) return;

    const note = memoryNote.value;
    if (note === (entry.note || '')) return;

    entry.note = note;
    // The edit is not in the cloud until its upload succeeds (markSynced sets the flag
    // again then). Left marked synced, a failed upload plus an untick in another tab
    // would make the next sync drop the item and this note with it, instead of retrying.
    delete entry.synced;
    // Signed in, the edit is also marked as the account's own pending change, which the
    // next sync keeps over the older cloud note (#276); markSynced clears the mark. A
    // guest edit has no account yet and keeps the guest merge rules.
    if (currentUser) entry.noteEdited = true;
    // A refused write keeps the edit for this session (it waits in saveItems' pending
    // ids) and must not stop the modal from closing or the upload below.
    try {
        if (saveItems([selectedItemId])) {
            renderList();
            updateProgress();
        }
    } catch (err) {
        console.warn('Note not saved in this browser:', err);
    }
    syncItemToCloud(selectedItemId, true, note);
}

/**
 * Persists any edited memory note and closes the item detail modal.
 */
function closeDetailModal() {
    persistOpenNote();
    // A note edited from the List tab never reaches updateProgress, so an
    // open Memories tab behind the modal would otherwise show the old text.
    if (currentView === 'memories') renderMemories();
    detailModal.classList.remove('active');
    detailModal.setAttribute('inert', '');
    if (surpriseBtn) surpriseBtn.removeAttribute('inert');
    selectedItemId = null;
    detailModalFromSurprise = false;
    memoryNote.value = '';
    updateRerollButton();
    restoreDetailModalFocus();
}

/**
 * Hands focus back to whatever opened the detail modal. If that element is gone,
 * hidden, or disabled (e.g. Surprise me after the last item is completed), focus
 * is dropped out of the now-hidden modal instead of being left inside it.
 */
function restoreDetailModalFocus() {
    const target = detailModalReturnFocus;
    detailModalReturnFocus = null;
    if (target && target !== document.body && target.isConnected
        && !target.disabled && target.getClientRects().length > 0) {
        target.focus();
    } else if (detailModal.contains(document.activeElement)) {
        document.activeElement.blur();
    }
}

/**
 * Updates the primary, uncheck, and reroll button visibility and labels inside the detail modal.
 *
 * @param {boolean} isCompleted - Whether the currently selected item is completed.
 */
function updateModalButtonState(isCompleted) {
    const t = UI_TRANSLATIONS[currentLang];
    modalCheckBtn.textContent = isCompleted ? t.saveNote : t.markComplete;
    modalUncheckBtn.style.display = isCompleted ? 'block' : 'none';
    updateRerollButton();
}

/**
 * Shows the in-modal reroll button only when rerolling cannot lose anything: the
 * modal came from Surprise Me, the item is uncompleted, another uncompleted item
 * exists, and no unsaved draft note has been typed (an uncompleted item's draft
 * lives only in the textarea, so dealing a new card would discard it).
 */
function updateRerollButton() {
    if (!modalSurpriseBtn) return;
    const canReroll = detailModalFromSurprise && !!selectedItemId
        && !completedItems[selectedItemId]
        && !memoryNote.value.trim()
        && getFilteredItems(currentFilter).filter(i => !completedItems[i.id]).length > 1;
    modalSurpriseBtn.style.display = canReroll ? 'block' : 'none';
}

/**
 * Picks a random uncompleted item from the active category filter and opens its detail modal.
 * Guards against discarding an unsaved draft note and persists edits to a completed item's
 * note when called while the detail modal is already open.
 */
function triggerSurprise() {
    if (detailModal.classList.contains('active') && selectedItemId) {
        // Never reroll over an unsaved draft on an uncompleted item.
        if (!completedItems[selectedItemId] && memoryNote.value.trim()) return;
        persistOpenNote();
    }

    const picked = pickRandomUncompleted(
        getFilteredItems(currentFilter),
        completedItems,
        selectedItemId || lastSurpriseId
    );
    if (!picked) return;

    lastSurpriseId = picked.id;
    window.va?.('event', { name: 'surprise_me' });

    if (currentView === 'map' && leafletMap) {
        const marker = mapMarkers.get(picked.id);
        if (marker) marker.openPopup();
    }

    const wasOpen = detailModal.classList.contains('active');
    openDetailModal(picked, { fromSurprise: true });
    if (wasOpen) {
        // The modal stays open on reroll, so move focus to the new title for screen readers.
        modalTitle.focus();
    }
}

function memoryTimestamp(value) {
    const parsed = new Date(value);
    return isNaN(parsed.getTime()) ? 0 : parsed.getTime();
}

// ⚡ Bolt Performance Optimization:
// Cache Intl.DateTimeFormat instances. toLocaleDateString recreates these internally
// on every call, which is very slow in loops (like rendering the memory list).
const dateFormatters = {
    en: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    nl: new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'short', year: 'numeric' })
};

// The same shape, pinned to Groningen. A check-in is keyed by the occurrence
// resolved with todayInGroningen(), and stored as a UTC instant, so reading it
// back in the device's own zone can disagree with the key it was filed under:
// 00:30 on the 6th in Groningen is 22:30 on the 5th in UTC, and a phone set to
// London or New York would caption the badge with the day before the one its
// owner actually turned up for. The event happened in Groningen; the date it
// happened on is Groningen's, wherever the badge is later looked at.
const earnedDateFormatters = {
    en: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Amsterdam' }),
    nl: new Intl.DateTimeFormat('nl-NL', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Amsterdam' })
};

function formatEarnedDate(value) {
    if (!value) return '';
    const parsed = new Date(value);
    if (isNaN(parsed.getTime())) return '';
    // Branched explicitly rather than keyed, for the reason formatMemoryDate
    // gives: currentLang comes from localStorage.
    const formatter = currentLang === 'nl' ? earnedDateFormatters.nl : earnedDateFormatters.en;
    return formatter.format(parsed);
}

function formatMemoryDate(value) {
    if (!value) return '';
    const parsed = new Date(value);
    if (isNaN(parsed.getTime())) return '';
    // currentLang comes from localStorage, so a keyed lookup could walk the prototype
    // chain ('constructor' etc.) and return a non-formatter. Branch explicitly instead.
    const formatter = currentLang === 'nl' ? dateFormatters.nl : dateFormatters.en;
    return formatter.format(parsed);
}

// Completed items merged with their bucket-list entry, newest first.
function getSortedMemories() {
    // ⚡ Bolt Performance Optimization:
    // Pre-compute parsed date timestamps during .map() (Schwartzian transform)
    // instead of calling memoryTimestamp() repeatedly within the .sort() comparator.
    // Impact: Reduces new Date() allocations and O(N log N) date parsings, speeding up sort.
    return Object.entries(completedItems).map(([id, data]) => {
        const item = itemsById[id];
        if (!item) return null;
        const merged = { ...item, ...data };
        return { merged, _parsedTimestamp: memoryTimestamp(merged.date) };
    })
    .filter(Boolean)
    .sort((a, b) => b._parsedTimestamp - a._parsedTimestamp)
    .map(wrapper => wrapper.merged);
}

// Fills a .completed-list with memory cards. Shared by the Memories tab (all of
// them) and the profile modal (just the newest few). Notes are user text, so
// everything goes through textContent.
function renderMemoryList(container, memories) {
    const t = UI_TRANSLATIONS[currentLang];

    if (memories.length === 0) {
        const p = document.createElement('p');
        p.className = 'memories-empty';
        p.textContent = t.noMemories;
        container.replaceChildren(p);
        return;
    }

    const fragment = document.createDocumentFragment();
    memories.forEach(item => {
        const div = document.createElement('div');
        div.className = 'completed-item';

        const title = document.createElement('h4');
        title.textContent = item.title[currentLang];
        div.appendChild(title);

        const dateLabel = formatMemoryDate(item.date);
        if (dateLabel) {
            const dateEl = document.createElement('span');
            dateEl.className = 'completed-date';
            dateEl.textContent = dateLabel;
            div.appendChild(dateEl);
        }

        if (item.note) {
            const noteEl = document.createElement('p');
            noteEl.textContent = `"${item.note}"`;
            div.appendChild(noteEl);
        }

        fragment.appendChild(div);
    });
    container.replaceChildren(fragment);
}

function renderMemories() {
    renderMemoryList(memoriesList, getSortedMemories());
}

// How many memories the profile modal previews before pointing at the tab.
const PROFILE_MEMORY_PREVIEW = 3;

function openProfileModal() {
    const t = UI_TRANSLATIONS[currentLang];

    renderBadges();

    const memories = getSortedMemories();
    renderMemoryList(completedList, memories.slice(0, PROFILE_MEMORY_PREVIEW));
    // Only worth offering when the preview is hiding something.
    seeAllMemoriesBtn.hidden = memories.length <= PROFILE_MEMORY_PREVIEW;
    seeAllMemoriesBtn.textContent = t.seeAllMemories.replace('{count}', memories.length);

    if (accountDangerZone) {
        accountDangerZone.style.display = (currentUser && supabaseClient) ? 'block' : 'none';
    }
    profileModal.removeAttribute('inert');
    profileModal.classList.add('active');
}

function closeProfileModal() {
    const hadFocus = profileModal.contains(document.activeElement);
    profileModal.classList.remove('active');
    profileModal.setAttribute('inert', '');
    if (hadFocus || document.activeElement === document.body) profileBtn.focus();
}

// Settings and Contact are plain modals: `inert` (set in index.html) keeps the
// closed dialog out of the tab order, so it is lifted only while open.
function openSimpleModal(modal, closeBtn) {
    modal.removeAttribute('inert');
    modal.classList.add('active');
    if (closeBtn) closeBtn.focus();
}

function closeSimpleModal(modal, opener) {
    const hadFocus = modal.contains(document.activeElement);
    modal.classList.remove('active');
    modal.setAttribute('inert', '');
    // A backdrop click moves focus to <body> before this runs, so treat that
    // as "focus was in the modal" too, as closeProfileModal does.
    if (opener && (hadFocus || document.activeElement === document.body)) opener.focus();
}

// Where the contact Edge Function is allowed to run. Supabase Edge Functions
// otherwise execute in the region nearest the caller — the project's own
// eu-west-1 governs the database and nothing else — so a submission sent from
// outside the EU/EEA would be processed outside it. That is a Chapter V
// transfer question for a form that does not need to raise one; pinning the
// region answers it instead of disclosing it. See
// docs/decisions/edge-function-region.md and privacy.html section 3.
//
// The trade-off, which is the reason this was a decision rather than an
// oversight: a pinned region is not re-routed during a regional outage. On a
// contact form that is acceptable — privacy.html and the form itself both
// name hallo@moicheck.nl as the way to reach us without it.
const CONTACT_FUNCTION_REGION = 'eu-west-1';

/**
 * Attaches DOM event listeners for view switching, filtering, modals, Surprise Me, and auth flows.
 */
function setupEventListeners() {
    if (wordOfDaySection) {
        wordOfDaySection.addEventListener('click', (e) => {
            const button = e.target.closest('.word-option');
            if (button) {
                handleWordOptionClick(button);
                return;
            }
            if (e.target.closest('.word-listen')) {
                playWordAudio();
                return;
            }
            if (e.target.closest('.word-nudge-btn')) {
                // The one number that says whether the nudge earns its line.
                // Optional call: an ad blocker can block js/analytics.js outright.
                window.va?.('event', { name: 'word_nudge_signin' });
                openAuthModal();
                return;
            }
            if (e.target.closest('.word-toggle, .word-strip')) toggleWordExpanded();
        });
    }
    wordSettingBtns.forEach(btn => {
        btn.addEventListener('click', (e) => setWordSetting(e.currentTarget.dataset.wordSetting));
    });
    updateWordSettingButtons();

    // ⚡ Bolt Performance Optimization:
    // Event delegation on listContainer reduces memory usage by attaching one event listener
    // instead of creating new listeners for every card and checkbox on every render.
    listContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.bucket-card');
        if (!card) return;

        const id = card.dataset.id;

        const checkbox = e.target.closest('.checkbox');
        if (checkbox) {
            toggleComplete(id, e);
            return;
        }

        const item = itemsById[id];
        if (item) {
            openDetailModal(item);
        }
    });

    // Settings Modal events
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            openSimpleModal(settingsModal, closeSettingsModalBtn);
        });
    }

    if (closeSettingsModalBtn) {
        closeSettingsModalBtn.addEventListener('click', () => {
            closeSimpleModal(settingsModal, settingsBtn);
        });
    }

    themeOptionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const option = e.currentTarget.dataset.themeOption;
            setTheme(option);
        });
    });

    // Auth Modal events
    authBtn.addEventListener('click', openAuthModal);

    // Sign-out confirmation modal controls
    let signOutModalReturnFocus = null;
    let signOutModalUserId = null;
    let signOutBusy = false;

    const setSignOutBusy = (busy) => {
        signOutBusy = busy;
        if (confirmSignOutBtn) {
            confirmSignOutBtn.setAttribute('aria-disabled', busy ? 'true' : 'false');
            confirmSignOutBtn.setAttribute('aria-busy', busy ? 'true' : 'false');
        }
        if (cancelSignOutBtn) cancelSignOutBtn.disabled = busy;
        if (closeSignOutModalBtn) closeSignOutModalBtn.disabled = busy;
    };

    const closeSignOutModal = () => {
        if (signOutBusy) return;
        signOutModalUserId = null;
        if (signOutModal) {
            signOutModal.classList.remove('active');
            signOutModal.setAttribute('inert', '');
        }
        if (profileModal && profileModal.classList.contains('active')) {
            profileModal.removeAttribute('inert');
        }
        const canTakeFocus = el => !!el && typeof el.focus === 'function' && el.isConnected
            && !el.disabled && el.getClientRects().length > 0;
        let target = signOutModalReturnFocus;
        if (!canTakeFocus(target)) {
            target = profileModal.classList.contains('active') ? closeProfileModalBtn : profileBtn;
        }
        if (target) target.focus();
        signOutModalReturnFocus = null;
    };

    if (signOutBtn) {
        signOutBtn.addEventListener('click', () => {
            if (!supabaseClient || !currentUser) return;
            signOutModalUserId = currentUser.id;
            signOutModalReturnFocus = document.activeElement;
            if (profileModal) {
                profileModal.setAttribute('inert', '');
            }
            if (signOutModal) {
                signOutModal.removeAttribute('inert');
                signOutModal.classList.add('active');
            }
            if (cancelSignOutBtn) cancelSignOutBtn.focus();
        });
    }

    if (signOutModal) {
        signOutModal.addEventListener('keydown', (e) => {
            if (!signOutModal.classList.contains('active')) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeSignOutModal();
                return;
            }
            if (e.key !== 'Tab') return;
            const focusables = Array.from(signOutModal.querySelectorAll('button:not([disabled])'));
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        });
    }

    if (cancelSignOutBtn) cancelSignOutBtn.addEventListener('click', closeSignOutModal);
    if (closeSignOutModalBtn) closeSignOutModalBtn.addEventListener('click', closeSignOutModal);

    if (confirmSignOutBtn) {
        confirmSignOutBtn.addEventListener('click', async () => {
            if (!supabaseClient || signOutBusy) return;
            if (!currentUser || currentUser.id !== signOutModalUserId) {
                signOutModalReturnFocus = profileBtn;
                closeSignOutModal();
                closeProfileModal();
                return;
            }

            setSignOutBusy(true);
            try {
                const { error } = await supabaseClient.auth.signOut({ scope: 'local' });
                if (error) throw error;
                setSignOutBusy(false);
                closeSignOutModal();
                closeProfileModal();
            } catch (err) {
                console.error('Sign-out failed:', err);
                setSignOutBusy(false);
                alert(UI_TRANSLATIONS[currentLang].signOutError);
            }
        });
    }

    closeAuthModalBtn.addEventListener('click', closeAuthModal);
    magicSuccessClose.addEventListener('click', closeAuthModal);

    googleAuthBtn.addEventListener('click', async () => {
        if (!supabaseClient) {
            alert('To enable Google Login, please connect your free Supabase URL & Anon Key in app.js or window.SUPABASE_URL. See docs/setup/supabase.md for setup steps.');
            return;
        }
        const { error } = await supabaseClient.auth.signInWithOAuth({
            provider: 'google',
            options: {
                // The page URL without its query or fragment. After a
                // callback the browser keeps an empty "#" (the library
                // clears the hash by assignment), and passing that back
                // would make Supabase produce "##access_token=...", which it
                // cannot parse; a stale magic-link query (?token_hash=...)
                // should not ride along either.
                redirectTo: window.location.origin + window.location.pathname
            }
        });
        if (error) alert(error.message);
    });

    magicLinkForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('magicEmail').value;
        const submitBtn = document.getElementById('magicLinkSubmitBtn');

        if (!supabaseClient) {
            alert('To enable Magic Link Login, please connect your free Supabase URL & Anon Key in app.js or window.SUPABASE_URL. See docs/setup/supabase.md for setup steps.');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = '...';

        const { error } = await supabaseClient.auth.signInWithOtp({
            email: email,
            options: {
                emailRedirectTo: window.location.origin
            }
        });

        submitBtn.disabled = false;
        submitBtn.textContent = UI_TRANSLATIONS[currentLang].sendMagicLink;

        if (error) {
            // A magic link failure is almost always server-side (Supabase email
            // delivery or a database error creating the user), and error.message
            // alone hides the status and code needed to tell those apart. Pull
            // both out for readability, then log the error itself so nothing —
            // stack included — is lost behind the summary.
            console.error('Magic link sign-in failed:', {
                status: error.status,
                code: error.code,
                message: error.message
            }, error);
            alert(describeMagicLinkError(error));
        } else {
            authActions.style.display = 'none';
            magicLinkSuccess.style.display = 'block';
        }
    });

    // View Switcher buttons
    listViewBtn.addEventListener('click', () => switchView('list'));
    mapViewBtn.addEventListener('click', () => switchView('map'));
    eventsViewBtn.addEventListener('click', () => switchView('events'));
    memoriesViewBtn.addEventListener('click', () => switchView('memories'));
    seeAllMemoriesBtn.addEventListener('click', () => {
        closeProfileModal();
        switchView('memories');
        window.scrollTo({ top: 0 });
        memoriesViewBtn.focus();
    });

    // Delegated from the container, like the bucket list's checkboxes above:
    // renderEvents runs on a minute tick, so a listener bound inside the card
    // builder would be rebuilt for every card, every minute, all visit.
    // Overflow depends on width, so a rotation can newly clamp a description
    // whose toggle was hidden. Re-measure only; no rebuild, no focus change.
    window.addEventListener('resize', () => {
        if (currentView === 'events') revealOverflowingTipToggles();
    });

    eventsContainer.addEventListener('click', (e) => {
        const tipToggle = e.target.closest('.event-tip-toggle');
        if (tipToggle) {
            toggleEventTip(tipToggle);
            return;
        }
        const button = e.target.closest('.event-checkin-btn');
        // One check-in at a time, whichever card it was started from: a second
        // tap while a fix is in flight would mean two location reads and two
        // toasts for one intent.
        if (button && !button.disabled && !pendingCheckInKey) handleCheckInClick(button);
    });

    // A tab backgrounded before an endTime cutoff (or left open overnight) can
    // resume with a stale card: mobile browsers throttle or freeze the minute
    // timer below while hidden, so becoming visible again is its own trigger
    // rather than something the timer can be trusted to catch promptly.
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) return;
        refreshWordOfDayIfDayTurned();
        if (currentView !== 'events' || pendingCheckInKey) return;
        renderEvents();
    });

    // startTime/endTime are minute-granularity, so a card can go stale mid-visit
    // (a "happening now" badge that should appear, or an event whose endTime
    // just passed) with no other trigger to catch it. A once-a-minute tick is
    // enough to keep the open tab honest without polling faster than the data
    // can actually change.
    setInterval(() => {
        refreshWordOfDayIfDayTurned();
        if (currentView === 'events' && !pendingCheckInKey) renderEvents();
    }, 60 * 1000);

    // Language buttons
    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            setLanguage(e.currentTarget.dataset.lang);
        });
    });

    // Filters
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Bind to the pill itself, not the event target: the label and count
            // are child spans, so e.target is often not the button.
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            currentFilter = pill.dataset.filter;
            // The word card belongs to the whole list, not to a category: a pill
            // tap is a narrowing, so the card steps aside until "All" is back.
            // CSS keyed off this attribute, same as the view switch.
            document.body.dataset.listFiltered = currentFilter === 'All' ? 'false' : 'true';
            updateSurpriseButton();
            renderList();
        });
    });

    // Event filters: each pill toggles independently, unlike the single-select
    // category pills above.
    eventFilterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const key = pill.dataset.eventFilter;
            const isActive = activeEventFilters.has(key);
            if (isActive) {
                activeEventFilters.delete(key);
            } else {
                activeEventFilters.add(key);
            }
            pill.classList.toggle('active', !isActive);
            pill.setAttribute('aria-pressed', String(!isActive));
            renderEvents();
        });
    });
    
    // Modals
    closeDetailModalBtn.addEventListener('click', closeDetailModal);
    // Escape does exactly what the × button does. Listening on the modal itself,
    // not the document, means it only fires while focus is inside this dialog,
    // so a dialog opened on top of it handles its own Escape.
    detailModal.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape' || !detailModal.classList.contains('active')) return;
        e.preventDefault();
        closeDetailModal();
    });

    closeProfileModalBtn.addEventListener('click', closeProfileModal);

    // Account deletion modal controls
    let deleteModalReturnFocus = null;
    let deleteModalUserId = null;
    let deletionBusy = false;

    const setDeletionBusy = (busy) => {
        deletionBusy = busy;
        if (confirmDeleteAccountBtn) {
            confirmDeleteAccountBtn.setAttribute('aria-disabled', busy ? 'true' : 'false');
            confirmDeleteAccountBtn.setAttribute('aria-busy', busy ? 'true' : 'false');
        }
        if (cancelDeleteAccountBtn) cancelDeleteAccountBtn.disabled = busy;
        if (closeDeleteAccountModalBtn) closeDeleteAccountModalBtn.disabled = busy;
    };

    const closeDeleteAccountModal = () => {
        if (deletionBusy) return;
        deleteModalUserId = null;
        if (deleteAccountModal) {
            deleteAccountModal.classList.remove('active');
            deleteAccountModal.setAttribute('inert', '');
        }
        if (profileModal && profileModal.classList.contains('active')) {
            profileModal.removeAttribute('inert');
        }
        const canTakeFocus = el => !!el && typeof el.focus === 'function' && el.isConnected
            && !el.disabled && el.getClientRects().length > 0;
        let target = deleteModalReturnFocus;
        if (!canTakeFocus(target)) {
            target = profileModal.classList.contains('active') ? closeProfileModalBtn : profileBtn;
        }
        if (target) target.focus();
        deleteModalReturnFocus = null;
    };

    // Art. 20 export: reads the account's rows from the cloud when clicked, so it
    // never depends on whether the background sync has finished (or failed).
    if (exportDataBtn) {
        exportDataBtn.addEventListener('click', async () => {
            if (!currentUser || !supabaseClient) return;
            const generation = authGeneration;
            exportDataError.textContent = '';
            if (exportDataNotice) exportDataNotice.textContent = '';
            exportDataBtn.disabled = true;
            try {
                const out = await buildAccountExport();
                if (!out) return;
                const url = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }));
                const a = document.createElement('a');
                a.href = url;
                a.download = 'moicheck-my-data.json';
                document.body.appendChild(a);
                a.click();
                a.remove();
                // Revoked on the next tick: revoking synchronously can cancel
                // the download in some browsers before it has started.
                setTimeout(() => URL.revokeObjectURL(url), 0);
                if (exportDataNotice && exportMissesLocalChanges(out.completed_items, completedItems)) {
                    exportDataNotice.textContent = UI_TRANSLATIONS[currentLang].exportDataUnsynced;
                }
            } catch {
                if (generation === authGeneration) exportDataError.textContent = UI_TRANSLATIONS[currentLang].exportDataError;
            } finally {
                exportDataBtn.disabled = false;
            }
        });
    }

    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', () => {
            if (!currentUser) return;
            if (deleteAccountError) deleteAccountError.textContent = '';
            deleteModalUserId = currentUser.id;
            deleteModalReturnFocus = document.activeElement;
            if (profileModal) {
                profileModal.setAttribute('inert', '');
            }
            if (deleteAccountModal) {
                deleteAccountModal.removeAttribute('inert');
                deleteAccountModal.classList.add('active');
            }
            if (cancelDeleteAccountBtn) cancelDeleteAccountBtn.focus();
        });
    }

    if (deleteAccountModal) {
        deleteAccountModal.addEventListener('keydown', (e) => {
            if (!deleteAccountModal.classList.contains('active')) return;
            if (e.key === 'Escape') {
                e.preventDefault();
                closeDeleteAccountModal();
                return;
            }
            if (e.key !== 'Tab') return;
            const focusables = Array.from(deleteAccountModal.querySelectorAll('button:not([disabled])'));
            if (focusables.length === 0) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
        });
    }

    if (cancelDeleteAccountBtn) cancelDeleteAccountBtn.addEventListener('click', closeDeleteAccountModal);
    if (closeDeleteAccountModalBtn) closeDeleteAccountModalBtn.addEventListener('click', closeDeleteAccountModal);

    if (confirmDeleteAccountBtn) {
        confirmDeleteAccountBtn.addEventListener('click', async () => {
            if (deletionBusy) return;
            const t = UI_TRANSLATIONS[currentLang];

            if (!currentUser || currentUser.id !== deleteModalUserId) {
                deleteModalReturnFocus = profileBtn;
                closeDeleteAccountModal();
                closeProfileModal();
                return;
            }
            const targetUserId = deleteModalUserId;

            setDeletionBusy(true);
            confirmDeleteAccountBtn.textContent = t.deleting;
            if (deleteAccountError) deleteAccountError.textContent = '';

            try {
                await deleteUserAccountAndData(targetUserId);
                setDeletionBusy(false);
                deleteModalReturnFocus = profileBtn;
                closeDeleteAccountModal();
                closeProfileModal();
                alert(t.deleteSuccess);
            } catch (err) {
                console.error('Account deletion failed:', err);
                setDeletionBusy(false);
                const code = err && err.code;
                if (deleteAccountError) {
                    deleteAccountError.textContent = code === 'DELETE_NOT_CONFIGURED'
                        ? t.deleteNotConfigured
                        : t.deleteError;
                }
            } finally {
                confirmDeleteAccountBtn.textContent = UI_TRANSLATIONS[currentLang].confirmDelete;
            }
        });
    }
    
    profileBtn.addEventListener('click', openProfileModal);

    // Contact Modal events
    contactBtn.addEventListener('click', () => {
        contactFormView.style.display = 'block';
        contactSuccess.style.display = 'none';
        contactForm.reset();
        openSimpleModal(contactModal, closeContactModalBtn);
    });

    closeContactModalBtn.addEventListener('click', () => {
        closeSimpleModal(contactModal, contactBtn);
    });

    contactSuccessClose.addEventListener('click', () => {
        closeSimpleModal(contactModal, contactBtn);
    });

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = document.getElementById('contactSubmitBtn');
        const originalBtnText = submitBtn.textContent;
        const t = UI_TRANSLATIONS[currentLang];
        submitBtn.disabled = true;
        submitBtn.textContent = '...';

        const nameVal = document.getElementById('contactName').value;
        const emailVal = document.getElementById('contactEmail').value;
        const subjectVal = document.getElementById('contactSubject').value;
        const messageVal = document.getElementById('contactMessage').value;

        // Bots fill this; people never see it. Sent along so the function can
        // drop the submission silently.
        const websiteVal = document.getElementById('contactWebsite').value;

        try {
            if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
                throw new Error('Supabase is not configured, so the contact function is unreachable');
            }

            // `forceFunctionRegion` rather than the documented default, the
            // `x-region` request header: a custom header has to appear in the
            // function's own Access-Control-Allow-Headers or the preflight
            // fails, and the function deploys from supabase/functions/ while
            // this file deploys from Vercel. Get that ordering wrong once and
            // the form is broken for everyone until the function catches up.
            // A query parameter asks nothing of the other side. Supabase
            // documents it for exactly this case.
            const response = await fetch(`${SUPABASE_URL}/functions/v1/contact?forceFunctionRegion=${CONTACT_FUNCTION_REGION}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    // apikey only, no `Authorization: Bearer`: the key may be a
                    // publishable key (sb_publishable_...), which is not a JWT, and
                    // the platform rejects a non-JWT bearer. The function is
                    // deployed with --no-verify-jwt, so it never needed one.
                    'apikey': SUPABASE_ANON_KEY
                },
                body: JSON.stringify({
                    name: nameVal,
                    email: emailVal,
                    subject: subjectVal,
                    message: messageVal,
                    website: websiteVal
                })
            });
            if (!response.ok) {
                throw new Error(`Contact function failed with status ${response.status}`);
            }

            contactFormView.style.display = 'none';
            contactSuccess.style.display = 'block';
        } catch (err) {
            console.error('Email delivery failed:', err);
            alert(t.contactError);
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });
    
    // Escape does exactly what the × button does, as in the detail dialog.
    [[settingsModal, settingsBtn], [contactModal, contactBtn]].forEach(([modal, opener]) => {
        if (!modal) return;
        modal.addEventListener('keydown', (e) => {
            if (e.key !== 'Escape' || !modal.classList.contains('active')) return;
            e.preventDefault();
            closeSimpleModal(modal, opener);
        });
    });

    [detailModal, profileModal, contactModal, authModal, settingsModal, deleteAccountModal, signOutModal].forEach(modal => {
        if (!modal) return;
        modal.addEventListener('click', (e) => {
            if (e.target !== modal) return;
            if (modal === detailModal) {
                closeDetailModal();
            } else if (modal === deleteAccountModal) {
                closeDeleteAccountModal();
            } else if (modal === signOutModal) {
                closeSignOutModal();
            } else if (modal === profileModal) {
                closeProfileModal();
            } else if (modal === authModal) {
                closeAuthModal();
            } else if (modal === settingsModal) {
                closeSimpleModal(settingsModal, settingsBtn);
            } else if (modal === contactModal) {
                closeSimpleModal(contactModal, contactBtn);
            }
        });
    });
    
    modalCheckBtn.addEventListener('click', () => {
        if (!selectedItemId) return;
        
        const isCompleted = !!completedItems[selectedItemId];
        if (isCompleted) {
            closeDetailModal();
        } else {
            const rect = modalCheckBtn.getBoundingClientRect();
            toggleComplete(selectedItemId, { clientX: rect.left + rect.width/2, clientY: rect.top });
            setTimeout(closeDetailModal, 600);
        }
    });

    if (surpriseBtn) {
        surpriseBtn.addEventListener('click', () => {
            if (detailModal.classList.contains('active')) return;
            triggerSurprise();
        });
    }

    if (modalSurpriseBtn) {
        modalSurpriseBtn.addEventListener('click', triggerSurprise);
        memoryNote.addEventListener('input', updateRerollButton);
    }

    modalUncheckBtn.addEventListener('click', () => {
        if (!selectedItemId || !completedItems[selectedItemId]) return;
        toggleComplete(selectedItemId);
        closeDetailModal();
    });

    shareBtn.addEventListener('click', async () => {
        const t = UI_TRANSLATIONS[currentLang];
        const completedCount = Object.keys(completedItems).length;
        const totalCount = BUCKET_LIST.length;
        const milestoneTitle = getMilestoneObj(completedCount).title[currentLang];
        
        const templateText = completedCount === 0 ? (t.shareTextInitial || t.shareText) : t.shareText;
        const text = templateText
            .replace('{milestone}', milestoneTitle)
            .replace('{completed}', completedCount)
            .replace('{total}', totalCount);
        
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'MoiCheck Groningen',
                    text: text,
                    url: window.location.href
                });
            } catch (err) {
                console.log('Share error:', err);
            }
        } else {
            navigator.clipboard.writeText(text).then(() => {
                shareBtn.textContent = t.copied;
                // Restore from the current language, not a saved label: a second
                // click or a language switch inside the 2 s would otherwise put
                // back "Copied to Clipboard!" or the old language's text (#283).
                setTimeout(() => {
                    shareBtn.textContent = UI_TRANSLATIONS[currentLang].shareMilestone;
                }, 2000);
            });
        }
    });
}

init();
