/**
 * MAIN APP CONTROLLER
 * -------------------------------------------------------------
 * This file acts as the Entry Point and Router.
 * It manages the global state (current view) and orchestrates 
 * the loading of features.
 */

// Global App Context for features to use
window.appContext = {
    navigate: switchView,
    showDetails: showDetailsView
};

// DOM Elements cache
const views = {
    home: document.getElementById('solar-system-view'),
    details: document.getElementById('planet-detail-view'),
    bodies: document.getElementById('space-bodies-view')
};

const navLinks = document.querySelectorAll('.nav-btn');

/**
 * App Initialization
 * Runs when DOM is ready.
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log("App: Initializing...");

    // Cache DOM elements again in case they weren't ready
    views.home = document.getElementById('solar-system-view');
    views.details = document.getElementById('planet-detail-view');
    views.bodies = document.getElementById('space-bodies-view');

    // Initialize Features
    if (window.features && window.features.initHome) {
        window.features.initHome();
    }
    if (window.features && window.features.initArticles) {
        window.features.initArticles();
    }

    // Setup Navigation Listeners
    setupNavigation();
});

/**
 * Sets up click listeners for the Navbar buttons.
 */
function setupNavigation() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const viewTarget = e.target.dataset.view;
            if (viewTarget) {
                switchView(viewTarget);
            }
        });
    });
}

/**
 * Switches the main view area.
 * @param {string} viewName - 'home', 'details', or 'bodies'
 */
function switchView(viewName) {
    console.log(`App: Switching to view '${viewName}'`);

    // Hide all views
    Object.values(views).forEach(el => {
        if (el) el.style.display = 'none';
    });

    // Determine which view to show
    if (viewName === 'home') {
        if (views.home) views.home.style.display = 'flex';
        updateNavHighlight('home');
    }
    else if (viewName === 'details') {
        if (views.details) views.details.style.display = 'block';
        // Details doesn't have a nav button, so maybe clear highlight or keep 'home'?
        updateNavHighlight(''); // Removing highlight
    }
    else if (viewName === 'bodies') {
        if (views.bodies) views.bodies.style.display = 'block';
        updateNavHighlight('bodies');
    }
}

/**
 * Special handler to open the Details view with specific data.
 * @param {string} id - Planet/Sun ID
 */
function showDetailsView(id) {
    // Call the details feature to render the content
    if (window.features && window.features.renderDetails) {
        window.features.renderDetails(id);
        switchView('details');
    } else {
        console.error("App: Details feature not loaded.");
    }
}

/**
 * Updates the active class on the navbar.
 */
function updateNavHighlight(view) {
    navLinks.forEach(l => l.classList.remove('active'));
    const btn = document.querySelector(`[data-view="${view}"]`);
    if (btn) btn.classList.add('active');
}
