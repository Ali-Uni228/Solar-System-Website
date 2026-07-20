/**
 * DETAILS FEATURE
 * -------------------------------------------------------------
 * Handles the logic for displaying the detailed view of a planet
 * or the Sun. It populates the glass card with data.
 */

/**
 * Renders the detail view for a specific celestial body.
 * @param {string} id - The ID of the planet or 'sun'.
 */
function renderDetails(id) {
    let orbitalBody;

    // Determine if we are looking at the Sun or a Planet
    if (id === 'sun') {
        if (typeof SUN_DATA === 'undefined') {
            console.error("Details Feature: SUN_DATA missing.");
            return;
        }
        orbitalBody = SUN_DATA;
    } else {
        if (typeof PLANETS_DATA === 'undefined') {
            console.error("Details Feature: PLANETS_DATA missing.");
            return;
        }
        orbitalBody = PLANETS_DATA.find(p => p.id === id);
    }

    if (!orbitalBody) {
        console.error(`Details Feature: No body found for ID ${id}`);
        return;
    }

    const container = document.getElementById('detail-container');
    if (!container) return;

    // Create the gradient visual for the large display
    const visualStyle = `background: radial-gradient(circle at 30% 30%, ${orbitalBody.color}, #000);`;

    // Inject the HTML template
    container.innerHTML = `
        <!-- Custom Back Button handled by App Router -->
        <button class="back-btn" onclick="window.appContext.navigate('home')">← Back to Orbit</button>
        
        <div class="detail-content">
            <!-- Visual Representation -->
            <div class="big-planet-visual" style="${visualStyle}"></div>
            
            <!-- Textual Data -->
            <div>
                <h1>${orbitalBody.name}</h1>
                <p style="color: var(--accent-color); font-weight:700; margin-bottom: 1rem;">${orbitalBody.position}</p>
                <p style="font-size: 1.1rem; line-height: 1.6; color: #333;">${orbitalBody.description}</p>
                
                <!-- Stats Grid -->
                <div class="stats-grid">
                    <div class="stat-box">
                        <div class="stat-label">Distance from Sun</div>
                        <div class="stat-value">${orbitalBody.distance}</div>
                    </div>
                    <div class="stat-box">
                        <div class="stat-label">Age</div>
                        <div class="stat-value">${orbitalBody.age}</div>
                    </div>
                    <div class="stat-box">
                        <div class="stat-label">Moons</div>
                        <div class="stat-value">${orbitalBody.moons}</div>
                    </div>
                    <div class="stat-box">
                        <div class="stat-label">Life Potential</div>
                        <div class="stat-value">${orbitalBody.lifeSupport}</div>
                    </div>
                    <div class="stat-box">
                        <div class="stat-label">Discovery</div>
                        <div class="stat-value">${orbitalBody.discovery}</div>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Scroll to top to ensure visibility
    window.scrollTo(0, 0);
    console.log(`Details Feature: Rendered ${orbitalBody.name}`);
}

// Attach to specific global scope
window.features = window.features || {};
window.features.renderDetails = renderDetails;
