/**
 * EARTH MEMORY NETWORK - 🌱 EARTH REPAIR LAB SIMULATION ENGINE
 * The hero interactive feature allowing users to model ecological policies,
 * calculate real-time environmental score recovery, render before/after charts,
 * fire celebratory confetti, and synthesize AI diagnostic explanations.
 */

window.EarthRepairLab = {
    chartInstance: null,

    init: function () {
        this.initChart();
        this.updateSliderLabels();
    },

    updateSliderLabels: function () {
        const trees = document.getElementById("slider-trees")?.value || 25000;
        const wetlands = document.getElementById("slider-wetlands")?.value || 12000;
        const vehicles = document.getElementById("slider-vehicles")?.value || 35;
        const renewable = document.getElementById("slider-renewable")?.value || 60;
        const industrial = document.getElementById("slider-industrial")?.value || 45;
        const rainwater = document.getElementById("slider-rainwater")?.value || 40;
        const plastic = document.getElementById("slider-plastic")?.value || 50;

        const valTrees = document.getElementById("val-trees");
        const valWetlands = document.getElementById("val-wetlands");
        const valVehicles = document.getElementById("val-vehicles");
        const valRenewable = document.getElementById("val-renewable");
        const valIndustrial = document.getElementById("val-industrial");
        const valRainwater = document.getElementById("val-rainwater");
        const valPlastic = document.getElementById("val-plastic");

        if (valTrees) valTrees.innerText = `+${parseInt(trees).toLocaleString()} ha`;
        if (valWetlands) valWetlands.innerText = `+${parseInt(wetlands).toLocaleString()} ha`;
        if (valVehicles) valVehicles.innerText = `-${vehicles}%`;
        if (valRenewable) valRenewable.innerText = `${renewable}% Grid`;
        if (valIndustrial) valIndustrial.innerText = `-${industrial}%`;
        if (valRainwater) valRainwater.innerText = `+${rainwater}% Capacity`;
        if (valPlastic) valPlastic.innerText = `-${plastic}% Cut`;
    },

    runSimulation: function () {
        const loc = window.currentLocationData || window.EarthData.locations["amazon"];
        const baseScore = loc.healthScore || 58;

        // Retrieve current slider values
        const trees = parseInt(document.getElementById("slider-trees")?.value || 25000);
        const wetlands = parseInt(document.getElementById("slider-wetlands")?.value || 12000);
        const vehicles = parseInt(document.getElementById("slider-vehicles")?.value || 35);
        const renewable = parseInt(document.getElementById("slider-renewable")?.value || 60);
        const industrial = parseInt(document.getElementById("slider-industrial")?.value || 45);
        const rainwater = parseInt(document.getElementById("slider-rainwater")?.value || 40);
        const plastic = parseInt(document.getElementById("slider-plastic")?.value || 50);

        // Calculate score improvement points
        const treeBonus = (trees / 100000) * 14;
        const wetlandBonus = (wetlands / 50000) * 10;
        const vehicleBonus = (vehicles / 80) * 8;
        const renewableBonus = (renewable / 100) * 7;
        const industrialBonus = (industrial / 90) * 9;
        const rainwaterBonus = (rainwater / 100) * 5;
        const plasticBonus = (plastic / 95) * 5;

        const totalGain = Math.round(treeBonus + wetlandBonus + vehicleBonus + renewableBonus + industrialBonus + rainwaterBonus + plasticBonus);
        const afterScore = Math.min(98, baseScore + totalGain);
        const delta = afterScore - baseScore;

        // Calculate impact metrics
        const tempCooling = (totalGain * 0.045).toFixed(1);
        const floodCut = Math.round(wetlandBonus * 2.4 + rainwaterBonus * 0.6);
        const greenGain = ((trees / 100000) * 35).toFixed(1);
        const waterSecurity = Math.round(wetlandBonus * 2.2 + rainwaterBonus * 0.9);
        const aqiGain = Math.round(industrialBonus * 2.2 + vehicleBonus * 1.5);
        const carbonOffset = ((trees / 1000) * 0.8 + industrial * 0.4).toFixed(1);

        // Update DOM elements
        const scoreBeforeEl = document.getElementById("sim-score-before");
        const scoreAfterEl = document.getElementById("sim-score-after");
        const scoreDeltaEl = document.getElementById("sim-score-delta");
        const statusBadge = document.getElementById("sim-status-badge");

        if (scoreBeforeEl) scoreBeforeEl.innerText = baseScore;
        if (scoreAfterEl) scoreAfterEl.innerText = afterScore;
        if (scoreDeltaEl) scoreDeltaEl.innerText = `+${delta} Pts`;
        if (statusBadge) statusBadge.innerText = "SIMULATION COMPLETE";

        document.getElementById("sim-temp-change").innerText = `-${tempCooling}°C`;
        document.getElementById("sim-flood-risk").innerText = `-${floodCut}%`;
        document.getElementById("sim-green-cover").innerText = `+${greenGain}%`;
        document.getElementById("sim-water-avail").innerText = `+${waterSecurity}%`;
        document.getElementById("sim-aqi-gain").innerText = `+${aqiGain} AQI`;
        document.getElementById("sim-carbon-offset").innerText = `-${carbonOffset} Mt`;

        // Update AI Diagnostic Explanation Text
        const aiTextEl = document.getElementById("ai-repair-explanation");
        if (aiTextEl) {
            aiTextEl.innerText = `Simulated Policy Intervention for ${loc.name}: Adding ${trees.toLocaleString()} ha of tree canopy and restoring ${wetlands.toLocaleString()} ha of wetlands alongside a ${industrial}% industrial pollution cut successfully reduces localized heat by ${tempCooling}°C. Ecosystem resilience improves score from ${baseScore} to ${afterScore}/100.`;
        }

        // Update Chart
        this.updateChart(baseScore, afterScore, tempCooling, floodCut, greenGain);

        // Trigger celebratory confetti if score gained is significant
        if (window.confetti) {
            window.confetti({
                particleCount: 80,
                spread: 70,
                origin: { y: 0.6 }
            });
        }

        if (window.showToast) {
            window.showToast(`🌱 Earth Repair Simulation executed! Health Score improved by +${delta} points.`);
        }
    },

    initChart: function () {
        const canvas = document.getElementById("chart-repair-impact");
        if (!canvas || !window.Chart) return;

        const ctx = canvas.getContext("2d");
        this.chartInstance = new Chart(ctx, {
            type: "bar",
            data: {
                labels: ["Health Score", "Green Canopy %", "Water Security %", "Flood Safety %", "Air Quality Index"],
                datasets: [
                    {
                        label: "Baseline (Before)",
                        data: [58, 42, 45, 30, 50],
                        backgroundColor: "rgba(249, 115, 22, 0.6)",
                        borderColor: "rgba(249, 115, 22, 1)",
                        borderWidth: 1
                    },
                    {
                        label: "Simulated (After)",
                        data: [84, 70, 89, 68, 86],
                        backgroundColor: "rgba(16, 185, 129, 0.7)",
                        borderColor: "rgba(16, 185, 129, 1)",
                        borderWidth: 1
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: "#94a3b8", font: { family: "Plus Jakarta Sans" } } }
                },
                scales: {
                    x: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(255,255,255,0.05)" } },
                    y: { ticks: { color: "#94a3b8" }, grid: { color: "rgba(255,255,255,0.05)" }, min: 0, max: 100 }
                }
            }
        });
    },

    updateChart: function (beforeScore, afterScore, tempCooling, floodCut, greenGain) {
        if (!this.chartInstance) return;
        this.chartInstance.data.datasets[0].data = [beforeScore, 42, 45, 30, 50];
        this.chartInstance.data.datasets[1].data = [afterScore, Math.min(95, 42 + parseFloat(greenGain)), Math.min(95, 45 + parseFloat(floodCut)), Math.min(95, 30 + parseFloat(floodCut)), 86];
        this.chartInstance.update();
    }
};

window.onRepairSliderInput = function () {
    window.EarthRepairLab.updateSliderLabels();
};
window.runEarthRepairSimulation = function () {
    window.EarthRepairLab.runSimulation();
};
