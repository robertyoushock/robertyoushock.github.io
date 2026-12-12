// 12 Days to Best Christmas — Interactive Gilded Village App

(function () {
  const STORAGE_KEY = "best_christmas_state_v2";
  const DATA = window.CHRISTMAS_DATA;

  const defaultState = {
    unlocked: false,
    onboarded: false,
    starterTree: false,
    starterRoses: false,
    starterEvee: false,
    snowmanHat: false,
    watchedMovies: [],
    completedIds: [],
    customItems: []
  };

  let state = loadState();
  let onboardMovieService = "Netflix";
  let activeMenu = {
    type: "all",
    title: "Village Directory",
    subtitle: "Search across every market, bar, outing & movie"
  };
  let freeOnly = false;
  let searchQuery = "";
  let sheetMode = "directory"; // "directory" | "stars"
  let stagedIds = new Set();
  let stagedMovies = new Set();

  // DOM References
  const screens = {
    gate: document.getElementById("screen-gate"),
    onboard: document.getElementById("screen-onboard"),
    map: document.getElementById("screen-map")
  };

  const gateForm = document.getElementById("gate-form");
  const gateInput = document.getElementById("gate-input");
  const gateFeedback = document.getElementById("gate-feedback");
  const gateHintBtn = document.getElementById("gate-hint-btn");

  const onboardTree = document.getElementById("onboard-tree");
  const onboardRoses = document.getElementById("onboard-roses");
  const onboardEvee = document.getElementById("onboard-evee");
  const onboardLiveTally = document.getElementById("onboard-live-tally");
  const onboardServiceTabs = document.getElementById("onboard-service-tabs");
  const onboardMoviesGrid = document.getElementById("onboard-movies-grid");
  const onboardMovieInput = document.getElementById("onboard-movie-input");
  const onboardMovieAdd = document.getElementById("onboard-movie-add");
  const onboardFinishBtn = document.getElementById("onboard-finish-btn");
  const onboardFinishLabel = document.getElementById("onboard-finish-label");

  const hudStarCount = document.getElementById("hud-star-count");
  const openStarsBtn = document.getElementById("open-stars-btn");
  const mapPinsLayer = document.getElementById("map-pins-layer");
  const openSearchBtn = document.getElementById("open-search-btn");
  const crewOnMap = document.getElementById("crew-on-map");
  const villageToast = document.getElementById("village-toast");

  const sheetBackdrop = document.getElementById("sheet-backdrop");
  const bottomSheet = document.getElementById("bottom-sheet");
  const sheetTitle = document.getElementById("sheet-title");
  const sheetSubtitle = document.getElementById("sheet-subtitle");
  const sheetControls = document.getElementById("sheet-controls");
  const sheetBody = document.getElementById("sheet-body");
  const sheetCloseBtn = document.getElementById("sheet-close-btn");
  const sheetConfirmBar = document.getElementById("sheet-confirm-bar");
  const sheetConfirmBtn = document.getElementById("sheet-confirm-btn");

  const tophatEl = document.getElementById("draggable-tophat");
  const snowmanTarget = document.getElementById("snowman-target");
  const mapStage = document.getElementById("map-stage");
  const theaterMarquee = document.getElementById("theater-marquee");
  const theaterCountdownText = document.getElementById("theater-countdown-text");

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getAllItems() {
    return [...DATA.items, ...state.customItems];
  }

  function getAllMovies() {
    const known = DATA.movies.map((m) => m.title);
    const custom = state.watchedMovies
      .filter((t) => !known.includes(t))
      .map((t) => ({ title: t, service: "Custom" }));
    return [...DATA.movies, ...custom];
  }

  function getTotalStars() {
    let stars = 0;
    if (state.starterTree) stars += 3;
    if (state.starterEvee) stars += 1;
    if (state.snowmanHat) stars += 3;
    stars += state.watchedMovies.length;
    const allItems = getAllItems();
    for (const id of state.completedIds) {
      const found = allItems.find((item) => item.id === id);
      if (found) stars += found.stars;
    }
    return stars;
  }

  function getChristmasCountdownText() {
    const now = new Date();
    let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
    if (now > target) target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
    const diffMs = target - now;
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = String(Math.floor((diffMs / (1000 * 60 * 60)) % 24)).padStart(2, "0");
    const mins = String(Math.floor((diffMs / (1000 * 60)) % 60)).padStart(2, "0");
    const secs = String(Math.floor((diffMs / 1000) % 60)).padStart(2, "0");
    if (days === 0 && hours === "00" && mins === "00") return "Christmas Day";
    return `${days}d ${hours}:${mins}:${secs}`;
  }

  function updateTheaterMarquee() {
    if (theaterCountdownText) {
      theaterCountdownText.textContent = getChristmasCountdownText();
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    villageToast.textContent = msg;
    villageToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      villageToast.hidden = true;
    }, 3200);
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.hidden = key !== name;
    });
    if (name === "onboard") renderOnboarding();
    if (name === "map") renderMap();
  }

  // ---------------- GATE PUZZLE ----------------
  gateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = gateInput.value.trim().toLowerCase();
    if (!val) {
      gateFeedback.textContent = "Type a flower name to try the lock.";
      return;
    }
    const matched = DATA.gateAnswers.some((ans) => val === ans || val.includes("rose"));
    if (matched) {
      state.unlocked = true;
      saveState();
      gateFeedback.textContent = "";
      showScreen(state.onboarded ? "map" : "onboard");
    } else {
      gateFeedback.textContent = "Not quite — think of our first-date bar!";
      gateInput.focus();
    }
  });

  gateHintBtn.addEventListener("click", () => {
    gateFeedback.textContent = "Hint: Run for the _____ (our go-to holiday spot).";
  });

  // ---------------- WHIMSICAL ONBOARDING ----------------
  function renderOnboarding() {
    onboardTree.setAttribute("aria-pressed", String(state.starterTree));
    onboardRoses.setAttribute("aria-pressed", String(state.starterRoses));
    onboardEvee.setAttribute("aria-pressed", String(state.starterEvee));

    const services = ["Netflix", "HBO Max", "Disney+", "Prime Video", "All"];
    onboardServiceTabs.innerHTML = "";
    services.forEach((svc) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `filter-pill ${onboardMovieService === svc ? "active" : ""}`;
      pill.textContent = svc;
      pill.addEventListener("click", () => {
        onboardMovieService = svc;
        renderOnboarding();
      });
      onboardServiceTabs.appendChild(pill);
    });

    const moviePool = getAllMovies().filter(
      (m) => onboardMovieService === "All" || m.service === onboardMovieService || m.service === "Custom"
    );
    onboardMoviesGrid.innerHTML = "";
    moviePool.forEach((movie) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "movie-chip";
      const active = state.watchedMovies.includes(movie.title);
      btn.setAttribute("aria-pressed", String(active));
      btn.textContent = movie.title;
      btn.addEventListener("click", () => {
        if (state.watchedMovies.includes(movie.title)) {
          state.watchedMovies = state.watchedMovies.filter((m) => m !== movie.title);
        } else {
          state.watchedMovies.push(movie.title);
        }
        saveState();
        renderOnboarding();
      });
      onboardMoviesGrid.appendChild(btn);
    });

    const previewStars =
      (state.starterTree ? 3 : 0) +
      (state.starterRoses ? 2 : 0) +
      (state.starterEvee ? 1 : 0) +
      state.watchedMovies.length;
    onboardLiveTally.textContent = `${previewStars} ${previewStars === 1 ? "Star" : "Stars"}`;
    onboardFinishLabel.textContent = `Step Into the Village (+${previewStars} Stars)`;
  }

  onboardTree.addEventListener("click", () => {
    state.starterTree = !state.starterTree;
    saveState();
    renderOnboarding();
  });

  onboardRoses.addEventListener("click", () => {
    state.starterRoses = !state.starterRoses;
    saveState();
    renderOnboarding();
  });

  onboardEvee.addEventListener("click", () => {
    state.starterEvee = !state.starterEvee;
    saveState();
    renderOnboarding();
  });

  function addOnboardingMovie() {
    const title = onboardMovieInput.value.trim();
    if (!title) return;
    if (!state.watchedMovies.includes(title)) {
      state.watchedMovies.push(title);
    }
    onboardMovieInput.value = "";
    saveState();
    renderOnboarding();
  }

  onboardMovieAdd.addEventListener("click", addOnboardingMovie);
  onboardMovieInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addOnboardingMovie();
    }
  });

  onboardFinishBtn.addEventListener("click", () => {
    if (state.starterRoses && !state.completedIds.includes("bar-roses")) {
      state.completedIds.push("bar-roses");
    }
    state.onboarded = true;
    saveState();
    showScreen("map");
  });

  // ---------------- VILLAGE MAP & PINS ----------------
  function getPinIconSvg(id) {
    const icons = {
      tree: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 5 12h4l-3 6h12l-3-6h4L12 2Z"/><path d="M12 18v4"/></svg>',
      bars: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8"/><path d="M12 11v11"/><path d="m19 3-7 8-7-8Z"/></svg>',
      markets: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h18v11H3z"/><path d="m3 9 2-5h14l2 5"/><path d="M9 20v-6h6v6"/></svg>',
      movies: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 4v16"/><path d="M17 4v16"/><path d="M2 12h20"/></svg>',
      cheer: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>'
    };
    return icons[id] || icons.cheer;
  }

  function renderMap() {
    const total = getTotalStars();
    hudStarCount.textContent = `${total} ${total === 1 ? "Star" : "Stars"}`;

    if (state.snowmanHat) {
      tophatEl.classList.add("snapped");
    }
    updateTheaterMarquee();

    mapPinsLayer.innerHTML = "";
    DATA.landmarks.forEach((lm) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", lm.shapePath);
      path.setAttribute("class", "map-hotspot-path");
      path.setAttribute("tabindex", "0");
      path.setAttribute("role", "button");
      path.setAttribute("aria-label", `${lm.label} — ${lm.menuTitle}`);
      path.addEventListener("click", () => openLocationMenu(lm));
      path.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLocationMenu(lm);
        }
      });
      mapPinsLayer.appendChild(path);
    });
  }

  // ---------------- SNOWMAN TOP HAT EASTER EGG ----------------
  function initTopHatDrag() {
    let dragging = false;

    function checkSnap(clientX, clientY) {
      const targetRect = snowmanTarget.getBoundingClientRect();
      const cx = targetRect.left + targetRect.width / 2;
      const cy = targetRect.top + targetRect.height / 2;
      return Math.hypot(clientX - cx, clientY - cy) < 52;
    }

    tophatEl.addEventListener("pointerdown", (e) => {
      if (state.snowmanHat) return;
      dragging = true;
      tophatEl.classList.add("dragging");
      tophatEl.setPointerCapture(e.pointerId);
    });

    tophatEl.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const stageRect = mapStage.getBoundingClientRect();
      const pctX = Math.max(5, Math.min(95, ((e.clientX - stageRect.left) / stageRect.width) * 100));
      const pctY = Math.max(10, Math.min(90, ((e.clientY - stageRect.top) / stageRect.height) * 100));
      tophatEl.style.left = `${pctX}%`;
      tophatEl.style.top = `${pctY}%`;
      snowmanTarget.classList.toggle("highlight", checkSnap(e.clientX, e.clientY));
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      tophatEl.classList.remove("dragging");
      snowmanTarget.classList.remove("highlight");
      if (checkSnap(e.clientX, e.clientY)) {
        state.snowmanHat = true;
        saveState();
        tophatEl.style.left = "";
        tophatEl.style.top = "";
        tophatEl.classList.add("snapped");
        renderMap();
        showToast("Frosty's Gilded Top Hat! +3 Bonus Stars");
      }
    }

    tophatEl.addEventListener("pointerup", endDrag);
    tophatEl.addEventListener("pointercancel", endDrag);
  }

  // ---------------- LOCATION MENUS & BOTTOM SHEET ----------------
  function openLocationMenu(lm) {
    sheetMode = "directory";
    stagedIds.clear();
    stagedMovies.clear();
    freeOnly = false;
    searchQuery = "";
    activeMenu = {
      type: lm.menuType,
      title: lm.menuTitle,
      subtitle: lm.menuSubtitle
    };
    renderSheet();
    sheetBackdrop.classList.add("open");
    bottomSheet.classList.add("open");
  }

  function openAllDirectory() {
    sheetMode = "directory";
    stagedIds.clear();
    stagedMovies.clear();
    freeOnly = false;
    searchQuery = "";
    activeMenu = {
      type: "all",
      title: "Village Directory",
      subtitle: "Search across every market, bar, outing & movie"
    };
    renderSheet();
    sheetBackdrop.classList.add("open");
    bottomSheet.classList.add("open");
  }

  function openStarsSheet() {
    sheetMode = "stars";
    stagedIds.clear();
    stagedMovies.clear();
    renderSheet();
    sheetBackdrop.classList.add("open");
    bottomSheet.classList.add("open");
  }

  function closeSheet() {
    stagedIds.clear();
    stagedMovies.clear();
    sheetBackdrop.classList.remove("open");
    bottomSheet.classList.remove("open");
  }

  sheetCloseBtn.addEventListener("click", closeSheet);
  sheetBackdrop.addEventListener("click", closeSheet);
  openSearchBtn.addEventListener("click", openAllDirectory);
  openStarsBtn.addEventListener("click", openStarsSheet);
  crewOnMap.addEventListener("click", openStarsSheet);
  if (theaterMarquee) {
    theaterMarquee.addEventListener("click", () => {
      const moviesLm = DATA.landmarks.find((l) => l.id === "movies");
      if (moviesLm) openLocationMenu(moviesLm);
    });
  }

  function updateConfirmBar() {
    const count = stagedIds.size + stagedMovies.size;
    if (sheetMode !== "directory" || count === 0) {
      sheetConfirmBar.hidden = true;
      return;
    }

    const allItems = getAllItems();
    let starsDelta = 0;
    stagedIds.forEach((id) => {
      const item = allItems.find((i) => i.id === id);
      if (item && !state.completedIds.includes(id)) starsDelta += item.stars;
    });
    stagedMovies.forEach((title) => {
      if (!state.watchedMovies.includes(title)) starsDelta += 1;
    });

    const nounMap = {
      bars: count === 1 ? "Bar" : "Bars",
      markets: count === 1 ? "Market" : "Markets",
      movies: count === 1 ? "Movie" : "Movies",
      parlor: count === 1 ? "Tradition" : "Traditions",
      outings: count === 1 ? "Outing" : "Outings",
      all: count === 1 ? "Spot" : "Spots"
    };
    const noun = nounMap[activeMenu.type] || "Picks";
    const starText = starsDelta > 0 ? ` (+${starsDelta} Stars)` : "";
    sheetConfirmBtn.textContent = `Confirm ${count} ${noun}${starText}`;
    sheetConfirmBar.hidden = false;
  }

  sheetConfirmBtn.addEventListener("click", () => {
    const count = stagedIds.size + stagedMovies.size;
    if (count === 0) return;

    stagedIds.forEach((id) => {
      if (state.completedIds.includes(id)) {
        state.completedIds = state.completedIds.filter((x) => x !== id);
      } else {
        state.completedIds.push(id);
      }
    });

    stagedMovies.forEach((title) => {
      if (state.watchedMovies.includes(title)) {
        state.watchedMovies = state.watchedMovies.filter((m) => m !== title);
      } else {
        state.watchedMovies.push(title);
      }
    });

    stagedIds.clear();
    stagedMovies.clear();
    saveState();
    renderMap();
    closeSheet();
    showToast(`Confirmed ${count} ${count === 1 ? "pick" : "picks"} in your holiday ledger!`);
  });

  function renderSheet() {
    if (sheetMode === "stars") {
      renderStarsSheet();
      return;
    }

    sheetTitle.textContent = activeMenu.title;
    sheetSubtitle.textContent = activeMenu.subtitle;

    const placeholderMap = {
      movies: "Search Movies (title or service)...",
      bars: "Search Pop-Up Bars...",
      markets: "Search Markets...",
      parlor: "Search Our Tree & Home...",
      outings: "Search Outings & Cheer...",
      all: "Search the village directory..."
    };
    const searchPlaceholder = placeholderMap[activeMenu.type] || "Search...";

    const showFreeToggle = activeMenu.type !== "movies" && activeMenu.type !== "parlor";
    sheetControls.innerHTML = `
      <div class="inline-add-row">
        <input
          type="search"
          id="sheet-search-input"
          class="input-field"
          placeholder="${searchPlaceholder}"
          value="${escapeHtml(searchQuery)}"
        />
        ${
          showFreeToggle
            ? `<button type="button" class="filter-pill ${freeOnly ? "active" : ""}" id="sheet-free-toggle">${activeMenu.type === "bars" ? "No Cover" : "Free Only"}</button>`
            : ""
        }
      </div>
    `;

    const searchEl = document.getElementById("sheet-search-input");
    searchEl.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderDirectoryRows();
    });

    const freeBtn = document.getElementById("sheet-free-toggle");
    if (freeBtn) {
      freeBtn.addEventListener("click", () => {
        freeOnly = !freeOnly;
        renderSheet();
      });
    }

    renderDirectoryRows();
    updateConfirmBar();
  }

  function itemMatchesMenu(item) {
    if (activeMenu.type === "all") return true;
    if (activeMenu.type === "bars") return item.category === "bars";
    if (activeMenu.type === "markets") return item.category === "markets";
    if (activeMenu.type === "parlor") {
      return (
        item.category === "quests" &&
        ["Home", "Kitchen", "Neighborhood", "Anywhere"].includes(item.neighborhood)
      );
    }
    if (activeMenu.type === "outings") {
      return (
        item.category === "quests" &&
        !["Home", "Kitchen", "Neighborhood", "Anywhere"].includes(item.neighborhood)
      );
    }
    return false;
  }

  function renderDirectoryRows() {
    sheetBody.innerHTML = "";
    const q = searchQuery.trim().toLowerCase();

    if (activeMenu.type === "movies") {
      renderMoviesSection(q);
      updateConfirmBar();
      return;
    }

    const items = getAllItems().filter((item) => {
      if (!itemMatchesMenu(item)) return false;
      const costMatch = !freeOnly || item.cost !== "ticketed";
      const costLabel =
        item.cost === "ticketed"
          ? "ticketed"
          : item.category === "bars"
            ? "no cover free"
            : "free";
      const textMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.neighborhood.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q) ||
        costLabel.includes(q);
      return costMatch && textMatch;
    });

    if (items.length === 0) {
      sheetBody.innerHTML = `<p class="empty-state">No spots match "${escapeHtml(searchQuery)}". Add a custom one below!</p>`;
    } else {
      items.forEach((item) => {
        const isDone = state.completedIds.includes(item.id);
        const isStaged = stagedIds.has(item.id);
        const isTicketed = item.cost === "ticketed";
        const costText = isTicketed
          ? "Ticketed"
          : item.category === "bars"
            ? "No Cover"
            : "Free";

        let btnText = "Select";
        let btnClass = "";
        if (isStaged && !isDone) {
          btnText = "Selected";
          btnClass = "staged";
        } else if (isStaged && isDone) {
          btnText = "Removing...";
          btnClass = "staged";
        } else if (isDone) {
          btnText = "Completed";
          btnClass = "checked";
        }

        const row = document.createElement("article");
        row.className = `spot-row ${isDone ? "done" : ""}`;
        row.innerHTML = `
          <div class="spot-top">
            <div>
              <h3 class="spot-name">${escapeHtml(item.title)}</h3>
              <p class="spot-meta">${escapeHtml(item.neighborhood)} — ${escapeHtml(item.note)}</p>
            </div>
            <div class="spot-badges">
              <span class="star-pill tabular">+${item.stars} Stars</span>
              <span class="cost-pill ${isTicketed ? "cost-ticketed" : "cost-free"}">${costText}</span>
            </div>
          </div>
          <div class="spot-actions">
            <div>
              ${item.mapsUrl ? `<a class="spot-link" href="${escapeHtml(item.mapsUrl)}" target="_blank" rel="noopener">Directions</a>` : ""}
              ${item.tiktokUrl ? `<a class="spot-link" href="${escapeHtml(item.tiktokUrl)}" target="_blank" rel="noopener" style="margin-left:10px;">TikTok</a>` : ""}
            </div>
            <button type="button" class="btn-check ${btnClass}">${btnText}</button>
          </div>
        `;
        row.querySelector(".btn-check").addEventListener("click", () => {
          if (stagedIds.has(item.id)) {
            stagedIds.delete(item.id);
          } else {
            stagedIds.add(item.id);
          }
          renderDirectoryRows();
          updateConfirmBar();
        });
        sheetBody.appendChild(row);
      });
    }

    // Add custom spot form at bottom
    const defaultCat =
      activeMenu.type === "bars"
        ? "bars"
        : activeMenu.type === "markets"
          ? "markets"
          : "quests";
    const addBox = document.createElement("form");
    addBox.className = "spot-row";
    addBox.innerHTML = `
      <h3 class="spot-name">Add a Custom Spot or Quest</h3>
      <input type="text" id="new-spot-title" class="input-field" placeholder="Name (e.g. Snowdrift Pop-Up)" required />
      <input type="text" id="new-spot-hood" class="input-field" placeholder="Neighborhood or note" />
      <div class="inline-add-row">
        <select id="new-spot-cat" class="input-field">
          <option value="bars" ${defaultCat === "bars" ? "selected" : ""}>Pop-Up Bar</option>
          <option value="markets" ${defaultCat === "markets" ? "selected" : ""}>Christmas Market</option>
          <option value="quests" ${defaultCat === "quests" ? "selected" : ""}>Outing / Quest</option>
        </select>
        <button type="submit" class="btn-primary" style="flex-shrink:0;">Add</button>
      </div>
    `;
    addBox.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("new-spot-title").value.trim();
      if (!title) return;
      const hood = document.getElementById("new-spot-hood").value.trim() || "Denver";
      const cat = document.getElementById("new-spot-cat").value;
      state.customItems.push({
        id: `custom-${Date.now()}`,
        category: cat,
        title,
        neighborhood: hood,
        note: "Added by us",
        cost: "free",
        stars: 2,
        mapsUrl: `https://maps.apple.com/?q=${encodeURIComponent(title + " " + hood)}`,
        tiktokUrl: ""
      });
      saveState();
      renderDirectoryRows();
    });
    sheetBody.appendChild(addBox);
  }

  function renderMoviesSection(q) {
    const moviePool = getAllMovies().filter(
      (m) =>
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.service.toLowerCase().includes(q)
    );

    const addRow = document.createElement("form");
    addRow.className = "inline-add-row";
    addRow.innerHTML = `
      <input type="text" id="sheet-movie-input" class="input-field" placeholder="Log another Christmas movie..." />
      <button type="submit" class="btn-primary" style="flex-shrink:0;">Log (+1)</button>
    `;
    addRow.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("sheet-movie-input").value.trim();
      if (!title) return;
      if (!state.watchedMovies.includes(title)) state.watchedMovies.push(title);
      saveState();
      renderMap();
      renderMoviesSection(searchQuery.trim().toLowerCase());
    });
    sheetBody.appendChild(addRow);

    moviePool.forEach((movie) => {
      const watched = state.watchedMovies.includes(movie.title);
      const isStaged = stagedMovies.has(movie.title);
      const activeVisual = isStaged ? !watched : watched;

      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "check-tile";
      tile.setAttribute("aria-pressed", String(activeVisual));
      tile.innerHTML = `
        <span class="check-tile-text">
          <span class="check-tile-title">${escapeHtml(movie.title)}</span>
          <span class="check-tile-meta">${escapeHtml(movie.service)} · ${
            isStaged ? (watched ? "Removing on confirm" : "Selected — tap Confirm below") : watched ? "Watched together" : "Tap to select"
          }</span>
        </span>
        <span class="star-pill tabular">+1 Star</span>
      `;
      tile.addEventListener("click", () => {
        if (stagedMovies.has(movie.title)) {
          stagedMovies.delete(movie.title);
        } else {
          stagedMovies.add(movie.title);
        }
        renderMoviesSection(searchQuery.trim().toLowerCase());
        updateConfirmBar();
      });
      sheetBody.appendChild(tile);
    });
  }

  function renderStarsSheet() {
    const total = getTotalStars();
    sheetTitle.textContent = "Our Gilded Ledger";
    sheetSubtitle.textContent = "Robert, Alex & Evee — Pure Co-op";
    sheetControls.innerHTML = "";
    sheetConfirmBar.hidden = true;
    sheetBody.innerHTML = `
      <div class="meter-box">
        <div class="meter-top">
          <span>Christmas Stars Collected</span>
          <span class="meter-count tabular">${total}</span>
        </div>
      </div>
      <div class="spot-row">
        <h3 class="spot-name">Season Breakdown</h3>
        <p class="spot-meta">Tree starter: ${state.starterTree ? "3 Stars" : "0 Stars"}</p>
        <p class="spot-meta">Evee winter-ready starter: ${state.starterEvee ? "1 Star" : "0 Stars"}</p>
        <p class="spot-meta">Movies watched: ${state.watchedMovies.length} (${state.watchedMovies.length} Stars)</p>
        <p class="spot-meta">Spots &amp; outings completed: ${state.completedIds.length}</p>
        <p class="spot-meta">Snowman's Gilded Top Hat: ${state.snowmanHat ? "Found! (+3 Stars)" : "Still hidden in the village..."}</p>
      </div>
      <div class="spot-row">
        <button type="button" class="btn-secondary" id="reset-stars-btn" style="width:100%;">Reset All Stars &amp; Progress</button>
      </div>
    `;

    const resetBtn = document.getElementById("reset-stars-btn");
    let armed = false;
    resetBtn.addEventListener("click", () => {
      if (!armed) {
        armed = true;
        resetBtn.textContent = "Tap Again to Confirm Reset";
        return;
      }
      state = { ...defaultState };
      saveState();
      closeSheet();
      tophatEl.classList.remove("snapped");
      gateInput.value = "";
      gateFeedback.textContent = "";
      showScreen("gate");
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  // ---------------- SUBTLE SNOWFALL ----------------
  function initSnow() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.getElementById("snow-canvas");
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    const flakes = Array.from({ length: 34 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 2,
      s: 0.25 + Math.random() * 0.45
    }));

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);

    function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
      for (const f of flakes) {
        f.y += (f.s / h) * 2.2;
        if (f.y > 1) {
          f.y = -0.02;
          f.x = Math.random();
        }
        ctx.beginPath();
        ctx.arc(f.x * w, f.y * h, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // Shared Cobblestone Path Graph (every edge stays strictly on stone paths of 756x1344)
  const COBBLE_GRAPH = [
    { x: 49, y: 95, adj: [1] },          // 0: Below Golden Gates
    { x: 49, y: 86, adj: [0, 2] },       // 1: Inside Golden Gates
    { x: 48, y: 76, adj: [1, 3, 11] },   // 2: Lower junction
    { x: 37, y: 72, adj: [2, 4] },       // 3: Pond SW curve
    { x: 31, y: 63, adj: [3, 5] },       // 4: Pond W curve
    { x: 31, y: 53, adj: [4, 6, 13] },   // 5: Saloon plaza
    { x: 41, y: 54, adj: [5, 7] },       // 6: Square SW
    { x: 57, y: 54, adj: [6, 8] },       // 7: Square SE
    { x: 64, y: 52, adj: [7, 9, 12] },   // 8: Markets plaza
    { x: 80, y: 62, adj: [8, 10] },      // 9: Pond E curve
    { x: 77, y: 69, adj: [9, 11] },      // 10: Pond SE curve
    { x: 63, y: 73, adj: [2, 10] },      // 11: Pond S curve
    { x: 61, y: 45, adj: [8, 13, 14] },  // 12: Square NE
    { x: 39, y: 44, adj: [5, 12, 14] },  // 13: Square NW
    { x: 41, y: 35, adj: [12, 13, 15] }, // 14: Theater path
    { x: 51, y: 28, adj: [14] }          // 15: Upper fork
  ];

  // ---------------- RANDOM CREW WANDERING ON COBBLESTONE ----------------
  function initCrewWander() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let currentIdx = 6;

    function moveCrew() {
      if (screens.map.hidden) return;
      const neighbors = COBBLE_GRAPH[currentIdx].adj;
      const nextIdx = neighbors[Math.floor(Math.random() * neighbors.length)];
      currentIdx = nextIdx;
      const pt = COBBLE_GRAPH[currentIdx];
      crewOnMap.style.left = `${pt.x}%`;
      crewOnMap.style.top = `${pt.y}%`;
    }
    setInterval(moveCrew, 3600);
  }

  // ---------------- 20 ANIMATED 2D VILLAGERS & SKATERS ----------------
  function initVillagers() {
    const layer = document.getElementById("village-life-layer");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const skins = ["#f4c7a6", "#f6ccb0", "#e0ab89", "#c98e6b"];
    const coats = ["#274838", "#a8323a", "#3a5a78", "#5c4033", "#7a262c", "#1b3428"];
    const hats = ["#a8323a", "#d99b26", "#1b3428", "#4a3728", "#3a5a78"];
    const scarves = ["#faf5ea", "#d99b26", "#a8323a", "#e3ece4"];

    const pondSpots = [
      { x: 46, y: 66, adj: [1, 4] },
      { x: 54, y: 62, adj: [0, 2] },
      { x: 68, y: 62, adj: [1, 3] },
      { x: 73, y: 65, adj: [2, 4] },
      { x: 61, y: 68, adj: [0, 3] }
    ];

    const npcs = [];
    for (let i = 0; i < 20; i++) {
      const isSkater = i < 4;
      const graph = isSkater ? pondSpots : COBBLE_GRAPH;
      const startIdx = i % graph.length;
      const start = graph[startIdx];
      const el = document.createElement("div");
      el.className = "npc-sprite";
      el.style.left = `${start.x}%`;
      el.style.top = `${start.y}%`;
      const skin = skins[i % skins.length];
      const coat = coats[i % coats.length];
      const hat = hats[(i * 2) % hats.length];
      const scarf = scarves[(i * 3) % scarves.length];

      el.innerHTML = `
        <svg width="18" height="26" viewBox="0 0 20 28" fill="none">
          <circle cx="10" cy="7" r="4.4" fill="${skin}" stroke="#1e241f" stroke-width="1.2"/>
          <path d="M5.5 6.5C5.5 3 14.5 3 14.5 6.5Z" fill="${hat}"/>
          <path d="M6 12H14L15 22H5L6 12Z" fill="${coat}" stroke="#1e241f" stroke-width="1.1"/>
          <rect x="7" y="11.5" width="6" height="2.4" rx="1" fill="${scarf}"/>
        </svg>
      `;
      layer.appendChild(el);
      npcs.push({ el, graph, idx: startIdx });
    }

    if (reduced) return;
    setInterval(() => {
      if (screens.map.hidden) return;
      npcs.forEach((npc) => {
        const neighbors = npc.graph[npc.idx].adj;
        const nextIdx = neighbors[Math.floor(Math.random() * neighbors.length)];
        npc.idx = nextIdx;
        const pt = npc.graph[nextIdx];
        npc.el.style.left = `${pt.x}%`;
        npc.el.style.top = `${pt.y}%`;
      });
    }, 3600);
  }

  // Boot
  initSnow();
  initTopHatDrag();
  initVillagers();
  initCrewWander();
  setInterval(updateTheaterMarquee, 1000);
  if (!state.unlocked) {
    showScreen("gate");
  } else if (!state.onboarded) {
    showScreen("onboard");
  } else {
    showScreen("map");
  }
})();
