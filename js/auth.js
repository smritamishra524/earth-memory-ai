/**
 * EARTH MEMORY NETWORK - AUTHENTICATION & USER PROFILE ENGINE
 * Handles Google Login, Email Login, Guest Mode, User Profile Drawer,
 * saved reports, bookmarks, and search history persistence.
 */

window.EarthAuth = {
    currentUser: null,
    savedReports: [],
    bookmarks: [],
    searchHistory: [],

    init: function () {
        this.loadStorage();
        this.updateNavAuthStatus();
    },

    loadStorage: function () {
        try {
            const userStr = localStorage.getItem("emn_user");
            if (userStr) this.currentUser = JSON.parse(userStr);

            const reportsStr = localStorage.getItem("emn_reports");
            if (reportsStr) this.savedReports = JSON.parse(reportsStr);

            const bmkStr = localStorage.getItem("emn_bookmarks");
            if (bmkStr) this.bookmarks = JSON.parse(bmkStr);

            const histStr = localStorage.getItem("emn_history");
            if (histStr) this.searchHistory = JSON.parse(histStr);
        } catch (e) {
            console.error("Failed loading auth storage:", e);
        }
    },

    saveStorage: function () {
        try {
            if (this.currentUser) localStorage.setItem("emn_user", JSON.stringify(this.currentUser));
            else localStorage.removeItem("emn_user");

            localStorage.setItem("emn_reports", JSON.stringify(this.savedReports));
            localStorage.setItem("emn_bookmarks", JSON.stringify(this.bookmarks));
            localStorage.setItem("emn_history", JSON.stringify(this.searchHistory));
        } catch (e) {
            console.error("Failed saving auth storage:", e);
        }
    },

    loginWithGoogle: function () {
        this.currentUser = {
            name: "Dr. Alex Vance",
            email: "alex.vance@earthmemory.org",
            role: "Climate Researcher",
            provider: "Google",
            avatar: "user"
        };
        this.saveStorage();
        this.updateNavAuthStatus();
        this.closeAuthModal();
        if (window.showToast) window.showToast("Signed in successfully via Google!");
    },

    loginWithEmail: function (email, pass) {
        const namePart = email.split("@")[0];
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);

        this.currentUser = {
            name: `${formattedName}`,
            email: email,
            role: "Environmental Analyst",
            provider: "Email",
            avatar: "user"
        };
        this.saveStorage();
        this.updateNavAuthStatus();
        this.closeAuthModal();
        if (window.showToast) window.showToast(`Welcome back, ${this.currentUser.name}!`);
    },

    continueAsGuest: function () {
        this.currentUser = {
            name: "Guest Explorer",
            email: "guest@earthmemory.org",
            role: "Guest Mode",
            provider: "Guest",
            avatar: "user"
        };
        this.saveStorage();
        this.updateNavAuthStatus();
        this.closeAuthModal();
        if (window.showToast) window.showToast("Continuing in Guest Explorer Mode.");
    },

    logout: function () {
        this.currentUser = null;
        this.saveStorage();
        this.updateNavAuthStatus();
        this.closeProfileModal();
        if (window.showToast) window.showToast("Logged out successfully.");
    },

    updateNavAuthStatus: function () {
        const container = document.getElementById("auth-status-container");
        if (!container) return;

        if (this.currentUser) {
            container.innerHTML = `
                <button class="glass-btn btn-sm" onclick="openProfileModal()">
                    <i data-lucide="user-check" class="icon-emerald"></i> ${this.escapeHtml(this.currentUser.name)}
                </button>
            `;
        } else {
            container.innerHTML = `
                <button class="glass-btn btn-sm login-btn" onclick="openAuthModal()">
                    <i data-lucide="user"></i> Login / Sign Up
                </button>
            `;
        }
        if (window.lucide) lucide.createIcons();
    },

    openAuthModal: function () {
        const modal = document.getElementById("auth-modal");
        if (modal) modal.classList.remove("hidden");
    },
    closeAuthModal: function () {
        const modal = document.getElementById("auth-modal");
        if (modal) modal.classList.add("hidden");
    },

    openProfileModal: function () {
        const modal = document.getElementById("profile-modal");
        if (!modal) return;
        modal.classList.remove("hidden");

        const nameEl = document.getElementById("profile-display-name");
        const emailEl = document.getElementById("profile-email-lbl");

        if (nameEl && this.currentUser) nameEl.innerText = this.currentUser.name;
        if (emailEl && this.currentUser) emailEl.innerText = `${this.currentUser.email} • ${this.currentUser.role}`;

        this.switchProfileTab("saved-reports");
    },
    closeProfileModal: function () {
        const modal = document.getElementById("profile-modal");
        if (modal) modal.classList.add("hidden");
    },

    switchProfileTab: function (tabKey) {
        const contentArea = document.getElementById("profile-tab-content");
        if (!contentArea) return;

        const tabs = document.querySelectorAll(".ptab");
        tabs.forEach(t => t.classList.remove("active"));

        if (tabKey === "saved-reports") {
            contentArea.innerHTML = `
                <div style="display:flex; flex-direction:column; gap:12px;">
                    <h4 style="font-family:'Outfit',sans-serif;">Saved Reports (${this.savedReports.length})</h4>
                    ${this.savedReports.length === 0 ? '<p style="color:#64748b; font-size:0.9rem;">No reports saved yet. Click "Export Report" on any location to save.</p>' : ''}
                    ${this.savedReports.map(r => `
                        <div class="glass-card" style="padding:14px; display:flex; justify-content:space-between; align-items:center;">
                            <div>
                                <h5 style="margin:0; font-size:0.95rem;">${r.name}</h5>
                                <span style="font-size:0.75rem; color:#94a3b8;">Saved on ${r.date} • Health Score: ${r.score}/100</span>
                            </div>
                            <button class="glass-btn btn-sm" onclick="generateReportForCurrentLocation()"><i data-lucide="eye"></i> View</button>
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (tabKey === "bookmarks") {
            contentArea.innerHTML = `
                <div style="display:flex; flex-direction:column; gap:12px;">
                    <h4 style="font-family:'Outfit',sans-serif;">Bookmarked Locations</h4>
                    <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:12px;">
                        <div class="glass-card" style="padding:14px; cursor:pointer;" onclick="selectLocation('amazon'); closeProfileModal(); switchTab('dashboard');">
                            <h5 style="margin:0;">🌳 Amazon Rainforest</h5>
                            <span style="font-size:0.75rem; color:#94a3b8;">Brazil • Score 58/100</span>
                        </div>
                        <div class="glass-card" style="padding:14px; cursor:pointer;" onclick="selectLocation('delhi'); closeProfileModal(); switchTab('dashboard');">
                            <h5 style="margin:0;">🏙️ Delhi NCR</h5>
                            <span style="font-size:0.75rem; color:#94a3b8;">India • Score 36/100</span>
                        </div>
                    </div>
                </div>
            `;
        } else if (tabKey === "settings") {
            contentArea.innerHTML = `
                <div style="display:flex; flex-direction:column; gap:16px;">
                    <h4 style="font-family:'Outfit',sans-serif;">Settings & Preferences</h4>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span>Dark Theme Aesthetic</span>
                        <span class="badge badge-emerald">Enabled (Default)</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span>Language</span>
                        <select style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.2); color:white; padding:6px 12px; border-radius:8px;">
                            <option>English (US)</option>
                            <option>Spanish</option>
                            <option>French</option>
                            <option>German</option>
                        </select>
                    </div>
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <span>AI Prediction Telemetry Notifications</span>
                        <input type="checkbox" checked style="width:18px; height:18px; accent-color:#10b981;">
                    </div>
                    <hr style="border-color:rgba(255,255,255,0.1);">
                    <button class="glass-btn btn-danger" style="color:#f87171; border-color:rgba(239,68,68,0.3);" onclick="logout()"><i data-lucide="log-out"></i> Log Out</button>
                </div>
            `;
        }
        if (window.lucide) lucide.createIcons();
    },

    escapeHtml: function (str) {
        return str ? str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") : "";
    }
};

window.openAuthModal = function () { window.EarthAuth.openAuthModal(); };
window.closeAuthModal = function () { window.EarthAuth.closeAuthModal(); };
window.openProfileModal = function () { window.EarthAuth.openProfileModal(); };
window.closeProfileModal = function () { window.EarthAuth.closeProfileModal(); };
window.loginWithGoogle = function () { window.EarthAuth.loginWithGoogle(); };
window.handleEmailLogin = function (e) {
    e.preventDefault();
    const email = document.getElementById("auth-email")?.value;
    const pass = document.getElementById("auth-password")?.value;
    window.EarthAuth.loginWithEmail(email, pass);
};
window.continueAsGuest = function () { window.EarthAuth.continueAsGuest(); };
window.logout = function () { window.EarthAuth.logout(); };
window.switchProfileTab = function (key) { window.EarthAuth.switchProfileTab(key); };
