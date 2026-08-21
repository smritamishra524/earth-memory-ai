/**
 * EARTH MEMORY NETWORK - AI REPORT GENERATOR & PDF EXPORT
 * Compiles location telemetry, historical satellite trends, health score,
 * predictions, and repair lab recommendations into printable PDF reports.
 */

window.EarthReports = {
    generateReport: function (locationData) {
        const loc = locationData || window.currentLocationData || window.EarthData.locations["amazon"];
        const paper = document.getElementById("printable-report-paper");
        if (!paper) return;

        const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

        paper.innerHTML = `
            <div class="report-paper">
                <div class="report-header-banner" style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #10b981; padding-bottom:16px; margin-bottom:24px;">
                    <div>
                        <h1 style="font-family:'Outfit',sans-serif; font-size:1.8rem; font-weight:800; color:#10b981; margin:0;">EARTH MEMORY NETWORK</h1>
                        <p style="font-size:0.8rem; color:#94a3b8; margin:2px 0 0 0;">AI ENVIRONMENTAL INTELLIGENCE EXECUTIVE DOSSIER</p>
                    </div>
                    <div style="text-align:right;">
                        <span style="font-size:0.75rem; color:#64748b; display:block;">REPORT ID: EMN-${Math.floor(100000 + Math.random() * 900000)}</span>
                        <span style="font-size:0.75rem; color:#94a3b8; font-weight:600;">Date: ${dateStr}</span>
                    </div>
                </div>

                <div style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.1); border-radius:12px; padding:20px; margin-bottom:24px;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div>
                            <span style="font-size:0.75rem; color:#10b981; font-weight:700; text-transform:uppercase;">Target Telemetry Zone</span>
                            <h2 style="font-family:'Outfit',sans-serif; font-size:1.8rem; font-weight:800; color:#ffffff; margin:4px 0;">${loc.name}</h2>
                            <p style="font-size:0.88rem; color:#94a3b8; margin:0;">${loc.country} • Coordinates: ${loc.coords} • ${loc.ecosystem}</p>
                        </div>
                        <div style="text-align:center; background:rgba(16,185,129,0.12); border:1px solid rgba(16,185,129,0.3); padding:12px 20px; border-radius:12px;">
                            <span style="font-size:0.7rem; color:#94a3b8; display:block; text-transform:uppercase;">Health Score</span>
                            <span style="font-family:'Outfit',sans-serif; font-size:2.2rem; font-weight:800; color:#10b981; line-height:1;">${loc.healthScore}/100</span>
                            <span style="font-size:0.72rem; color:#fb923c; font-weight:700; display:block; margin-top:2px;">${loc.status}</span>
                        </div>
                    </div>
                </div>

                <div style="margin-bottom:24px;">
                    <h3 style="font-family:'Outfit',sans-serif; font-size:1.1rem; color:#38bdf8; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:6px; margin-bottom:12px;">Executive Environmental Summary</h3>
                    <p style="font-size:0.92rem; color:#e2e8f0; line-height:1.6;">${loc.summary}</p>
                </div>

                <div style="margin-bottom:24px;">
                    <h3 style="font-family:'Outfit',sans-serif; font-size:1.1rem; color:#38bdf8; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:6px; margin-bottom:12px;">Environmental Indicator Matrix</h3>
                    <table style="width:100%; border-collapse:collapse; font-size:0.85rem; color:#cbd5e1;">
                        <thead>
                            <tr style="background:rgba(255,255,255,0.05); text-align:left;">
                                <th style="padding:8px 12px; border-bottom:1px solid rgba(255,255,255,0.1);">Indicator</th>
                                <th style="padding:8px 12px; border-bottom:1px solid rgba(255,255,255,0.1);">Value</th>
                                <th style="padding:8px 12px; border-bottom:1px solid rgba(255,255,255,0.1);">30-Yr Delta</th>
                                <th style="padding:8px 12px; border-bottom:1px solid rgba(255,255,255,0.1);">AI Insight</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td style="padding:8px 12px; border-bottom:1px solid rgba(255,255,255,0.05);">Forest Cover</td><td style="padding:8px 12px; font-weight:700; color:#34d399;">${loc.metrics.forestCover.val}</td><td style="padding:8px 12px; color:#f87171;">${loc.metrics.forestCover.change}</td><td style="padding:8px 12px;">${loc.metrics.forestCover.insight}</td></tr>
                            <tr><td style="padding:8px 12px; border-bottom:1px solid rgba(255,255,255,0.05);">Urban Expansion</td><td style="padding:8px 12px; font-weight:700; color:#fb923c;">${loc.metrics.urbanGrowth.val}</td><td style="padding:8px 12px; color:#fb923c;">${loc.metrics.urbanGrowth.change}</td><td style="padding:8px 12px;">${loc.metrics.urbanGrowth.insight}</td></tr>
                            <tr><td style="padding:8px 12px; border-bottom:1px solid rgba(255,255,255,0.05);">Temperature Anomaly</td><td style="padding:8px 12px; font-weight:700; color:#f87171;">${loc.metrics.temperature.val}</td><td style="padding:8px 12px; color:#f87171;">${loc.metrics.temperature.change}</td><td style="padding:8px 12px;">${loc.metrics.temperature.insight}</td></tr>
                            <tr><td style="padding:8px 12px; border-bottom:1px solid rgba(255,255,255,0.05);">Air Quality (AQI)</td><td style="padding:8px 12px; font-weight:700; color:#38bdf8;">${loc.metrics.airQuality.val}</td><td style="padding:8px 12px;">${loc.metrics.airQuality.change}</td><td style="padding:8px 12px;">${loc.metrics.airQuality.insight}</td></tr>
                            <tr><td style="padding:8px 12px; border-bottom:1px solid rgba(255,255,255,0.05);">Flood Vulnerability</td><td style="padding:8px 12px; font-weight:700; color:#f87171;">${loc.metrics.floodRisk.val}</td><td style="padding:8px 12px; color:#f87171;">${loc.metrics.floodRisk.change}</td><td style="padding:8px 12px;">${loc.metrics.floodRisk.insight}</td></tr>
                        </tbody>
                    </table>
                </div>

                <div style="margin-bottom:24px;">
                    <h3 style="font-family:'Outfit',sans-serif; font-size:1.1rem; color:#38bdf8; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:6px; margin-bottom:12px;">🌱 Earth Repair Lab Policy Recommendations</h3>
                    <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(16,185,129,0.25); border-radius:10px; padding:16px; font-size:0.88rem; color:#e2e8f0;">
                        1. Target <strong>+${loc.repairDefaults.trees.toLocaleString()} hectares</strong> of reforested canopy corridors.<br>
                        2. Establish <strong>+${loc.repairDefaults.wetlands.toLocaleString()} hectares</strong> of coastal wetland buffers.<br>
                        3. Mandate <strong>-${loc.repairDefaults.industrial}%</strong> industrial emission cuts and <strong>${loc.repairDefaults.renewable}%</strong> renewable grid integration.
                    </div>
                </div>

                <div style="border-top:1px solid rgba(255,255,255,0.1); padding-top:16px; display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:#64748b;">
                    <span>Generated by Earth Memory Network AI Engine</span>
                    <span>Confidential Environmental Assessment</span>
                </div>
            </div>
        `;

        const modal = document.getElementById("report-modal");
        if (modal) modal.classList.remove("hidden");
    },

    printReport: function () {
        window.print();
    }
};

window.generateReportForCurrentLocation = function () {
    window.EarthReports.generateReport();
};
window.closeReportModal = function () {
    const modal = document.getElementById("report-modal");
    if (modal) modal.classList.add("hidden");
};
window.printReport = function () {
    window.EarthReports.printReport();
};
