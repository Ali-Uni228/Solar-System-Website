/**
 * ARTICLES FEATURE
 * -------------------------------------------------------------
 * Fetches article data and renders it into the grid.
 * Simple but scalable for fetching from an API later.
 */

function initArticlesFeature() {
    const container = document.querySelector('.articles-grid');
    if (!container) return;

    container.innerHTML = '';

    if (typeof ARTICLES_DATA === 'undefined') {
        console.error("Articles Feature: Data missing.");
        return;
    }

    ARTICLES_DATA.forEach(article => {
        const card = document.createElement('div');
        card.className = 'article-card';

        // Template String for Article Card
        card.innerHTML = `
            <div class="article-category">${article.category}</div>
            <h3 class="article-title">${article.title}</h3>
            <p class="article-snippet">${article.content}</p>
            <div class="article-date">${article.date}</div>
        `;
        container.appendChild(card);
    });

    console.log("Articles Feature: Rendered successfully.");
}

// Attach to global scope
window.features = window.features || {};
window.features.initArticles = initArticlesFeature;
