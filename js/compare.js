/* ==========================================================================
   COMPARE LOGIC
   Handles planet data and DOM updates
   ========================================================================== */

// 1. The Data (So it works even if you don't have a database)
const planetsData = [
    {
        id: "mercury",
        name: "Mercury",
        color: "#A5A5A5",
        diameter: "4,880 km",
        distance: "57.9 million km",
        temp: "167°C",
        year: "88 Earth days"
    },
    {
        id: "venus",
        name: "Venus",
        color: "#E3BB76",
        diameter: "12,104 km",
        distance: "108.2 million km",
        temp: "464°C",
        year: "225 Earth days"
    },
    {
        id: "earth",
        name: "Earth",
        color: "#22A6B3",
        diameter: "12,742 km",
        distance: "149.6 million km",
        temp: "15°C",
        year: "365.25 days"
    },
    {
        id: "mars",
        name: "Mars",
        color: "#EB4D4B",
        diameter: "6,779 km",
        distance: "227.9 million km",
        temp: "-65°C",
        year: "687 Earth days"
    },
    {
        id: "jupiter",
        name: "Jupiter",
        color: "#F9CA24",
        diameter: "139,820 km",
        distance: "778.5 million km",
        temp: "-110°C",
        year: "12 Earth years"
    },
    {
        id: "saturn",
        name: "Saturn",
        color: "#F0932B",
        diameter: "116,460 km",
        distance: "1.4 billion km",
        temp: "-140°C",
        year: "29 Earth years"
    },
    {
        id: "uranus",
        name: "Uranus",
        color: "#7ED6DF",
        diameter: "50,724 km",
        distance: "2.9 billion km",
        temp: "-195°C",
        year: "84 Earth years"
    },
    {
        id: "neptune",
        name: "Neptune",
        color: "#4834D4",
        diameter: "49,244 km",
        distance: "4.5 billion km",
        temp: "-200°C",
        year: "165 Earth years"
    }
];

// 2. Select Elements
const selectLeft = document.getElementById('select-left');
const selectRight = document.getElementById('select-right');
const statsLeft = document.getElementById('stats-left');
const statsRight = document.getElementById('stats-right');
const imgLeft = document.getElementById('img-container-left');
const imgRight = document.getElementById('img-container-right');

// 3. Populate Dropdowns
function initDropdowns() {
    planetsData.forEach(planet => {
        // Create option for left
        let opt1 = document.createElement('option');
        opt1.value = planet.id;
        opt1.textContent = planet.name;
        selectLeft.appendChild(opt1);

        // Create option for right
        let opt2 = document.createElement('option');
        opt2.value = planet.id;
        opt2.textContent = planet.name;
        selectRight.appendChild(opt2);
    });

    // Set defaults (e.g., Earth vs Mars)
    selectLeft.value = "earth";
    selectRight.value = "mars";

    // Initial Render
    updatePanel('left');
    updatePanel('right');
}

// 4. Update Function
function updatePanel(side) {
    const selector = side === 'left' ? selectLeft : selectRight;
    const statsContainer = side === 'left' ? statsLeft : statsRight;
    const imgContainer = side === 'left' ? imgLeft : imgRight;

    const planetId = selector.value;
    const planet = planetsData.find(p => p.id === planetId);

    if (!planet) return;

    // A. Generate Actual Animated Planet Visual
    imgContainer.innerHTML = `
        <div class="planet-visual-wrapper">
            <div class="planet-orb planet-${planetId}"></div>
            ${planetId === 'saturn' ? '<div class="saturn-ring"></div>' : ''}
        </div>
        <h2 style="color: ${planet.color};">${planet.name}</h2>
    `;

    // B. Generate Stats List
    statsContainer.innerHTML = `
        <div class="stat-row">
            <span class="stat-label">Diameter</span>
            <span class="stat-value">${planet.diameter}</span>
        </div>
        <div class="stat-row">
            <span class="stat-label">Distance (Sun)</span>
            <span class="stat-value">${planet.distance}</span>
        </div>
        <div class="stat-row">
            <span class="stat-label">Avg Temp</span>
            <span class="stat-value">${planet.temp}</span>
        </div>
        <div class="stat-row">
            <span class="stat-label">Year Length</span>
            <span class="stat-value">${planet.year}</span>
        </div>
    `;
}

// 5. Add Event Listeners
selectLeft.addEventListener('change', () => updatePanel('left'));
selectRight.addEventListener('change', () => updatePanel('right'));

// 6. Start
initDropdowns();