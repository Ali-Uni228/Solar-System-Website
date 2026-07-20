
// DOM Elements
const navDropdown = document.getElementById('navDropdown');
let currentViewId = 'landing-view'; // Default

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Populate grids
    renderPlanets();
    renderDwarfs();
    renderArticles();
    renderEbooks();
    renderAstronomers();

    // Default view
    switchView('landing');

    // Sun Click
    const sun = document.querySelector('.sun-container');
    if (sun) sun.onclick = () => showSharedDetails('sun');
});

// Toggle Hamburger
function toggleMenu() {
    navDropdown.classList.toggle('active');
}

// Router
function switchView(viewName) {
    // Hide all views
    document.querySelectorAll('.sub-view, #landing-view').forEach(el => {
        el.style.display = 'none';
    });

    // Close menu if open
    navDropdown.classList.remove('active');

    // Determine target ID
    let targetId = '';
    if (viewName === 'landing') targetId = 'landing-view';
    else if (viewName === 'solar') targetId = 'solar-view';
    else if (viewName === 'dwarfs') targetId = 'dwarfs-view';
    else if (viewName === 'articles') targetId = 'articles-view';
    else if (viewName === 'ebooks') targetId = 'ebooks-view';
    else if (viewName === 'astronomers') targetId = 'astronomers-view';
    else if (viewName === 'qna') targetId = 'qna-view';
    else if (viewName === 'about') targetId = 'about-view';
    else if (viewName === 'details') targetId = 'detail-view';

    const targetEl = document.getElementById(targetId);
    if (targetEl) {
        targetEl.style.display = 'block';
        currentViewId = targetId; // Track for "Back" history
        window.scrollTo(0, 0);
    }
}

// RENDER FUNCTION: Planets
function renderPlanets() {
    const grid = document.querySelector('.planets-grid');
    if (!grid) return;
    grid.innerHTML = '';
    PLANETS_DATA.forEach(p => {
        const el = document.createElement('div');
        el.className = 'planet-item';
        el.onclick = () => showSharedDetails(p.id);
        el.innerHTML = `
            <div class="card-visual" style="background: radial-gradient(circle at 30% 30%, ${p.color}, #000);"></div>
            <div class="card-title">${p.name}</div>
        `;
        grid.appendChild(el);
    });
}

// RENDER FUNCTION: Dwarfs
function renderDwarfs() {
    const grid = document.querySelector('.dwarfs-grid');
    if (!grid) return;
    grid.innerHTML = '';
    DWARF_PLANETS_DATA.forEach(p => {
        const el = document.createElement('div');
        el.className = 'planet-item'; // Reuse
        el.onclick = () => showSharedDetails(p.id);
        el.innerHTML = `
            <div class="card-visual" style="background: radial-gradient(circle at 30% 30%, ${p.color}, #000);"></div>
            <div class="card-title">${p.name}</div>
            <div class="card-subtitle">${p.position}</div>
        `;
        grid.appendChild(el);
    });
}

// RENDER FUNCTION: Articles
function renderArticles() {
    const grid = document.querySelector('.articles-grid');
    if (!grid) return;
    grid.innerHTML = '';
    ARTICLES_DATA.forEach(val => {
        const el = document.createElement('div');
        el.className = 'article-card';
        el.onclick = () => showSharedDetails(val.id, 'article');
        el.innerHTML = `
             <div class="card-visual" style="background: linear-gradient(135deg, #444, #111); border-radius: 12px; height: 120px; width: 100%;"></div>
             <div class="card-title" style="margin-top: 1rem;">${val.title}</div>
             <div class="card-subtitle">${val.category}</div>
        `;
        grid.appendChild(el);
    });
}

// RENDER FUNCTION: Ebooks
function renderEbooks() {
    const grid = document.querySelector('.ebooks-grid');
    if (!grid) return;
    grid.innerHTML = '';
    EBOOKS_DATA.forEach(val => {
        const el = document.createElement('div');
        el.className = 'ebook-card';
        el.onclick = () => showSharedDetails(val.id, 'book');
        el.innerHTML = `
             <div class="card-visual" style="background: linear-gradient(45deg, ${val.coverColor}, #111); border-radius: 4px; width: 80px; height: 120px;"></div>
             <div class="card-title" style="margin-top: 1rem;">${val.title}</div>
             <div class="card-subtitle">${val.author}</div>
        `;
        grid.appendChild(el);
    });
}

// RENDER FUNCTION: Astronomers
function renderAstronomers() {
    const grid = document.querySelector('.astronomers-grid');
    if (!grid) return;
    grid.innerHTML = '';
    ASTRONOMERS_DATA.forEach(val => {
        const el = document.createElement('div');
        el.className = 'astronomer-card';
        // Logic to show detail optional, but we can make them clickable too
        el.onclick = () => showSharedDetails(val.id, 'astronomer');
        el.innerHTML = `
             <div class="card-visual" style="background: radial-gradient(circle, ${val.imageColor}, #000);"></div>
             <div class="card-title">${val.name}</div>
             <div class="card-subtitle">${val.era}</div>
        `;
        grid.appendChild(el);
    });
}

// SHARED DETAILS LOGIC (The "Cool Card" everywhere)
function showSharedDetails(id, type = 'planet') {
    // Determine data source
    let data;
    let visualStyle = '';
    let visualClass = 'detail-visual-large';
    let subtitle = '';

    if (id === 'sun') {
        data = SUN_DATA;
        visualStyle = `background: radial-gradient(circle, ${data.color}, #f57209); box-shadow: 0 0 100px ${data.color}; animation: glow 2s infinite alternate;`;
        subtitle = "Star Type: Yellow Dwarf";
    } else {
        // Try Planet
        data = PLANETS_DATA.find(x => x.id === id);
        if (data) {
            visualStyle = `background: radial-gradient(circle at 30% 30%, ${data.color}, #000);`;
            subtitle = data.position;
        } else {
            // Try Dwarf
            data = DWARF_PLANETS_DATA.find(x => x.id === id);
            if (data) {
                visualStyle = `background: radial-gradient(circle at 30% 30%, ${data.color}, #000);`;
                subtitle = data.position;
            } else {
                // Try Article
                data = ARTICLES_DATA.find(x => x.id == id); // Loose equality for numbers
                if (data) {
                    visualStyle = `background: linear-gradient(135deg, #444, #111); border-radius: 12px;`;
                    subtitle = data.category + " | " + data.date;
                    visualClass = ''; // Reset shape
                } else {
                    // Try Book
                    data = EBOOKS_DATA.find(x => x.id === id);
                    if (data) {
                        visualStyle = `background: linear-gradient(45deg, ${data.coverColor}, #111); border-radius: 8px; width: 140px; height: 200px;`;
                        subtitle = "Author: " + data.author;
                        visualClass = '';
                    } else {
                        // Astronomer
                        data = ASTRONOMERS_DATA.find(x => x.id === id);
                        if (data) {
                            visualStyle = `background: radial-gradient(circle, ${data.imageColor}, #000);`;
                            subtitle = data.contribution + " (" + data.era + ")";
                        }
                    }
                }
            }
        }
    }

    if (!data) return;

    // Render into Detail View
    const container = document.getElementById('detail-container');
    container.innerHTML = `
        <button class="back-btn" onclick="javascript:history.go(0)">Close</button>
        <div class="detail-header">
            <div class="${visualClass}" style="${visualStyle}"></div>
            <div class="detail-info">
                <h1>${data.name || data.title}</h1>
                <h3>${subtitle}</h3>
            </div>
        </div>
        <div class="detail-body">
            <p>${data.description || data.content}</p>
            ${data.distance ? `<p style="margin-top:1rem; color:var(--accent-color)">Distance: ${data.distance}</p>` : ''}
            ${data.moons && data.moons !== '0' ? `<p>Moons: ${data.moons}</p>` : ''}
        </div>
    `;

    // Override Close Button to go back to specific grid
    // For simplicity, we can just switch back to the last grid view
    // But since we want "Back" behavior, we need to know where we came from.
    // Hack: Just re-show the relevant grid based on type
    const btn = container.querySelector('.back-btn');
    btn.onclick = () => {
        if (id === 'sun' || PLANETS_DATA.find(x => x.id === id)) switchView('solar');
        else if (DWARF_PLANETS_DATA.find(x => x.id === id)) switchView('dwarfs');
        else if (ARTICLES_DATA.find(x => x.id == id)) switchView('articles');
        else if (EBOOKS_DATA.find(x => x.id === id)) switchView('ebooks');
        else if (ASTRONOMERS_DATA.find(x => x.id === id)) switchView('astronomers');
        else switchView('landing');
    };

    switchView('details');
}

// QnA Helpers
function fillQuestion(text) {
    document.getElementById('qnaInput').value = text;
}

window.submitQuestion = function () {
    const input = document.getElementById('qnaInput');
    if (input.value.trim() === "") {
        alert("Please ask something!");
        return;
    }
    input.value = "";
    const toast = document.getElementById('notification-toast');
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
    }, 3000);
}
