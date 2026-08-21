/**
 * EARTH MEMORY NETWORK - 3D INTERACTIVE GLOBE ENGINE
 * Renders an interactive, rotating 3D planetary sphere on HTML5 Canvas
 * complete with atmospheric glow, starfields, landmasses, and interactive hot-spot pins.
 */

window.EarthGlobe = {
    canvas: null,
    ctx: null,
    width: 600,
    height: 600,
    radius: 200,
    rotationX: 0.3,
    rotationY: 0,
    autoRotateSpeed: 0.003,
    isDragging: false,
    lastMouseX: 0,
    lastMouseY: 0,
    animationId: null,

    // Markers on the 3D globe (Lat, Lon)
    markers: [
        { id: "amazon", name: "Amazon Rainforest", lat: -3.46, lon: -62.21, color: "#10b981" },
        { id: "delhi", name: "Delhi NCR", lat: 28.61, lon: 77.20, color: "#ef4444" },
        { id: "himalayas", name: "Himalayas", lat: 27.98, lon: 86.92, color: "#06b6d4" },
        { id: "sundarbans", name: "Sundarbans Delta", lat: 21.94, lon: 89.18, color: "#f97316" },
        { id: "reef", name: "Great Barrier Reef", lat: -18.15, lon: 147.48, color: "#8b5cf6" }
    ],

    // Particle Stars in space
    stars: [],

    init: function () {
        this.canvas = document.getElementById("hero-globe-canvas");
        if (!this.canvas) return;

        this.ctx = this.canvas.getContext("2d");
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        this.radius = this.width * 0.35;

        // Generate background stars
        this.stars = [];
        for (let i = 0; i < 180; i++) {
            this.stars.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                size: Math.random() * 1.8,
                alpha: Math.random() * 0.8 + 0.2,
                speed: Math.random() * 0.02
            });
        }

        // Attach mouse drag & click listeners
        this.attachEvents();

        // Start render loop
        this.render();
    },

    attachEvents: function () {
        const self = this;

        this.canvas.addEventListener("mousedown", (e) => {
            self.isDragging = true;
            self.lastMouseX = e.clientX;
            self.lastMouseY = e.clientY;
        });

        window.addEventListener("mousemove", (e) => {
            if (!self.isDragging) return;
            const deltaX = e.clientX - self.lastMouseX;
            const deltaY = e.clientY - self.lastMouseY;
            self.rotationY += deltaX * 0.005;
            self.rotationX += deltaY * 0.005;
            self.rotationX = Math.max(-1.2, Math.min(1.2, self.rotationX));
            self.lastMouseX = e.clientX;
            self.lastMouseY = e.clientY;
        });

        window.addEventListener("mouseup", () => {
            self.isDragging = false;
        });

        // Click marker selection
        this.canvas.addEventListener("click", (e) => {
            const rect = self.canvas.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const clickY = e.clientY - rect.top;
            self.handleCanvasClick(clickX, clickY);
        });
    },

    render: function () {
        const self = this;
        if (!self.isDragging) {
            self.rotationY += self.autoRotateSpeed;
        }

        const ctx = self.ctx;
        const cx = self.width / 2;
        const cy = self.height / 2;
        const r = self.radius;

        // Clear canvas
        ctx.clearRect(0, 0, self.width, self.height);

        // 1. Draw starfield background
        for (let star of self.stars) {
            star.alpha += star.speed;
            if (star.alpha > 1 || star.alpha < 0.2) star.speed = -star.speed;
            ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();
        }

        // 2. Draw Outer Atmosphere Glow
        const atmGrad = ctx.createRadialGradient(cx, cy, r * 0.95, cx, cy, r * 1.25);
        atmGrad.addColorStop(0, "rgba(16, 185, 129, 0.4)");
        atmGrad.addColorStop(0.5, "rgba(6, 182, 212, 0.2)");
        atmGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = atmGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.25, 0, Math.PI * 2);
        ctx.fill();

        // 3. Draw Ocean Globe Sphere
        const oceanGrad = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
        oceanGrad.addColorStop(0, "#1e3a8a");
        oceanGrad.addColorStop(0.6, "#0f172a");
        oceanGrad.addColorStop(1, "#030712");
        ctx.fillStyle = oceanGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(16, 185, 129, 0.4)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // 4. Draw Graticule Lines (Latitude & Longitude Grid)
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 1;

        // Longitude lines
        for (let lon = 0; lon < 360; lon += 30) {
            ctx.beginPath();
            let first = true;
            for (let lat = -90; lat <= 90; lat += 5) {
                const pt = self.project(lat, lon);
                if (pt.visible) {
                    if (first) { ctx.moveTo(pt.x, pt.y); first = false; }
                    else { ctx.lineTo(pt.x, pt.y); }
                }
            }
            ctx.stroke();
        }

        // Latitude lines
        for (let lat = -60; lat <= 60; lat += 30) {
            ctx.beginPath();
            let first = true;
            for (let lon = 0; lon <= 360; lon += 5) {
                const pt = self.project(lat, lon);
                if (pt.visible) {
                    if (first) { ctx.moveTo(pt.x, pt.y); first = false; }
                    else { ctx.lineTo(pt.x, pt.y); }
                }
            }
            ctx.stroke();
        }

        // 5. Draw Simulated Continents & Landmass Shading
        this.drawLandmasses(ctx);

        // 6. Draw Interactive Markers
        for (let m of self.markers) {
            const pt = self.project(m.lat, m.lon);
            if (pt.visible) {
                // Pulse ring
                ctx.strokeStyle = m.color;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 10 + Math.sin(Date.now() * 0.005) * 4, 0, Math.PI * 2);
                ctx.stroke();

                // Core Pin
                ctx.fillStyle = m.color;
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
                ctx.fill();

                // Label
                ctx.fillStyle = "#ffffff";
                ctx.font = "bold 11px 'Plus Jakarta Sans', sans-serif";
                ctx.fillText(m.name, pt.x + 12, pt.y + 4);
            }
        }

        self.animationId = requestAnimationFrame(() => self.render());
    },

    drawLandmasses: function (ctx) {
        // Simple 3D land dots grid simulating global continents
        const landPoints = [
            // South America / Amazon
            { lat: -5, lon: -60 }, { lat: -10, lon: -55 }, { lat: 0, lon: -70 }, { lat: -15, lon: -50 },
            // North America
            { lat: 40, lon: -100 }, { lat: 35, lon: -80 }, { lat: 50, lon: -110 }, { lat: 25, lon: -100 },
            // Eurasia & Asia
            { lat: 50, lon: 20 }, { lat: 60, lon: 80 }, { lat: 30, lon: 75 }, { lat: 25, lon: 85 }, { lat: 35, lon: 135 },
            // Africa
            { lat: 10, lon: 20 }, { lat: -20, lon: 25 }, { lat: 0, lon: 15 },
            // Australia
            { lat: -25, lon: 135 }, { lat: -18, lon: 145 }, { lat: -30, lon: 140 }
        ];

        ctx.fillStyle = "rgba(16, 185, 129, 0.35)";
        for (let p of landPoints) {
            const pt = this.project(p.lat, p.lon);
            if (pt.visible) {
                ctx.beginPath();
                ctx.arc(pt.x, pt.y, 14 * pt.scale, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    },

    project: function (lat, lon) {
        const radLat = lat * (Math.PI / 180);
        const radLon = lon * (Math.PI / 180);

        // Spherical to 3D Cartesian
        let x = this.radius * Math.cos(radLat) * Math.sin(radLon + this.rotationY);
        let y = this.radius * Math.sin(radLat);
        let z = this.radius * Math.cos(radLat) * Math.cos(radLon + this.rotationY);

        // Rotate around X axis
        const rotX_y = y * Math.cos(this.rotationX) - z * Math.sin(this.rotationX);
        const rotX_z = y * Math.sin(this.rotationX) + z * Math.cos(this.rotationX);

        const cx = this.width / 2;
        const cy = this.height / 2;

        return {
            x: cx + x,
            y: cy - rotX_y,
            visible: rotX_z > 0,
            scale: (rotX_z / this.radius + 1) * 0.5
        };
    },

    handleCanvasClick: function (x, y) {
        for (let m of this.markers) {
            const pt = this.project(m.lat, m.lon);
            if (pt.visible) {
                const dist = Math.hypot(pt.x - x, pt.y - y);
                if (dist < 18) {
                    if (window.selectLocation) {
                        window.selectLocation(m.id);
                        if (window.switchTab) window.switchTab("dashboard");
                    }
                    break;
                }
            }
        }
    }
};
