/**
 * EARTH MEMORY NETWORK - EARTH AI CONVERSATIONAL ASSISTANT
 * General-Purpose Environmental Assistant ("Earth Memory Guardian")
 * Provides intelligent, engaging, and accurate responses to all Earth,
 * climate, conservation, biodiversity, cryosphere, and sustainability questions.
 */

window.EarthAiAssistant = {
    init: function () {
        // Ready
    },

    askQuestion: function (text) {
        if (!text || text.trim() === "") return;

        const container = document.getElementById("chat-messages-container");
        if (!container) return;

        // 1. Append User Message
        const userMsgDiv = document.createElement("div");
        userMsgDiv.className = "chat-message user-msg fade-in";
        userMsgDiv.innerHTML = `
            <div class="msg-avatar"><i data-lucide="user"></i></div>
            <div class="msg-bubble">${this.escapeHtml(text)}</div>
        `;
        container.appendChild(userMsgDiv);
        container.scrollTop = container.scrollHeight;

        // 2. Generate Dynamic Response based on actual user query
        const responseText = this.generateResponse(text);

        // 3. Append Bot Message with Typing Animation
        const botMsgDiv = document.createElement("div");
        botMsgDiv.className = "chat-message bot-msg fade-in";
        botMsgDiv.innerHTML = `
            <div class="msg-avatar"><i data-lucide="bot"></i></div>
            <div class="msg-bubble"><span class="typing-dots">Earth Memory Guardian thinking...</span></div>
        `;
        container.appendChild(botMsgDiv);
        container.scrollTop = container.scrollHeight;

        if (window.lucide) lucide.createIcons();

        // Simulate realistic thinking typing delay
        setTimeout(() => {
            const bubble = botMsgDiv.querySelector(".msg-bubble");
            if (bubble) {
                bubble.innerHTML = responseText;
            }
            container.scrollTop = container.scrollHeight;
            if (window.lucide) lucide.createIcons();
        }, 700);
    },

    generateResponse: function (query) {
        if (!query) return this.getGeneralFallbackResponse();

        const q = query.toLowerCase().trim();

        // 1. Check for Greetings / Identity Questions
        if (this.isGreeting(q)) {
            return this.getGreetingResponse();
        }

        // 2. Check for Specific Environmental Topics
        // a) Climate Change & Global Warming
        if (q.includes("climate change") || q.includes("global warming") || q.includes("greenhouse") || q.includes("carbon emissions") || q.includes("paris agreement") || q.includes("co2") || (q.includes("temperature") && !q.includes("amazon"))) {
            return this.getClimateChangeResponse();
        }

        // b) Coral Reefs & Ocean Ecosystems
        if (q.includes("coral") || q.includes("reef") || q.includes("great barrier") || q.includes("ocean acidification") || q.includes("bleaching")) {
            return this.getCoralReefsResponse();
        }

        // c) Himalayas, Glaciers, Polar Ice & Mountains
        if (q.includes("himalaya") || q.includes("everest") || q.includes("glacier") || q.includes("ice cap") || q.includes("polar") || q.includes("arctic") || q.includes("antarctica") || q.includes("permafrost") || q.includes("cryosphere")) {
            return this.getHimalayasGlaciersResponse(q);
        }

        // d) Plastic Pollution & Marine Waste
        if (q.includes("plastic") || q.includes("microplastic") || q.includes("garbage patch") || q.includes("single-use") || (q.includes("pollution") && (q.includes("ocean") || q.includes("sea") || q.includes("water")))) {
            return this.getPlasticPollutionResponse();
        }

        // e) What Can I Do / Individual Actions / Sustainability
        if (q.includes("what can i do") || q.includes("how can i help") || q.includes("reduce waste") || q.includes("help the environment") || q.includes("protect the planet") || q.includes("individual action") || q.includes("sustainable living") || q.includes("eco-friendly") || q.includes("save the planet") || q.includes("green habits") || q.includes("small steps")) {
            return this.getIndividualActionResponse();
        }

        // f) Endangered Animals & Biodiversity
        if (q.includes("endangered") || q.includes("extinction") || q.includes("biodiversity") || q.includes("poaching") || q.includes("fauna") || (q.includes("species") && !q.includes("tree")) || q.includes("tiger") || q.includes("panda") || q.includes("turtle") || q.includes("rhino") || q.includes("gorilla") || q.includes("polar bear") || q.includes("wildlife") || q.includes("animal")) {
            return this.getEndangeredAnimalsResponse();
        }

        // g) Forests, Deforestation & Trees (General or Reforestation)
        if (q.includes("deforestation") || q.includes("logging") || q.includes("reforestation") || q.includes("afforestation") || q.includes("tree plantation") || (q.includes("forest") && !q.includes("amazon"))) {
            return this.getForestsDeforestationResponse();
        }

        // h) Amazon Rainforest (ONLY when user explicitly asks about Amazon!)
        if (q.includes("amazon") || q.includes("amazonian")) {
            return this.getAmazonResponse();
        }

        // i) Oceans, Rivers, Water Resources & Wetlands
        if (q.includes("ocean") || q.includes("river") || q.includes("freshwater") || q.includes("mangrove") || q.includes("sea level") || q.includes("water crisis") || q.includes("wetland")) {
            return this.getOceanWaterResponse();
        }

        // j) Renewable Energy & Green Technology
        if (q.includes("renewable") || q.includes("solar") || q.includes("wind power") || q.includes("clean energy") || q.includes("hydroelectric") || q.includes("geothermal") || q.includes("decarbonization")) {
            return this.getRenewableEnergyResponse();
        }

        // k) Air Pollution, Smog & Industrial Emissions
        if (q.includes("air pollution") || q.includes("aqi") || q.includes("smog") || q.includes("particulate") || q.includes("industrial pollution")) {
            return this.getAirPollutionResponse();
        }

        // l) Natural Disasters & Extreme Weather
        if (q.includes("disaster") || q.includes("hurricane") || q.includes("cyclone") || q.includes("wildfire") || q.includes("drought") || q.includes("heatwave") || q.includes("flood")) {
            return this.getDisastersResponse();
        }

        // m) Ecosystems & Biomes General
        if (q.includes("ecosystem") || q.includes("biome") || q.includes("habitat") || q.includes("ecological") || q.includes("conservation") || q.includes("sustainability")) {
            return this.getEcosystemsResponse();
        }

        // n) Satellite Telemetry & Earth Memory Data
        if (q.includes("satellite") || q.includes("telemetry") || q.includes("landsat") || q.includes("earth memory") || q.includes("history") || q.includes("historical")) {
            return this.getSatelliteTelemetryResponse();
        }

        // o) Specific Location Query (Check against EarthData locations)
        const locationMatch = this.checkLocationQuery(q);
        if (locationMatch) {
            return locationMatch;
        }

        // 3. Off-topic verification
        if (!this.isEnvironmentalQuery(q)) {
            return this.getOffTopicResponse(query);
        }

        // 4. General Environmental Fallback
        return this.getGeneralEnvironmentalResponse(query);
    },

    isGreeting: function (q) {
        const greetings = ["hi", "hello", "hey", "greetings", "good morning", "good afternoon", "good evening", "who are you", "what are you", "what can you do"];
        return greetings.some(g => q === g || q.startsWith(g + " ") || q.endsWith(" " + g));
    },

    getGreetingResponse: function () {
        return `<strong>🌱 Welcome! I am your Earth Memory Guardian.</strong><br><br>
        I am an intelligent environmental assistant dedicated to helping students, researchers, and citizens understand, remember, and protect our planet.<br><br>
        <strong>What would you like to explore today?</strong>
        <ul style="margin-top: 6px; padding-left: 20px;">
            <li>🌍 <strong>Climate & Warming:</strong> <em>"What is climate change?"</em></li>
            <li>🪸 <strong>Marine Life:</strong> <em>"Why are coral reefs important?"</em></li>
            <li>🏔️ <strong>Cryosphere & Glaciers:</strong> <em>"Tell me about the Himalayas."</em></li>
            <li>🌊 <strong>Ocean Protection:</strong> <em>"How does plastic pollution affect oceans?"</em></li>
            <li>🐾 <strong>Wildlife:</strong> <em>"Tell me about endangered animals."</em></li>
            <li>💡 <strong>Action Steps:</strong> <em>"What can I do to help the environment?"</em></li>
        </ul>`;
    },

    getClimateChangeResponse: function () {
        return `<strong>🌍 Climate Change & Global Warming Overview</strong><br><br>
        Climate change refers to long-term shifts in global temperatures and weather patterns. While natural climate variability occurs, human activities since the Industrial Revolution have been the primary driver.<br><br>
        <strong>Key Drivers:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Fossil Fuel Combustion:</strong> Burning coal, oil, and gas releases massive amounts of CO₂ and greenhouse gases that trap heat in Earth's atmosphere.</li>
            <li><strong>Deforestation:</strong> Clearing tropical forests reduces Earth's natural carbon sinks, worsening atmospheric heat retention.</li>
            <li><strong>Industrial Agriculture & Livestock:</strong> Agriculture releases methane (CH₄) and nitrous oxide (N₂O), potent greenhouse gases.</li>
        </ul><br>
        <strong>Global Impacts:</strong> Global temperatures have risen by ~1.2°C above pre-industrial levels, leading to melting glaciers, rising sea levels, more frequent heatwaves, and intensified storms.<br><br>
        <strong>Solutions:</strong> Transitioning to 100% renewable energy (solar, wind), restoring degraded ecosystems, enforcing carbon emission caps, and adopting sustainable consumption models.`;
    },

    getCoralReefsResponse: function () {
        return `<strong>🪸 Importance of Coral Reefs & Marine Ecosystems</strong><br><br>
        Coral reefs are often called the <em>"rainforests of the sea"</em>. Despite covering less than 0.1% of the ocean floor, they support over <strong>25% of all marine life</strong>.<br><br>
        <strong>Why Coral Reefs Matter:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Biodiversity Hotspots:</strong> Provide shelter, breeding grounds, and food for thousands of fish, invertebrate, and turtle species.</li>
            <li><strong>Coastal Protection:</strong> Natural bio-barriers that absorb up to 97% of wave energy, protecting coastlines from erosion, storms, and floods.</li>
            <li><strong>Livelihoods & Food:</strong> Over 500 million people worldwide rely on coral reef ecosystems for food, fishing, and eco-tourism.</li>
        </ul><br>
        <strong>Major Threats:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Coral Bleaching:</strong> Rising water temperatures cause corals to expel their symbiotic algae, turning white and starving.</li>
            <li><strong>Ocean Acidification:</strong> Higher atmospheric CO₂ makes seawater acidic, dissolving coral skeletons.</li>
        </ul><br>
        <strong>Conservation Efforts:</strong> Establishing Marine Protected Areas (MPAs), active coral nursery restoration, and cutting global greenhouse emissions.`;
    },

    getHimalayasGlaciersResponse: function (q) {
        const title = q.includes("himalaya") ? "The Himalayas & Mountain Cryosphere" : "Glaciers & Global Ice Reservoirs";
        return `<strong>🏔️ ${title}</strong><br><br>
        The Himalayas, often called Earth's <em>"Third Pole"</em>, hold the world's largest ice reservoir outside of the Arctic and Antarctic polar regions.<br><br>
        <strong>Key Environmental Aspects:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Water Tower of Asia:</strong> Glacial meltwaters from the Himalayas feed major river basins—including the Ganges, Indus, Brahmaputra, Yangtze, and Mekong—providing fresh water to <strong>over 1.6 billion people</strong>.</li>
            <li><strong>Rapid Glacial Melt:</strong> Satellite telemetry shows Himalayan glaciers retreating at accelerated rates due to global warming, threatening long-term seasonal water availability.</li>
            <li><strong>Extreme Vulnerability:</strong> Glacial retreat creates unstable moraine lakes, risking catastrophic Glacial Lake Outburst Floods (GLOFs) for mountain communities.</li>
        </ul><br>
        <strong>Earth Memory Insight:</strong> Our 30-year satellite tracking (1995–2026) monitors glacial ice cover loss, seasonal snowpack duration, and downstream river discharge to aid climate adaptation.`;
    },

    getPlasticPollutionResponse: function () {
        return `<strong>🌊 Impact of Plastic Pollution on Oceans</strong><br><br>
        Over <strong>11 million metric tons of plastic</strong> flow into the oceans every year, equivalent to dumping a full garbage truck into the sea every minute.<br><br>
        <strong>How Plastic Harms Ocean Life:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Ingestion & Entanglement:</strong> Sea turtles, seabirds, marine mammals, and fish ingest plastic bags and get trapped in discarded fishing gear (ghost nets).</li>
            <li><strong>Microplastics:</strong> Plastic never fully biodegrades; it breaks into microscopic fragments (<5mm) that absorb persistent organic pollutants and enter the marine food web.</li>
            <li><strong>Habitat Damage:</strong> Accumulations of plastic debris smother coral reefs and sea-grass meadows, destroying essential nurseries.</li>
        </ul><br>
        <strong>Practical Waste Reduction Strategies:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li>Phase out single-use packaging, straws, and cutlery.</li>
            <li>Implement circular recycling systems and extended producer responsibility.</li>
            <li>Organize community coastal cleanups and invest in river trash interception barriers.</li>
        </ul>`;
    },

    getIndividualActionResponse: function () {
        return `<strong>🌱 Everyday Actions to Protect Our Planet</strong><br><br>
        Every positive action counts! Here are practical, high-impact ways individuals, students, and communities can help reduce environmental impact:<br><br>
        <ol style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Practice the 5 Rs:</strong> Refuse single-use plastics, Reduce waste, Reuse containers, Repurpose materials, and Recycle properly.</li>
            <li><strong>Conserve Household Energy:</strong> Switch to LED bulbs, unplug electronics when not in use, adjust thermostats efficiently, and choose renewable power options.</li>
            <li><strong>Choose Sustainable Transit:</strong> Walk, cycle, carpool, or use public transit whenever possible to slash personal carbon emissions.</li>
            <li><strong>Eat Sustainably & Reduce Food Waste:</strong> Incorporate more plant-based meals into your diet and compost organic scraps to prevent landfill methane release.</li>
            <li><strong>Plant Native Species:</strong> Plant native trees, shrubs, or wildflower gardens to support local pollinators and rebuild local biodiversity.</li>
            <li><strong>Spread Knowledge:</strong> Use tools like Earth Memory to educate friends, family, and community members on environmental conservation!</li>
        </ol>`;
    },

    getEndangeredAnimalsResponse: function () {
        return `<strong>🐾 Endangered Species & Global Biodiversity</strong><br><br>
        Biodiversity is the rich tapestry of life on Earth. Currently, over <strong>40,000 species</strong> are threatened with extinction according to the IUCN Red List.<br><br>
        <strong>Primary Causes of Species Decline:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Habitat Destruction:</strong> Deforestation, urban sprawl, and agricultural expansion fragment natural ecosystems.</li>
            <li><strong>Poaching & Wildlife Trade:</strong> Illegal hunting targeting elephants, rhinos, tigers, and pangolins.</li>
            <li><strong>Climate Disruption:</strong> Shifting climate zones force animals out of their natural habitats faster than they can adapt.</li>
        </ul><br>
        <strong>Iconic Species Under Protection:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Bengal Tigers & Snow Leopards:</strong> Keystones of forest and mountain ecosystems.</li>
            <li><strong>Sea Turtles & Blue Whales:</strong> Vital guardians of marine nutrient cycles.</li>
            <li><strong>Mountain Gorillas & Asian Elephants:</strong> Critical seed dispersers in forest habitats.</li>
        </ul><br>
        <strong>How Conservation Helps:</strong> Protecting wildlife corridors, establishing strict national parks, enforcing anti-poaching laws, and community-led habitat restoration.`;
    },

    getForestsDeforestationResponse: function () {
        return `<strong>🌳 Forest Ecosystems & Deforestation Control</strong><br><br>
        Forests cover ~31% of Earth's land surface and serve as the planet's terrestrial carbon vaults and biological reservoirs.<br><br>
        <strong>Impacts of Canopy Loss:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Carbon Release:</strong> Deforestation accounts for roughly 10-12% of global greenhouse gas emissions when trees are burned or cleared.</li>
            <li><strong>Water Cycle Disruption:</strong> Trees recycle atmospheric moisture through evapotranspiration; clearing them leads to localized droughts and soil erosion.</li>
            <li><strong>Loss of Indigenous & Wildlife Habitats:</strong> Over 80% of terrestrial land species live in forest ecosystems.</li>
        </ul><br>
        <strong>Restoration Solutions:</strong> Reforestation with native tree species, sustainable timber certification, satellite-based forest monitoring, and empowering indigenous forest stewards.`;
    },

    getAmazonResponse: function () {
        return `<strong>🌳 Amazon Rainforest Ecological Overview</strong><br><br>
        The Amazon Basin is the world's largest tropical rainforest, spanning 6.7 million square kilometers across South America.<br><br>
        <strong>Key Planetary Roles:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Global Carbon Vault:</strong> Stores an estimated 150 to 200 billion tons of carbon, stabilizing global climate.</li>
            <li><strong>Biodiversity Sanctuary:</strong> Home to 1 in 10 known species on Earth, including 40,000 plant species and thousands of birds and mammals.</li>
        </ul><br>
        <strong>Conservation Challenges:</strong> Agricultural conversion, logging corridors, and prolonged dry seasons elevate wildfire risk. Satellite telemetry helps track canopy resilience and target buffer zone restoration.`;
    },

    getOceanWaterResponse: function () {
        return `<strong>🌊 Ocean Health & Global Water Security</strong><br><br>
        Oceans cover 71% of Earth's surface and regulate global weather systems by absorbing over 90% of excess heat generated by greenhouse emissions.<br><br>
        <strong>Key Challenges & Solutions:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Ocean Warming & Acidification:</strong> Disruption of marine food webs and oceanic currents (like the Gulf Stream).</li>
            <li><strong>Freshwater Stress:</strong> Depletion of groundwater tables and polluted river basins affect over 2 billion people.</li>
            <li><strong>Coastal Mangroves & Wetlands:</strong> Restoring mangroves buffers coastal cities against sea-level rise while storing up to 4x more carbon per hectare than tropical rainforests.</li>
        </ul>`;
    },

    getRenewableEnergyResponse: function () {
        return `<strong>☀️ Renewable Energy & Clean Sustainability</strong><br><br>
        Transitioning from fossil fuels to clean renewable energy is the most effective path toward planetary decarbonization.<br><br>
        <strong>Core Renewable Energy Sources:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Solar Photovoltaics (PV):</strong> Harnesses sunlight; cost of solar energy has dropped by over 85% in the last decade.</li>
            <li><strong>Wind Power:</strong> Onshore and offshore wind turbines generate clean electricity with zero operational carbon footprint.</li>
            <li><strong>Hydro, Geothermal & Energy Storage:</strong> Provide continuous baseline power and grid stability.</li>
        </ul><br>
        <strong>Benefits:</strong> Drastically reduces greenhouse gas emissions, improves urban air quality, and creates sustainable green jobs.`;
    },

    getAirPollutionResponse: function () {
        return `<strong>💨 Air Quality & Industrial Emissions</strong><br><br>
        Air pollution is one of the world's greatest environmental health risks, caused primarily by fossil fuel combustion, industrial processes, agricultural burning, and vehicle exhaust.<br><br>
        <strong>Key Contaminants:</strong> Fine Particulate Matter (PM2.5), Nitrogen Dioxide (NO₂), Sulfur Dioxide (SO₂), and Ground-level Ozone.<br><br>
        <strong>Solutions:</strong> Transitioning to electric vehicles (EVs), implementing industrial scrubber filters, expanding urban green belts, and monitoring local Air Quality Index (AQI) telemetry.`;
    },

    getDisastersResponse: function () {
        return `<strong>🌪️ Climate Extremes & Natural Disaster Resilience</strong><br><br>
        Climate change is increasing the frequency and intensity of extreme weather events around the world.<br><br>
        <strong>Observed Trends:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Wildfires:</strong> Prolonged droughts and record heat create dry fuel conditions, expanding wildfire seasons.</li>
            <li><strong>Floods & Hurricanes:</strong> Warmer atmosphere holds 7% more moisture per 1°C of warming, causing intense downpours and severe flooding.</li>
            <li><strong>Heatwaves:</strong> Record-breaking summer temperature spikes strain power grids and ecosystems.</li>
        </ul><br>
        <strong>Resilience Strategies:</strong> Early warning satellite alerts, wetland restoration for flood absorption, and heat-resilient urban infrastructure.`;
    },

    getEcosystemsResponse: function () {
        return `<strong>🌍 Ecosystem Services & Ecological Balance</strong><br><br>
        An ecosystem encompasses all living organisms (plants, animals, microbes) interacting with non-living environments (air, water, soil).<br><br>
        <strong>Vital Ecosystem Services:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Provisioning:</strong> Clean fresh water, food, natural timber, and medicinal plants.</li>
            <li><strong>Regulating:</strong> Climate regulation, carbon storage, flood control, and water filtration.</li>
            <li><strong>Supporting:</strong> Soil formation, nutrient cycling, and crop pollination by bees and insects.</li>
        </ul><br>
        Protecting natural habitats ensures these essential life-support systems remain intact for future generations.`;
    },

    getSatelliteTelemetryResponse: function () {
        return `<strong>🛰️ Earth Memory Satellite Telemetry & Archives</strong><br><br>
        Earth Memory utilizes 30 years of continuous satellite observations (1995–2026) powered by Landsat and Sentinel remote sensing arrays.<br><br>
        <strong>What Telemetry Reveals:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Canopy & Biomass Tracking:</strong> Multi-spectral Normalized Difference Vegetation Index (NDVI) mapping.</li>
            <li><strong>Thermal Anomaly Detection:</strong> Infrared sensors tracking urban heat islands and wildfire hotspots.</li>
            <li><strong>Hydrological & Cryosphere Monitoring:</strong> Measuring shrinking glaciers, reservoir depletion, and flood expansion patterns.</li>
        </ul>`;
    },

    checkLocationQuery: function (q) {
        if (!window.EarthData || !window.EarthData.locations) return null;

        for (let key in window.EarthData.locations) {
            const loc = window.EarthData.locations[key];
            if (q.includes(loc.id) || q.includes(loc.name.toLowerCase())) {
                return `<strong>📍 Environmental Overview for ${loc.name} (${loc.country}):</strong><br><br>
                <strong>Ecosystem:</strong> ${loc.ecosystem}<br>
                <strong>Health Score:</strong> <strong>${loc.healthScore}/100</strong> (${loc.status})<br><br>
                <strong>Key Metrics:</strong>
                <ul style="margin-top: 4px; padding-left: 20px;">
                    <li>Forest / Canopy Cover: ${loc.metrics.forestCover.val} (${loc.metrics.forestCover.change})</li>
                    <li>Temperature Anomaly: ${loc.metrics.temperature.val}</li>
                    <li>Flood Risk Index: ${loc.metrics.floodRisk.val}</li>
                    <li>Air Quality: ${loc.metrics.airQuality.val}</li>
                </ul><br>
                <em>${loc.summary}</em>`;
            }
        }
        return null;
    },

    isEnvironmentalQuery: function (q) {
        const envKeywords = [
            "climate", "warming", "carbon", "co2", "greenhouse", "emission", "temp", "temperature", "weather",
            "forest", "tree", "jungle", "canopy", "wood", "deforestation", "logging", "reforest", "afforest",
            "ocean", "sea", "coral", "reef", "water", "river", "glacier", "ice", "arctic", "antarctica", "himalaya",
            "mountain", "marine", "plastic", "pollution", "animal", "species", "endangered", "wildlife", "biodiversity",
            "flora", "fauna", "extinction", "tiger", "elephant", "whale", "turtle", "polar", "bear", "panda", "rhino",
            "renewable", "solar", "wind", "energy", "clean", "sustainability", "eco", "recycle", "reuse", "waste",
            "footprint", "green", "conservation", "environment", "earth", "planet", "nature", "ecosystem", "habitat",
            "disaster", "flood", "hurricane", "cyclone", "drought", "wildfire", "smog", "aqi", "air", "repair", "restoration",
            "satellite", "telemetry", "ipcc", "data", "amazon", "sahara", "greenland", "delhi", "barrier", "everest", "nile",
            "congo", "wetland", "mangrove", "soil", "microplastic", "acidification", "bleaching", "heatwave", "smog"
        ];
        return envKeywords.some(kw => q.includes(kw));
    },

    getOffTopicResponse: function (userQuery) {
        return `<strong>🌿 Earth Memory Guardian Specialization</strong><br><br>
        Greetings! I am specialized specifically in <strong>Earth, nature, climate science, biodiversity, and planetary sustainability topics</strong>.<br><br>
        I noticed your question (<em>"${this.escapeHtml(userQuery)}"</em>) might be outside environmental science.<br><br>
        <strong>I would love to answer an environmental question for you! Try asking:</strong>
        <ul style="margin-top: 6px; padding-left: 20px;">
            <li>🌍 <em>"What is climate change?"</em></li>
            <li>🪸 <em>"Why are coral reefs important?"</em></li>
            <li>🏔️ <em>"Tell me about the Himalayas."</em></li>
            <li>🌊 <em>"How does plastic pollution affect oceans?"</em></li>
            <li>🐾 <em>"Tell me about endangered animals."</em></li>
            <li>🌱 <em>"What can I do to help the environment?"</em></li>
        </ul>`;
    },

    getGeneralEnvironmentalResponse: function (userQuery) {
        return `<strong>🌍 Earth Memory Guardian Diagnostic Analysis</strong><br><br>
        Thank you for your question about <em>"${this.escapeHtml(userQuery)}"</em>!<br><br>
        As Earth's memory network tracks environmental change across satellite imagery, atmosphere levels, and ecological health scores, maintaining natural ecosystem resilience is key to our planet's future.<br><br>
        <strong>Core Environmental Pillars:</strong>
        <ul style="margin-top: 4px; padding-left: 20px;">
            <li><strong>Atmospheric Balance:</strong> Reducing carbon emissions to curb climate warming.</li>
            <li><strong>Biosphere Protection:</strong> Safeguarding natural forests, oceans, and endangered species.</li>
            <li><strong>Sustainable Living:</strong> Reducing plastic consumption, conserving fresh water, and supporting clean energy.</li>
        </ul><br>
        Feel free to ask a more specific question about glaciers, coral reefs, renewable energy, climate change, or ways you can take action!`;
    },

    escapeHtml: function (str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
};

window.askAiQuestion = function (text) {
    window.EarthAiAssistant.askQuestion(text);
};

window.handleChatKeyPress = function (e) {
    if (e.key === "Enter") {
        window.submitChatFromInput();
    }
};

window.submitChatFromInput = function () {
    const input = document.getElementById("ai-chat-input");
    if (input && input.value) {
        window.EarthAiAssistant.askQuestion(input.value);
        input.value = "";
    }
};

