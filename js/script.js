/*
    MAIN SCRIPT
    Handles dynamic content loading and global interactions.
*/

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {

    // Check if we are on the planet details page
    if (window.location.pathname.includes('planet-details.html')) {
        loadPlanetDetails();
    }

});

// Function to load planet details based on URL param
function loadPlanetDetails() {
    const params = new URLSearchParams(window.location.search);
    const planetId = params.get('id');

    if (!planetId || !solarData.planets[planetId]) {
        alert('Planet not found! Redirecting to planets page.');
        window.location.href = 'planets.html';
        return;
    }

    const data = solarData.planets[planetId];

    // Update Page Title
    document.title = `${data.name} | Solar Explorer`;

    // Hero Section
    document.getElementById('planet-name').innerText = data.name;
    document.getElementById('planet-desc').innerText = data.desc;
    document.getElementById('planet-type').innerText = data.type;

    // Set Hero Image Class
    const orb = document.querySelector('.hero-orb');
    if (orb) {
        orb.className = `hero-orb planet-orb planet-${planetId}`;

        // Handle Saturn's Ring
        if (planetId === 'saturn') {
            const container = document.getElementById('planet-orb-container');
            if (container && !container.querySelector('.saturn-ring')) {
                const ring = document.createElement('div');
                ring.className = 'saturn-ring';
                container.appendChild(ring);
            }
        }
    }

    // Stats Grid
    document.getElementById('stat-distance').innerText = data.stats.distance;
    document.getElementById('stat-year').innerText = data.stats.year;
    document.getElementById('stat-day').innerText = data.stats.day;
    document.getElementById('stat-moons').innerText = data.stats.moons;
    document.getElementById('stat-radius').innerText = data.stats.radius;
    document.getElementById('stat-gravity').innerText = data.stats.gravity;

    // Fun Facts
    const factList = document.getElementById('fact-list');
    factList.innerHTML = ''; // Clear prev
    data.funFacts.forEach(fact => {
        const li = document.createElement('li');
        li.innerText = fact;
        factList.appendChild(li);
    });

    // Missions
    const missionContainer = document.getElementById('mission-list');
    missionContainer.innerHTML = '';
    data.missions.forEach(mission => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <h4 style="color: var(--accent-color);">${mission.name} (${mission.year})</h4>
            <div class="badge ${mission.status.toLowerCase()}">${mission.status}</div>
            <p>${mission.desc}</p>
        `;
        missionContainer.appendChild(div);
    });
}

// Helper for visuals
function getPlanetColor(id) {
    const colors = {
        mercury: 'radial-gradient(circle at 30% 30%, #A5A5A5, #000)',
        venus: 'radial-gradient(circle at 30% 30%, #E3BB76, #000)',
        earth: 'radial-gradient(circle at 30% 30%, #4F86F7, #000)',
        mars: 'radial-gradient(circle at 30% 30%, #FF6B6B, #000)',
        jupiter: 'radial-gradient(circle at 30% 30%, #D4A373, #000)',
        saturn: 'radial-gradient(circle at 30% 30%, #E0C36D, #000)',
        uranus: 'radial-gradient(circle at 30% 30%, #7DE3F4, #000)',
        neptune: 'radial-gradient(circle at 30% 30%, #3E64FF, #000)'
    };
    return colors[id] || '#ccc';
}

// Mobile Menu Toggle
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}
