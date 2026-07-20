/**
 * HOME FEATURE
 * -------------------------------------------------------------
 * Responsible for rendering the main Solar System view using the
 * provided data.js. It builds the interactive grid of planets
 * and the Sun.
 */

// We rely on the global PLANETS_DATA and showPlanetDetails available in the app scope
// Ideally in a modern build system these would be imports, but for vanilla JS
// we assume they are loaded.

/**
 * Initializes the Solar System visualization.
 * It finds the grid container and populates it with planets.
 */
function initHomeFeature() {
    const planetsGrid = document.querySelector('.planets-grid');
    if (!planetsGrid) {
        console.warn("Home Feature: .planets-grid not found, skipping init.");
        return;
    }

    // Attach listener to the Sun for Detail View
    const sunContainer = document.querySelector('.sun-container');
    if (sunContainer) {
        // We use a global helper 'appNavigateToDetails' exposed by app.js 
        // to keep dependencies loose or direct function call if global.
        sunContainer.onclick = () => window.appContext.showDetails('sun');
    }

    planetsGrid.innerHTML = '';

    // Check if data is loaded
    if (typeof PLANETS_DATA === 'undefined') {
        console.error("Home Feature: PLANETS_DATA is missing!");
        planetsGrid.innerHTML = '<p style="color:white;">Error loading planetary data.</p>';
        return;
    }

    // Loop through each planet and create a card
    PLANETS_DATA.forEach(planet => {
        const planetEl = document.createElement('div');
        planetEl.className = 'planet-item';

        // When clicked, tell the main app to show details for this planet ID
        planetEl.onclick = () => window.appContext.showDetails(planet.id);

        // Create a visual fallback (gradient) based on planet color
        const visualStyle = `background: radial-gradient(circle at 30% 30%, ${planet.color}, #000);`;

        planetEl.innerHTML = `
            <div class="planet-visual" style="${visualStyle}"></div>
            <div class="planet-name">${planet.name}</div>
        `;
        planetsGrid.appendChild(planetEl);
    });

    console.log("Home Feature: Initialized successfully.");
}

// Attach to specific global scope for app.js to call
window.features = window.features || {};
window.features.initHome = initHomeFeature;
