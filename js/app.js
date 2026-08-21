/**
 * EARTH MEMORY NETWORK - MAIN APPLICATION ORCHESTRATOR
 * Coordinates global tabs, search execution, location data rendering,
 * metrics grid, sparklines, predictions engine, toast notifications & demo tour.
 */

window.currentTab = "landing";
window.currentLocationData = null;

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Subsystems
    if (window.EarthAuth) window.EarthAuth.init();
    if (window.EarthGlobe) window.EarthGlobe.init();
    if (window.EarthHeatmap) window.EarthHeatmap.init();
    if (window.EarthTimeline) window.EarthTimeline.init();
    if (window.EarthRepairLab) window.EarthRepairLab.init();

    // 2. Load Default Active Location (Amazon Rainforest)
    window.selectLocation("amazon");

    // 3. Render Dashboard Components
    window.renderTrendingLocations();
    window.renderRecentSearches();
    window.renderNewsFeed();

    // 4. Attach Autocomplete Listeners to Search Inputs
    attachSearchAutocomplete("hero-search-input", "hero-search-suggestions");
    attachSearchAutocomplete("dash-search-input", null);

    // 5. Toast notification system
    window.showToast("🌍 Earth Memory Network AI Platform Ready!");
});

/**
 * Switch Active Page Tab
 */
window.switchTab = function (tabId) {
    window.currentTab = tabId;

    // Update Nav Buttons
    const navBtns = document.querySelectorAll(".nav-btn");
    navBtns.forEach(btn => {
        if (btn.getAttribute("data-tab") === tabId) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    // Update Tab Pages
    const pages = document.querySelectorAll(".tab-page");
    pages.forEach(page => {
        if (page.id === `tab-${tabId}`) {
            page.classList.add("active");
        } else {
            page.classList.remove("active");
        }
    });

    // Re-render layer canvas if entering Global Map tab
    if (tabId === "global-map" && window.EarthHeatmap) {
        setTimeout(() => window.EarthHeatmap.render(), 100);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
};

/**
 * Select active location by ID or Query
 */
window.selectLocation = function (locIdOrQuery) {
    const loc = window.EarthData.getOrGenerateLocationData(locIdOrQuery);
    window.currentLocationData = loc;

    // Save to search history
    if (window.EarthAuth) {
        if (!window.EarthAuth.searchHistory.includes(loc.name)) {
            window.EarthAuth.searchHistory.unshift(loc.name);
            if (window.EarthAuth.searchHistory.length > 8) window.EarthAuth.searchHistory.pop();
            window.EarthAuth.saveStorage();
        }
    }

    // Update Dashboard Location Master Card
    const nameEl = document.getElementById("loc-name");
    const countryEl = document.getElementById("loc-country");
    const coordsEl = document.getElementById("loc-coords");
    const taglineEl = document.getElementById("loc-tagline");
    const scoreValEl = document.getElementById("health-score-val");
    const scoreProgressRing = document.getElementById("score-ring-progress");
    const scoreBadge = document.getElementById("score-status-badge");
    const scoreSummary = document.getElementById("score-summary-text");
    const aiSynthesis = document.getElementById("ai-synthesis-text");

    if (nameEl) nameEl.innerText = loc.name;
    if (countryEl) countryEl.innerText = loc.country;
    if (coordsEl) coordsEl.innerText = loc.coords;
    if (taglineEl) taglineEl.innerText = loc.tagline;

    if (scoreValEl) scoreValEl.innerText = loc.healthScore;
    if (scoreProgressRing) {
        const circumference = 314.15;
        const offset = circumference - (loc.healthScore / 100) * circumference;
        scoreProgressRing.style.strokeDashoffset = offset;

        if (loc.healthScore >= 75) scoreProgressRing.style.stroke = "#10b981";
        else if (loc.healthScore >= 55) scoreProgressRing.style.stroke = "#f59e0b";
        else scoreProgressRing.style.stroke = "#ef4444";
    }

    if (scoreBadge) {
        scoreBadge.className = `score-status-badge ${loc.healthScore > 75 ? 'text-emerald' : (loc.healthScore > 50 ? 'text-warning' : 'text-danger')}`;
        scoreBadge.innerHTML = `<i data-lucide="${loc.healthScore > 75 ? 'shield-check' : 'alert-triangle'}"></i> ${loc.status}`;
    }

    if (scoreSummary) scoreSummary.innerText = loc.summary;
    if (aiSynthesis) aiSynthesis.innerText = `Analyzing 30-year temporal satellite array for ${loc.name}... Deforestation index change ${loc.metrics.forestCover.change}. Microclimate thermal shift logged at ${loc.metrics.temperature.val}. Immediate restoration via Earth Repair Lab recommended.`;

    // Render Metrics Cards Grid
    renderMetricsGrid(loc.metrics);

    // Update Globe Active Badge
    const globeLoc = document.getElementById("globe-active-location");
    if (globeLoc) globeLoc.innerText = `${loc.name}, ${loc.country}`;

    // Sync Repair Lab location name
    const labLocName = document.getElementById("repair-lab-loc-name");
    if (labLocName) labLocName.innerText = loc.name;

    // Sync Timeline
    if (window.EarthTimeline) window.EarthTimeline.setYear(2026);

    // Sync Predictions
    renderPredictionsForYear(2035);

    if (window.lucide) lucide.createIcons();
};

/**
 * Render Location Environmental Metrics Grid
 */
function renderMetricsGrid(metrics) {
    const grid = document.getElementById("location-metrics-grid");
    if (!grid) return;

    const cardsData = [
        { label: "Forest Cover", key: "forestCover", icon: "trees" },
        { label: "Urban Growth", key: "urbanGrowth", icon: "building-2" },
        { label: "Water Bodies", key: "waterBodies", icon: "droplets" },
        { label: "Temperature", key: "temperature", icon: "thermometer" },
        { label: "Rainfall", key: "rainfall", icon: "cloud-rain" },
        { label: "Air Quality (AQI)", key: "airQuality", icon: "wind" },
        { label: "Flood Vulnerability", key: "floodRisk", icon: "waves" },
        { label: "Biodiversity Score", key: "biodiversity", icon: "bug" }
    ];

    grid.innerHTML = cardsData.map(c => {
        const item = metrics[c.key] || { val: "N/A", change: "0%", insight: "Telemetry verified" };
        const percentVal = parseInt(item.val) || 50;

        return `
            <div class="metric-card">
                <div class="mc-header">
                    <span><i data-lucide="${c.icon}"></i> ${c.label}</span>
                    <span class="badge badge-${item.status || 'cyan'}">${item.change}</span>
                </div>
                <div class="mc-val">${item.val}</div>
                <div class="mc-progress-bar">
                    <div class="mc-progress-fill" style="width: ${Math.min(100, Math.max(5, percentVal))}%;"></div>
                </div>
                <div class="mc-insight">${item.insight}</div>
            </div>
        `;
    }).join('');

    if (window.lucide) lucide.createIcons();
}

/**
 * Render Trending Hotspots on Dashboard
 */
window.renderTrendingLocations = function () {
    const container = document.getElementById("trending-locations-list");
    if (!container) return;

    const demoLocs = window.EarthData.locations;
    container.innerHTML = Object.keys(demoLocs).map(id => {
        const loc = demoLocs[id];
        return `
            <div class="t-card" onclick="selectLocation('${id}');">
                <div class="t-info">
                    <h4>${loc.name}</h4>
                    <p>${loc.country} • Score: <strong class="${loc.healthScore > 60 ? 'text-emerald' : 'text-warning'}">${loc.healthScore}/100</strong></p>
                </div>
                <span class="badge badge-${loc.healthScore > 60 ? 'emerald' : 'warning'}">Explore</span>
            </div>
        `;
    }).join('');
};

/**
 * Render Recent Searches
 */
window.renderRecentSearches = function () {
    const container = document.getElementById("recent-searches-list");
    if (!container || !window.EarthAuth) return;

    const history = window.EarthAuth.searchHistory;
    if (history.length === 0) {
        container.innerHTML = '<span style="color:#64748b; font-size:0.8rem;">No recent searches</span>';
        return;
    }

    container.innerHTML = history.map(item => `
        <span class="recent-tag" onclick="selectLocation('${item}'); switchTab('dashboard');">${item}</span>
    `).join('');
};

window.clearRecentSearches = function () {
    if (window.EarthAuth) {
        window.EarthAuth.searchHistory = [];
        window.EarthAuth.saveStorage();
        renderRecentSearches();
    }
};

/**
 * Render Telemetry News Feed
 */
window.renderNewsFeed = function () {
    const container = document.getElementById("news-feed-container");
    if (!container) return;

    const news = window.EarthData.news;
    container.innerHTML = news.map(n => `
        <div class="news-item">
            <h5>${n.title}</h5>
            <span>${n.source} • ${n.time}</span>
        </div>
    `).join('');
};

/**
 * Search Autocomplete Binding
 */
function attachSearchAutocomplete(inputId, sugId) {
    const input = document.getElementById(inputId);
    const sug = sugId ? document.getElementById(sugId) : null;

    if (!input) return;

    input.addEventListener("input", (e) => {
        const val = e.target.value.toLowerCase().trim();
        if (!val || !sug) {
            if (sug) sug.classList.remove("active");
            return;
        }

        const keys = Object.keys(window.EarthData.locations);
        const matches = keys.filter(k => window.EarthData.locations[k].name.toLowerCase().includes(val));

        if (matches.length > 0) {
            sug.innerHTML = matches.map(m => `
                <div class="sug-item" onclick="executeSearch('${window.EarthData.locations[m].name}');">
                    <span>${window.EarthData.locations[m].name}</span>
                    <span class="badge badge-emerald">Featured</span>
                </div>
            `).join('');
            sug.classList.add("active");
        } else {
            sug.innerHTML = `
                <div class="sug-item" onclick="executeSearch('${val}');">
                    <span>Search global telemetry for "${val}"</span>
                    <span class="badge badge-cyan">AI Compute</span>
                </div>
            `;
            sug.classList.add("active");
        }
    });
}

window.executeSearchFromInput = function (inputId) {
    const input = document.getElementById(inputId);
    if (input && input.value) {
        window.executeSearch(input.value);
    }
};

window.executeSearch = function (query) {
    window.selectLocation(query);
    window.renderRecentSearches();
    window.switchTab("dashboard");

    // Close any open search suggestions
    const sugs = document.querySelectorAll(".search-suggestions");
    sugs.forEach(s => s.classList.remove("active"));
};

/**
 * Predictions Engine Display
 */
window.selectPredictionYear = function (yr) {
    const btns = document.querySelectorAll(".pred-year-btn");
    btns.forEach(b => {
        if (b.innerText.includes(yr)) b.classList.add("active");
        else b.classList.remove("active");
    });
    renderPredictionsForYear(yr);
};

window.updatePredictionsDisplay = function () {
    const activeBtn = document.querySelector(".pred-year-btn.active");
    const yr = activeBtn ? parseInt(activeBtn.innerText) : 2035;
    renderPredictionsForYear(yr);
};

function renderPredictionsForYear(yr) {
    const loc = window.currentLocationData || window.EarthData.locations["amazon"];
    const pred = loc.predictions[yr] || { score: 40, temp: "+2.5°C", forest: "50%", flood: "60%", confidence: "85%" };

    const yearVal = document.getElementById("pred-year-val");
    const confVal = document.getElementById("pred-confidence-val");
    const grid = document.getElementById("prediction-indicators-grid");

    if (yearVal) yearVal.innerText = yr;
    if (confVal) confVal.innerText = pred.confidence;

    if (grid) {
        grid.innerHTML = `
            <div class="metric-card">
                <div class="mc-header"><span>Health Score</span><span class="badge badge-warning">Simulated</span></div>
                <div class="mc-val text-warning">${pred.score}/100</div>
                <div class="mc-insight">Projected environmental score</div>
            </div>
            <div class="metric-card">
                <div class="mc-header"><span>Temp Rise</span><span class="badge badge-danger">High Alert</span></div>
                <div class="mc-val text-danger">${pred.temp}</div>
                <div class="mc-insight">Atmospheric thermal anomaly</div>
            </div>
            <div class="metric-card">
                <div class="mc-header"><span>Forest Canopy</span><span class="badge badge-warning">Decline</span></div>
                <div class="mc-val">${pred.forest}</div>
                <div class="mc-insight">Estimated canopy remaining</div>
            </div>
            <div class="metric-card">
                <div class="mc-header"><span>Flood Vulnerability</span><span class="badge badge-danger">Inundation</span></div>
                <div class="mc-val text-danger">${pred.flood}</div>
                <div class="mc-insight">Extreme weather flood risk</div>
            </div>
        `;
    }
}

/**
 * Open Repair Lab for active location
 */
window.openRepairLabForCurrentLocation = function () {
    window.switchTab("repair-lab");
    if (window.EarthRepairLab) window.EarthRepairLab.runSimulation();
};

/**
 * Interactive Guided Demo Tour
 */
window.startInteractiveDemo = function () {
    window.showToast("🚀 Starting Interactive Demo Walkthrough...");
    window.switchTab("dashboard");

    setTimeout(() => {
        window.showToast("1/4: Analyzing Amazon Rainforest Telemetry & Health Gauge...");
        window.selectLocation("amazon");
    }, 1500);

    setTimeout(() => {
        window.showToast("2/4: Launching 30-Year Satellite Timeline (1995 vs 2026)...");
        window.switchTab("timeline");
        window.setTimelineYear(1995);
    }, 4500);

    setTimeout(() => {
        window.showToast("3/4: Opening 🌱 Earth Repair Lab AI Restoration Simulator...");
        window.switchTab("repair-lab");
        window.runEarthRepairSimulation();
    }, 7500);

    setTimeout(() => {
        window.showToast("4/4: Earth Memory Network AI Assessment Complete! Explore freely.");
    }, 10500);
};

/**
 * Quick Search Modal Toggle
 */
window.toggleQuickSearchModal = function () {
    const modal = document.getElementById("quick-search-modal");
    if (modal) modal.classList.toggle("hidden");
};

/**
 * Toast Notification System
 */
window.showToast = function (msg) {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = msg;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 3500);
};
