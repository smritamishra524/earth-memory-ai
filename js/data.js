/**
 * EARTH MEMORY NETWORK - DATASET & PROCEDURAL ENGINE
 * Detailed environmental telemetry, satellite timelines (1995-2026),
 * predictions (2030-2050), and dynamic location data generation.
 */

window.EarthData = {
    // Featured Demo Locations
    locations: {
        "amazon": {
            id: "amazon",
            name: "Amazon Rainforest",
            country: "Brazil / South America",
            coords: "-3.4653, -62.2159",
            ecosystem: "Tropical Rainforest Biome",
            tagline: "The lungs of the Earth experiencing deforestation vectors & microclimate shifts.",
            healthScore: 58,
            status: "MODERATE RISK",
            summary: "Canopy density has decreased by 1.4% annually over the last two decades. Reduced moisture recycling threatens rainforest transition into degradation savannas.",
            metrics: {
                forestCover: { val: "68.4%", change: "-22.4%", status: "danger", insight: "Lost 4.2M ha canopy since 1995" },
                urbanGrowth: { val: "14.2%", change: "+145%", status: "warning", insight: "Agricultural roads expanded 3.2x" },
                waterBodies: { val: "84.1%", change: "-12.8%", status: "warning", insight: "Amazon basin discharge down 8%" },
                temperature: { val: "+1.8°C", change: "+0.4°C/decade", status: "danger", insight: "Microclimate warming elevated" },
                rainfall: { val: "1,850 mm", change: "-15%", status: "warning", insight: "Dry season extended by 3 weeks" },
                airQuality: { val: "72 AQI", change: "+18 during fires", status: "warning", insight: "Seasonal biomass smoke spikes" },
                floodRisk: { val: "42%", change: "+14%", status: "warning", insight: "Flash flooding along cleared rivers" },
                biodiversity: { val: "64/100", change: "-18%", status: "danger", insight: "Endemic species habitat fragmentation" }
            },
            satelliteImages: {
                1995: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
                2000: "https://images.unsplash.com/photo-1511497584788-8767611136f6?q=80&w=1200&auto=format&fit=crop",
                2005: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1200&auto=format&fit=crop",
                2010: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop",
                2015: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
                2020: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
                2026: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop"
            },
            timelineExplanations: {
                1995: "Pristine dense canopy baseline. Pristine forest blocks intact across 91% of territorial area.",
                2000: "Initial arterial highway construction cuts through central basin, sparking logging corridors.",
                2005: "Soy and cattle farming clearing accelerates in Mato Grosso arc of deforestation.",
                2010: "Severe drought year causes fires to spill into undisturbed primary forest stands.",
                2015: "Satellite monitoring improves, showing 18% overall canopy volume loss since baseline.",
                2020: "Record dry season fire alerts. Canopy transpiration moisture recycling declines by 11%.",
                2026: "Current satellite telemetry: Deforestation perimeter encroaching into indigenous reserves. Immediate restoration needed."
            },
            predictions: {
                2030: { score: 52, temp: "+2.1°C", forest: "62.0%", flood: "48%", confidence: "92%" },
                2035: { score: 46, temp: "+2.4°C", forest: "57.5%", flood: "54%", confidence: "88%" },
                2040: { score: 41, temp: "+2.8°C", forest: "52.0%", flood: "61%", confidence: "84%" },
                2050: { score: 34, temp: "+3.4°C", forest: "44.0%", flood: "72%", confidence: "79%" }
            },
            repairDefaults: {
                trees: 35000,
                wetlands: 15000,
                vehicles: 40,
                renewable: 70,
                industrial: 50,
                rainwater: 45,
                plastic: 60
            }
        },

        "delhi": {
            id: "delhi",
            name: "Delhi National Capital Region",
            country: "India",
            coords: "28.6139, 77.2090",
            ecosystem: "Urban Megacity Biome",
            tagline: "Rapid urban footprint expansion facing extreme seasonal AQI & thermal island stress.",
            healthScore: 36,
            status: "HIGH RISK",
            summary: "Built-up surface area expanded by 280% since 1995. High particulate concentration (PM2.5) and groundwater table depletion represent critical vulnerabilities.",
            metrics: {
                forestCover: { val: "12.1%", change: "-8.4%", status: "danger", insight: "Urban green spaces fragmented" },
                urbanGrowth: { val: "74.8%", change: "+280%", status: "danger", insight: "Concrete footprint tripled" },
                waterBodies: { val: "4.2%", change: "-42.0%", status: "danger", insight: "Yamuna floodplain encroachment" },
                temperature: { val: "+2.6°C", change: "+0.6°C/decade", status: "danger", insight: "Urban Heat Island effect intense" },
                rainfall: { val: "715 mm", change: "-12%", status: "warning", insight: "Erratic monsoon downpours" },
                airQuality: { val: "285 AQI", change: "Unhealthy / Hazardous", status: "danger", insight: "Stubble burning & vehicular exhaust" },
                floodRisk: { val: "68%", change: "+32%", status: "danger", insight: "Drainage overload during monsoons" },
                biodiversity: { val: "32/100", change: "-34%", status: "danger", insight: "Avian & wetland fauna loss" }
            },
            satelliteImages: {
                1995: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop",
                2000: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1200&auto=format&fit=crop",
                2005: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=1200&auto=format&fit=crop",
                2010: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?q=80&w=1200&auto=format&fit=crop",
                2015: "https://images.unsplash.com/photo-1583209814683-c023dd293cc6?q=80&w=1200&auto=format&fit=crop",
                2020: "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?q=80&w=1200&auto=format&fit=crop",
                2026: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1200&auto=format&fit=crop"
            },
            timelineExplanations: {
                1995: "Delhi NCR urban fringe surrounded by agricultural fields & Ridge forests.",
                2000: "Gurugram & Noida sub-cities begin massive industrial & residential expansion.",
                2005: "Metro transit grid deployment starts; vehicle density accelerates rapidly.",
                2010: "Commonwealth Games development converts wetlands along Yamuna riverbank.",
                2015: "Winter smog episodes become annual emergency alerts; AQI exceeds 400.",
                2020: "Lockdown telemetry shows temporary 60% drop in AQI, proving potential for recovery.",
                2026: "Current satellite analysis: Severe Urban Heat Island anomaly (+4.2°C core vs perimeter)."
            },
            predictions: {
                2030: { score: 32, temp: "+2.9°C", forest: "10.5%", flood: "74%", confidence: "94%" },
                2035: { score: 28, temp: "+3.3°C", forest: "9.0%", flood: "80%", confidence: "90%" },
                2040: { score: 24, temp: "+3.7°C", forest: "7.8%", flood: "86%", confidence: "86%" },
                2050: { score: 19, temp: "+4.4°C", forest: "6.0%", flood: "92%", confidence: "81%" }
            },
            repairDefaults: {
                trees: 45000,
                wetlands: 20000,
                vehicles: 65,
                renewable: 80,
                industrial: 70,
                rainwater: 75,
                plastic: 80
            }
        },

        "himalayas": {
            id: "himalayas",
            name: "Himalayan Glacial Ecosystem",
            country: "Nepal / India / Tibet",
            coords: "27.9881, 86.9250",
            ecosystem: "Alpine & Cryosphere Biome",
            tagline: "The Water Tower of Asia facing rapid glacial retreat and outburst flood risks.",
            healthScore: 62,
            status: "MODERATE RISK",
            summary: "Glaciers across the Hindu Kush Himalayas are losing ice mass 65% faster than in the 1990s, endangering downstream freshwater security for 1.9 billion people.",
            metrics: {
                forestCover: { val: "34.5%", change: "-6.2%", status: "warning", insight: "Tree line shifting upward" },
                urbanGrowth: { val: "8.4%", change: "+95%", status: "warning", insight: "Hill station infrastructure buildout" },
                waterBodies: { val: "Glacial Ice", change: "-28.4%", status: "danger", insight: "Glacial lakes expanding, ice retreating" },
                temperature: { val: "+2.1°C", change: "+0.5°C/decade", status: "danger", insight: "High-altitude warming amplification" },
                rainfall: { val: "1,420 mm", change: "+18% intense spikes", status: "warning", insight: "Cloudburst frequency doubled" },
                airQuality: { val: "42 AQI", change: "Good baseline", status: "emerald", insight: "Clean high-altitude air" },
                floodRisk: { val: "76%", change: "+48%", status: "danger", insight: "Glacial Lake Outburst Floods (GLOF)" },
                biodiversity: { val: "71/100", change: "-12%", status: "warning", insight: "Snow leopard & alpine habitat displacement" }
            },
            satelliteImages: {
                1995: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop",
                2000: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop",
                2005: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
                2010: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?q=80&w=1200&auto=format&fit=crop",
                2015: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop",
                2020: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1200&auto=format&fit=crop",
                2026: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop"
            },
            timelineExplanations: {
                1995: "Glaciers exhibit thick snout positions and low supraglacial pond formation.",
                2000: "Temperature anomaly begins accelerating at altitudes above 4,000 meters.",
                2005: "Imja and Tsho Rolpa glacial lakes expand by over 40% in surface area.",
                2010: "Black carbon deposit telemetry shows dust from plains settling on snowpack.",
                2015: "Major cloudburst events hit Uttarakhand & Nepal, damaging river valleys.",
                2020: "Glacial thinning rate reaches 0.52 meters per year across central Himalayas.",
                2026: "Current state: 2,100+ supraglacial lakes identified as potential outburst threats."
            },
            predictions: {
                2030: { score: 57, temp: "+2.4°C", forest: "33.0%", flood: "80%", confidence: "91%" },
                2035: { score: 51, temp: "+2.8°C", forest: "31.5%", flood: "85%", confidence: "87%" },
                2040: { score: 44, temp: "+3.2°C", forest: "29.0%", flood: "90%", confidence: "83%" },
                2050: { score: 35, temp: "+4.0°C", forest: "25.0%", flood: "95%", confidence: "78%" }
            },
            repairDefaults: {
                trees: 20000,
                wetlands: 10000,
                vehicles: 30,
                renewable: 85,
                industrial: 40,
                rainwater: 50,
                plastic: 50
            }
        },

        "sundarbans": {
            id: "sundarbans",
            name: "Sundarbans Delta Biome",
            country: "India / Bangladesh",
            coords: "21.9497, 89.1833",
            ecosystem: "Coastal Mangrove Biome",
            tagline: "The world's largest mangrove forest buffering coastal cyclones & sea level rise.",
            healthScore: 51,
            status: "HIGH RISK",
            summary: "Sea level rise in the Bay of Bengal (3.1 mm/yr) combined with severe super-cyclones threatens mangrove barrier resilience and Royal Bengal Tiger habitat.",
            metrics: {
                forestCover: { val: "54.2%", change: "-14.5%", status: "danger", insight: "Mangrove loss along seaward edge" },
                urbanGrowth: { val: "18.6%", change: "+85%", status: "warning", insight: "Aquaculture & embankment clearing" },
                waterBodies: { val: "41.8%", change: "Salinity +38%", status: "danger", insight: "Upstream freshwater flow reduced" },
                temperature: { val: "+1.6°C", change: "+0.3°C/decade", status: "warning", insight: "Bay of Bengal SST warming" },
                rainfall: { val: "1,920 mm", change: "Extreme Cyclones", status: "danger", insight: "Super-cyclones Amphan/Remal impact" },
                airQuality: { val: "58 AQI", change: "Moderate", status: "emerald", insight: "Deltaic wind dispersion" },
                floodRisk: { val: "88%", change: "+24%", status: "danger", insight: "Tidal surges inundate islands" },
                biodiversity: { val: "55/100", change: "-22%", status: "danger", insight: "Estuarine fish & tiger range loss" }
            },
            satelliteImages: {
                1995: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
                2000: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop",
                2005: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop",
                2010: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1200&auto=format&fit=crop",
                2015: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
                2020: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1200&auto=format&fit=crop",
                2026: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"
            },
            timelineExplanations: {
                1995: "Continuous green mangrove fringe shielding southern coastal delta.",
                2000: "Shrimp farming expansion leads to localized saltwater intrusion ponds.",
                2005: "Cyclone Sidr inflicts severe canopy breakage across 25% of reserved forest.",
                2010: "Ghoramara & Lohachara islands experience significant land erosion into sea.",
                2015: "Upstream dam diversions reduce sweet water discharge, elevating soil salinity.",
                2020: "Super Cyclone Amphan surges 5 meters deep into deltaic settlements.",
                2026: "Current state: Active mangrove restoration programs combating coastal erosion."
            },
            predictions: {
                2030: { score: 46, temp: "+1.9°C", forest: "50.0%", flood: "91%", confidence: "90%" },
                2035: { score: 40, temp: "+2.2°C", forest: "45.0%", flood: "94%", confidence: "86%" },
                2040: { score: 33, temp: "+2.6°C", forest: "39.0%", flood: "97%", confidence: "82%" },
                2050: { score: 25, temp: "+3.2°C", forest: "31.0%", flood: "99%", confidence: "77%" }
            },
            repairDefaults: {
                trees: 50000,
                wetlands: 35000,
                vehicles: 25,
                renewable: 75,
                industrial: 45,
                rainwater: 60,
                plastic: 70
            }
        },

        "reef": {
            id: "reef",
            name: "Great Barrier Reef",
            country: "Australia",
            coords: "-18.1562, 147.4859",
            ecosystem: "Marine Coral Reef Biome",
            tagline: "World's largest coral reef structure impacted by marine heatwaves & mass bleaching.",
            healthScore: 48,
            status: "HIGH RISK",
            summary: "Six mass bleaching events since 1998 have impacted over 80% of coral habitats. Marine ocean heatwaves threaten hard coral recovery cycles.",
            metrics: {
                forestCover: { val: "N/A (Marine)", change: "Coral -35%", status: "danger", insight: "Hard coral cover severely degraded" },
                urbanGrowth: { val: "Coastal 12%", change: "+45%", status: "warning", insight: "Agricultural runoff into lagoon" },
                waterBodies: { val: "SST +1.2°C", change: "Heatwaves +2.4°C", status: "danger", insight: "Thermal anomaly triggers bleaching" },
                temperature: { val: "29.4°C SST", change: "+0.35°C/dec", status: "danger", insight: "Ocean acidification pH dropping" },
                rainfall: { val: "Coastal 1,600mm", change: "Plume events", status: "warning", insight: "Sediment runoff smothers corals" },
                airQuality: { val: "25 AQI", change: "Pristine", status: "emerald", insight: "Oceanic atmosphere" },
                floodRisk: { val: "Storm Surge 65%", change: "+20%", status: "warning", insight: "Cyclonic wave damage to reef crest" },
                biodiversity: { val: "49/100", change: "-31%", status: "danger", insight: "Reef fish species diversity loss" }
            },
            satelliteImages: {
                1995: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
                2000: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
                2005: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
                2010: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
                2015: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
                2020: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
                2026: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop"
            },
            timelineExplanations: {
                1995: "Vibrant coral reef framework with high structural complexity.",
                2000: "First widespread mass coral bleaching event logged during 1998 El Niño.",
                2005: "Crown-of-thorns starfish outbreak preys on recovering Acropora corals.",
                2010: "Severe Tropical Cyclone Yasi damages southern reef sectors.",
                2016: "Back-to-back 2016/2017 thermal heatwaves kill 30% of shallow hard corals.",
                2020: "First recorded mass bleaching spanning all three major geographic sectors.",
                2026: "Current state: Selective heat-tolerant coral seeding trials underway."
            },
            predictions: {
                2030: { score: 42, temp: "+1.5°C SST", forest: "Coral 30%", flood: "70%", confidence: "93%" },
                2035: { score: 35, temp: "+1.9°C SST", forest: "Coral 22%", flood: "76%", confidence: "89%" },
                2040: { score: 27, temp: "+2.3°C SST", forest: "Coral 14%", flood: "84%", confidence: "85%" },
                2050: { score: 18, temp: "+3.0°C SST", forest: "Coral 6%", flood: "92%", confidence: "80%" }
            },
            repairDefaults: {
                trees: 15000,
                wetlands: 25000,
                vehicles: 35,
                renewable: 85,
                industrial: 60,
                rainwater: 40,
                plastic: 85
            }
        }
    },

    // Environmental Telemetry News Feed Items
    news: [
        { id: 1, title: "Amazon Reforestation Corridor Reaches 10,000 Hectares Milestone", time: "2 hours ago", source: "Earth AI Telemetry" },
        { id: 2, title: "Himalayan Glacial Outburst Lakes Monitored via Sentinel-2 Satellite", time: "5 hours ago", source: "Cryosphere Watch" },
        { id: 3, title: "Delhi NCR Deploys Micro-Forest Canopy to Combat Heat Island Effect", time: "1 day ago", source: "Urban Ecology Lab" },
        { id: 4, title: "Sundarbans Mangrove Bio-Shield Proves Effective Against Tidal Surges", time: "2 days ago", source: "Coastal Science" }
    ],

    /**
     * Procedurally generate realistic environmental telemetry for ANY user-queried location
     */
    getOrGenerateLocationData: function (query) {
        if (!query) return this.locations["amazon"];

        const key = query.toLowerCase().trim();

        // Exact match check
        for (let id in this.locations) {
            if (id === key || this.locations[id].name.toLowerCase().includes(key)) {
                return this.locations[id];
            }
        }

        // Procedural generation for any unlisted place
        const hash = key.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const baseScore = Math.min(88, Math.max(28, (hash % 60) + 30));
        const formattedName = query.charAt(0).toUpperCase() + query.slice(1);

        const generatedData = {
            id: key.replace(/\s+/g, '-'),
            name: `${formattedName} Region`,
            country: "Global Earth Telemetry Zone",
            coords: `${((hash % 180) - 90).toFixed(4)}, ${((hash % 360) - 180).toFixed(4)}`,
            ecosystem: "Analyzed Terrestrial / Coastal Biome",
            tagline: `Dynamic AI satellite analytics for ${formattedName}.`,
            healthScore: baseScore,
            status: baseScore > 75 ? "HEALTHY" : (baseScore > 50 ? "MODERATE RISK" : "HIGH RISK"),
            summary: `Automated satellite diagnosis for ${formattedName}: Environmental score calculated at ${baseScore}/100 based on land-use changes, vegetation indices (NDVI), and thermal anomalies since 1995.`,
            metrics: {
                forestCover: { val: `${Math.round(baseScore * 0.7)}%`, change: `-${(hash % 15 + 3)}%`, status: baseScore > 60 ? "emerald" : "warning", insight: "Canopy density derived from Landsat 8" },
                urbanGrowth: { val: `${Math.round(100 - baseScore * 0.8)}%`, change: `+${(hash % 120 + 30)}%`, status: "warning", insight: "Built-up area expansion metric" },
                waterBodies: { val: `${Math.round((hash % 40) + 20)}%`, change: `-${(hash % 10 + 2)}%`, status: "warning", insight: "Surface moisture index (NDWI)" },
                temperature: { val: `+${((hash % 25) / 10 + 0.8).toFixed(1)}°C`, change: "+0.3°C/dec", status: "danger", insight: "Thermal anomaly vs baseline" },
                rainfall: { val: `${(hash % 1200) + 600} mm`, change: "Variable", status: "warning", insight: "Annual precipitation telemetry" },
                airQuality: { val: `${Math.round((100 - baseScore) * 2.2 + 20)} AQI`, change: "Particulate index", status: baseScore > 60 ? "emerald" : "danger", insight: "Atmospheric aerosol optical depth" },
                floodRisk: { val: `${Math.round((100 - baseScore) * 0.75 + 10)}%`, change: "+12%", status: "warning", insight: "Inundation vulnerability model" },
                biodiversity: { val: `${baseScore}/100`, change: "-14%", status: baseScore > 60 ? "emerald" : "danger", insight: "Habitat connectivity score" }
            },
            satelliteImages: {
                1995: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
                2000: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
                2005: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
                2010: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop",
                2015: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1200&auto=format&fit=crop",
                2020: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop",
                2026: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop"
            },
            timelineExplanations: {
                1995: `Satellite baseline recorded for ${formattedName}. Vegetation and water features intact.`,
                2000: `Early industrial & infrastructural development registered across peripheral boundaries.`,
                2005: `Land-use shifts observed as agricultural and residential footprint expands.`,
                2010: `Thermal anomalies increase during summer months as surface albedo alters.`,
                2015: `Extreme weather events cause measurable fluctuations in local moisture retention.`,
                2020: `Satellite telemetry indicates elevated stress on regional green canopy.`,
                2026: `Current state for ${formattedName}: Immediate intervention via Earth Repair Lab recommended.`
            },
            predictions: {
                2030: { score: Math.max(10, baseScore - 5), temp: "+1.9°C", forest: "Decreasing", flood: "38%", confidence: "90%" },
                2035: { score: Math.max(10, baseScore - 11), temp: "+2.3°C", forest: "Fragmented", flood: "46%", confidence: "86%" },
                2040: { score: Math.max(10, baseScore - 18), temp: "+2.8°C", forest: "Critical", flood: "55%", confidence: "82%" },
                2050: { score: Math.max(10, baseScore - 26), temp: "+3.5°C", forest: "Depleted", flood: "68%", confidence: "76%" }
            },
            repairDefaults: {
                trees: 30000,
                wetlands: 15000,
                vehicles: 40,
                renewable: 70,
                industrial: 50,
                rainwater: 50,
                plastic: 60
            }
        };

        return generatedData;
    }
};
