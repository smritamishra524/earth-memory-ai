/**
 * EARTH MEMORY NETWORK - TIMELINE & COMPARE VIEW CONTROLLER
 * Handles 1995-2026 historical satellite slider, auto-play animations,
 * single vs split curtain comparison modes, and year-by-year telemetry.
 */

window.EarthTimeline = {
    currentYear: 2026,
    isPlaying: false,
    playInterval: null,
    mode: "single", // 'single' or 'compare'
    isDraggingCompare: false,

    init: function () {
        this.attachCompareEvents();
    },

    setYear: function (year) {
        this.currentYear = parseInt(year);

        // Update range slider & tick buttons UI
        const slider = document.getElementById("timeline-range-slider");
        if (slider) slider.value = this.currentYear;

        const ticks = document.querySelectorAll(".year-tick");
        ticks.forEach(tick => {
            const tickYear = parseInt(tick.innerText);
            if (tickYear === this.currentYear) {
                tick.classList.add("active");
            } else {
                tick.classList.remove("active");
            }
        });

        // Update active location imagery & explanations
        const loc = window.currentLocationData || window.EarthData.locations["amazon"];

        // Update Single View Image & HUD
        const imgEl = document.getElementById("satellite-img-display");
        const hudYear = document.getElementById("hud-year");
        const hudLoc = document.getElementById("hud-location");
        const insightYear = document.getElementById("insight-year-lbl");
        const insightText = document.getElementById("timeline-year-explanation");

        if (imgEl && loc.satelliteImages[this.currentYear]) {
            imgEl.src = loc.satelliteImages[this.currentYear];
        }
        if (hudYear) hudYear.innerText = this.currentYear;
        if (hudLoc) hudLoc.innerText = loc.name;
        if (insightYear) insightYear.innerText = this.currentYear;
        if (insightText && loc.timelineExplanations) {
            insightText.innerText = loc.timelineExplanations[this.currentYear] || `Satellite telemetry logged for year ${this.currentYear}.`;
        }
    },

    togglePlay: function () {
        const playBtn = document.getElementById("timeline-play-btn");
        if (this.isPlaying) {
            this.stopPlay();
            if (playBtn) playBtn.innerHTML = '<i data-lucide="play"></i> Play Timeline';
        } else {
            this.startPlay();
            if (playBtn) playBtn.innerHTML = '<i data-lucide="pause"></i> Pause Timeline';
        }
        if (window.lucide) lucide.createIcons();
    },

    startPlay: function () {
        const self = this;
        this.isPlaying = true;
        const years = [1995, 2000, 2005, 2010, 2015, 2020, 2026];
        let idx = years.indexOf(this.currentYear);

        this.playInterval = setInterval(() => {
            idx = (idx + 1) % years.length;
            self.setYear(years[idx]);
        }, 1800);
    },

    stopPlay: function () {
        this.isPlaying = false;
        if (this.playInterval) clearInterval(this.playInterval);
    },

    setMode: function (newMode) {
        this.mode = newMode;
        const singleBtn = document.getElementById("mode-single-btn");
        const compareBtn = document.getElementById("mode-compare-btn");
        const singleView = document.getElementById("single-timeline-view");
        const compareView = document.getElementById("compare-timeline-view");

        if (newMode === "single") {
            if (singleBtn) singleBtn.classList.add("active");
            if (compareBtn) compareBtn.classList.remove("active");
            if (singleView) singleView.classList.remove("hidden");
            if (compareView) compareView.classList.add("hidden");
        } else {
            if (singleBtn) singleBtn.classList.remove("active");
            if (compareBtn) compareBtn.classList.add("active");
            if (singleView) singleView.classList.add("hidden");
            if (compareView) compareView.classList.remove("hidden");
            this.updateCompareImages();
        }
    },

    updateCompareImages: function () {
        const loc = window.currentLocationData || window.EarthData.locations["amazon"];
        const img1995 = document.getElementById("compare-img-1995");
        const img2026 = document.getElementById("compare-img-2026");

        if (img1995) img1995.src = loc.satelliteImages[1995] || loc.satelliteImages[2000];
        if (img2026) img2026.src = loc.satelliteImages[2026] || loc.satelliteImages[2020];
    },

    attachCompareEvents: function () {
        const handle = document.getElementById("compare-handle");
        const container = document.getElementById("compare-container-box");
        const afterLayer = document.getElementById("compare-after-layer");

        if (!handle || !container || !afterLayer) return;

        const self = this;

        const updatePosition = (clientX) => {
            const rect = container.getBoundingClientRect();
            let x = clientX - rect.left;
            x = Math.max(0, Math.min(x, rect.width));
            const percentage = (x / rect.width) * 100;

            handle.style.left = `${percentage}%`;
            afterLayer.style.clipPath = `polygon(${percentage}% 0, 100% 0, 100% 100%, ${percentage}% 100%)`;
        };

        handle.addEventListener("mousedown", () => { self.isDraggingCompare = true; });
        window.addEventListener("mouseup", () => { self.isDraggingCompare = false; });
        window.addEventListener("mousemove", (e) => {
            if (self.isDraggingCompare) updatePosition(e.clientX);
        });

        container.addEventListener("click", (e) => {
            updatePosition(e.clientX);
        });
    }
};

// Global helper functions bound to HTML onclick
window.setTimelineYear = function (yr) { window.EarthTimeline.setYear(yr); };
window.onTimelineSliderChange = function (val) { window.EarthTimeline.setYear(val); };
window.togglePlayTimeline = function () { window.EarthTimeline.togglePlay(); };
window.setTimelineMode = function (mode) { window.EarthTimeline.setMode(mode); };
