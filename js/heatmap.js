/**
 * EARTH MEMORY NETWORK - GLOBAL EARTH HEATMAP ENGINE
 * Interactive 2D World Map canvas renderer supporting dynamic environmental layers:
 * Forest Cover, Temperature, Flood Risk, Urban Expansion, Wildfires, Air Quality, Carbon, Biodiversity.
 */

window.EarthHeatmap = {
    canvas: null,
    ctx: null,
    activeLayer: "forest",
    width: 1100,
    height: 550,

    layerConfigs: {
        forest: {
            name: "Global Forest Cover Density",
            gradient: ["#064e3b", "#10b981", "#34d399"],
            minLbl: "Deforesed / Sparse",
            maxLbl: "Dense Canopy Biome",
            generatePoints: (w, h) => [
                { x: w * 0.3, y: h * 0.6, r: 120, val: 0.9 }, // Amazon
                { x: w * 0.5, y: h * 0.5, r: 90, val: 0.8 },  // Congo
                { x: w * 0.75, y: h * 0.6, r: 80, val: 0.85 }, // SE Asia
                { x: w * 0.25, y: h * 0.25, r: 110, val: 0.7 } // Boreal Forest
            ]
        },

        temp: {
            name: "Global Surface Temperature Anomaly (°C)",
            gradient: ["#06b6d4", "#f59e0b", "#ef4444"],
            minLbl: "+0.2°C Baseline",
            maxLbl: "+3.8°C Extreme Warming",
            generatePoints: (w, h) => [
                { x: w * 0.7, y: h * 0.35, r: 150, val: 0.95 }, // India/Middle East
                { x: w * 0.8, y: h * 0.2, r: 140, val: 0.9 },  // Arctic
                { x: w * 0.3, y: h * 0.6, r: 110, val: 0.75 }, // Amazon
                { x: w * 0.85, y: h * 0.7, r: 100, val: 0.8 }  // Australia
            ]
        },

        flood: {
            name: "Coastal & River Inundation Risk Index",
            gradient: ["#0284c7", "#38bdf8", "#7dd3fc"],
            minLbl: "Stable Elevation",
            maxLbl: "High Inundation Risk",
            generatePoints: (w, h) => [
                { x: w * 0.74, y: h * 0.45, r: 80, val: 0.95 }, // Sundarbans / Bay of Bengal
                { x: w * 0.78, y: h * 0.55, r: 70, val: 0.88 }, // Mekong Delta
                { x: w * 0.25, y: h * 0.4, r: 75, val: 0.8 },  // Mississippi Delta
                { x: w * 0.52, y: h * 0.3, r: 60, val: 0.75 }  // Venice / Adriatic
            ]
        },

        urban: {
            name: "Urban Footprint & Concrete Growth",
            gradient: ["#581c87", "#8b5cf6", "#c084fc"],
            minLbl: "Rural / Wilderness",
            maxLbl: "High Density Megacity",
            generatePoints: (w, h) => [
                { x: w * 0.82, y: h * 0.38, r: 60, val: 0.95 }, // Tokyo / East Asia Megalopolis
                { x: w * 0.7, y: h * 0.35, r: 70, val: 0.9 },  // Indo-Gangetic Belt / Delhi
                { x: w * 0.22, y: h * 0.32, r: 80, val: 0.85 }, // US East Coast
                { x: w * 0.5, y: h * 0.28, r: 65, val: 0.8 }   // Western Europe
            ]
        },

        fire: {
            name: "Active Thermal Hotspots & Wildfire Vulnerability",
            gradient: ["#7c2d12", "#f97316", "#ef4444"],
            minLbl: "Low Fire Activity",
            maxLbl: "Active Thermal Alert",
            generatePoints: (w, h) => [
                { x: w * 0.3, y: h * 0.65, r: 100, val: 0.9 }, // Amazon Arc
                { x: w * 0.85, y: h * 0.7, r: 120, val: 0.95 },// Australian Outback
                { x: w * 0.18, y: h * 0.3, r: 90, val: 0.85 }, // California / West US
                { x: w * 0.6, y: h * 0.2, r: 100, val: 0.8 }   // Siberian Taiga
            ]
        },

        air: {
            name: "Particulate Air Quality Index (AQI)",
            gradient: ["#10b981", "#f59e0b", "#7c3aed"],
            minLbl: "0-50 AQI (Good)",
            maxLbl: "300+ AQI (Hazardous)",
            generatePoints: (w, h) => [
                { x: w * 0.7, y: h * 0.38, r: 130, val: 0.98 }, // Northern India / Delhi
                { x: w * 0.78, y: h * 0.35, r: 110, val: 0.9 },  // Eastern China
                { x: w * 0.6, y: h * 0.4, r: 90, val: 0.75 }   // Arabian Peninsula
            ]
        },

        carbon: {
            name: "Atmospheric CO2 & Industrial Carbon Intensity",
            gradient: ["#334155", "#94a3b8", "#ef4444"],
            minLbl: "Baseline Sink",
            maxLbl: "High Industrial Plume",
            generatePoints: (w, h) => [
                { x: w * 0.22, y: h * 0.32, r: 120, val: 0.9 }, // North America
                { x: w * 0.78, y: h * 0.35, r: 140, val: 0.95 },// Asia
                { x: w * 0.5, y: h * 0.3, r: 100, val: 0.8 }   // Europe
            ]
        },

        bio: {
            name: "Biodiversity & Species Richness Index",
            gradient: ["#065f46", "#10b981", "#facc15"],
            minLbl: "Fragmented Habitat",
            maxLbl: "Endemic Hotspot",
            generatePoints: (w, h) => [
                { x: w * 0.3, y: h * 0.6, r: 130, val: 0.95 }, // Amazon
                { x: w * 0.52, y: h * 0.6, r: 100, val: 0.9 }, // Congo
                { x: w * 0.76, y: h * 0.65, r: 110, val: 0.92 } // Coral Triangle / Sundaland
            ]
        }
    },

    init: function () {
        this.canvas = document.getElementById("global-heatmap-canvas");
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext("2d");
        this.width = this.canvas.width;
        this.height = this.canvas.height;

        this.render();
    },

    setLayer: function (layerKey) {
        if (!this.layerConfigs[layerKey]) return;
        this.activeLayer = layerKey;
        this.render();

        // Update DOM legend
        const config = this.layerConfigs[layerKey];
        const nameEl = document.getElementById("legend-layer-name");
        const minEl = document.getElementById("legend-min-lbl");
        const maxEl = document.getElementById("legend-max-lbl");
        const barEl = document.getElementById("legend-color-bar");

        if (nameEl) nameEl.innerText = config.name;
        if (minEl) minEl.innerText = config.minLbl;
        if (maxEl) maxEl.innerText = config.maxLbl;
        if (barEl) {
            barEl.style.background = `linear-gradient(90deg, ${config.gradient.join(", ")})`;
        }
    },

    render: function () {
        if (!this.ctx) return;
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;

        // Clear canvas
        ctx.fillStyle = "#0a0f1d";
        ctx.fillRect(0, 0, w, h);

        // Draw Simplified World Map Outline
        this.drawWorldOutline(ctx, w, h);

        // Render Heatmap Overlay Points for active layer
        const config = this.layerConfigs[this.activeLayer];
        const points = config.generatePoints(w, h);

        ctx.globalCompositeOperation = "screen";

        for (let pt of points) {
            const radGrad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, pt.r);
            radGrad.addColorStop(0, config.gradient[2] || "#10b981");
            radGrad.addColorStop(0.5, config.gradient[1] || "#06b6d4");
            radGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

            ctx.fillStyle = radGrad;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.globalCompositeOperation = "source-over";

        // Draw Location Pin Markers
        const demoPins = [
            { x: w * 0.3, y: h * 0.6, name: "Amazon Rainforest" },
            { x: w * 0.7, y: h * 0.38, name: "Delhi NCR" },
            { x: w * 0.73, y: h * 0.34, name: "Himalayas" },
            { x: w * 0.74, y: h * 0.44, name: "Sundarbans" },
            { x: w * 0.88, y: h * 0.72, name: "Great Barrier Reef" }
        ];

        for (let pin of demoPins) {
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(pin.x, pin.y, 4, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "rgba(16, 185, 129, 0.8)";
            ctx.beginPath();
            ctx.arc(pin.x, pin.y, 8, 0, Math.PI * 2);
            ctx.stroke();

            ctx.fillStyle = "#94a3b8";
            ctx.font = "600 10px 'Plus Jakarta Sans', sans-serif";
            ctx.fillText(pin.name, pin.x + 10, pin.y + 4);
        }
    },

    drawWorldOutline: function (ctx, w, h) {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
        ctx.lineWidth = 1;

        // Grid lines
        for (let x = 0; x <= w; x += 100) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
        }
        for (let y = 0; y <= h; y += 100) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Continental shapes (Stylized SVG path approximation)
        ctx.fillStyle = "rgba(15, 23, 42, 0.7)";
        ctx.strokeStyle = "rgba(16, 185, 129, 0.3)";
        ctx.lineWidth = 1.5;

        // Americas
        ctx.beginPath();
        ctx.ellipse(w * 0.24, h * 0.32, 70, 45, -0.2, 0, Math.PI * 2); // North America
        ctx.ellipse(w * 0.31, h * 0.65, 55, 75, 0.1, 0, Math.PI * 2);  // South America
        ctx.fill(); ctx.stroke();

        // Eurasia & Africa
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.48, 60, 80, 0, 0, Math.PI * 2);     // Africa
        ctx.ellipse(w * 0.55, h * 0.25, 80, 50, 0, 0, Math.PI * 2);    // Europe
        ctx.ellipse(w * 0.75, h * 0.32, 110, 60, 0, 0, Math.PI * 2);   // Asia
        ctx.fill(); ctx.stroke();

        // Australia
        ctx.beginPath();
        ctx.ellipse(w * 0.85, h * 0.72, 45, 35, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
    }
};
