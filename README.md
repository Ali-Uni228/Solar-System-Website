# 🌌 Solar System Explorer

A multi-page space exploration website built with plain **HTML, CSS, and JavaScript** — no frameworks, no build tools. A personal/portfolio project exploring animated UI, 3D visuals with Three.js, and pulling in a live public API for real spaceflight data.

---

## 📖 Overview

Solar System Explorer is a front-end web project covering the planets, moons, historic space missions, and major astronomical discoveries. It started as a way to practice structuring a real multi-page site (not just a single landing page) and grew to include a WebGL-powered animated background, a live launch-tracking feed, a planet comparison tool, and an image gallery — all built with vanilla JS, without React, Vue, or any framework.

---

## ✨ Features

- 🏠 **Home** — animated hero section with a scroll-driven 3D "warp" background (Three.js)
- 🪐 **Solar System page** — overview of the Sun, all 8 planets, and other notable bodies
- 📋 **Planets page** — list of planets with an expandable overlay for details
- 🔍 **Planet Details page** — per-planet stats, fun facts, and related missions
- ⚖️ **Compare page** — side-by-side comparison of any two planets (diameter, distance, temperature, orbital period)
- 🖼️ **Gallery** — 75-item image gallery (planets, moons, deep space) with a lightbox viewer
- 🚀 **Missions page** — historic mission cards **plus** a live feed of real upcoming/recent rocket launches pulled from a public API
- 🔭 **Discoveries page** — timeline of 18 major space discoveries with images and descriptions
- ℹ️ **About page** — project background and roadmap
- 🎞️ Page-to-page transition animations and scroll-triggered effects (GSAP)
- 📱 Responsive navigation with a mobile menu toggle

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5 / CSS3** | Page structure and styling (custom, no CSS framework) |
| **Vanilla JavaScript** | All interactivity, data rendering, and page logic |
| **Three.js** (via CDN) | WebGL 3D warp/orbit background effects |
| **GSAP** (via CDN) | Scroll animations and page transitions |
| **Google Fonts** | Inter & Orbitron typefaces |
| **Fetch API** | Pulling live launch data into the Missions page |

This project is a static front-end website built entirely with HTML, CSS, and JavaScript.

---

## 📡 Live Data & Content Sources — *the honest breakdown*

I want this section to be accurate rather than sound impressive, so here's exactly where everything comes from:

- **Live launch data (Missions page):** Pulled at runtime from the free [**Launch Library 2 API**](https://ll.thespacedevs.com/2.2.0/) by The Space Devs — this part is genuinely live, real data, no API key required.
- **Planet stats, mission summaries, and discovery write-ups:** Written as static data in `js/data.js`, `js/discoveries-data.js`, and `compare.js`. These were compiled with **AI assistance** based on well-known public astronomy facts (NASA/general reference figures), not pulled from a live NASA API. Planetary data and descriptions are provided through locally maintained JavaScript data files compiled from publicly available astronomical information during development.
- **Images (Gallery, Discoveries, planet cards):** Hotlinked from **Unsplash**, not from NASA's image library. They're stock space photography, not verified mission imagery.
- **⚠️ Known inconsistency:** The About page currently states that "all astronomical data, imagery, and mission details are sourced directly from reputable space agencies" — that line is aspirational/leftover copy and isn't accurate to how the site actually works today. It should be reworded (happy to fix it if you'd like).

---

## 📁 Project Structure

```
Solar-System-Website/
│
├── index.html              Home page (hero + 3D warp background)
├── solar-system.html        Solar system overview
├── planets.html              Planet list + overlay
├── planet-details.html       Individual planet detail page
├── compare.html               Planet comparison tool
├── gallery.html                Image gallery + lightbox
├── missions.html                Missions (static + live feed)
├── discoveries.html              Discoveries timeline
├── about.html                     About / project info
│
├── articles.js / articles.css
├── compare.js / compare.css
│
├── css/
│   ├── global.css
│   ├── style.css
│   └── planets-animated.css
│
└── js/
    ├── app.js               View/router controller
    ├── main.js / script.js   Core page logic
    ├── data.js                Static planet/mission data
    ├── discoveries-data.js
    ├── gallery-data.js
    ├── details.js / details.css
    ├── missions-live.js       Live Launch Library API integration
    ├── animations.js
    ├── transition.js          Cross-page transition effects
    ├── solar-warp.js          Three.js warp background
    ├── home.js / home.css
```

---

## ▶️ How to Run the Project

This is a static site — no installation or build step needed.

1. Clone the repository:
   ```bash
   git clone https://github.com/Ali-Uni228/solar-system-explorer.git
   ```
2. Open `index.html` directly in a browser, **or** serve it locally for the best experience (some browsers restrict features when opened via `file://`):
   ```bash
   # using Python
   python -m http.server 8000
   # then visit http://localhost:8000
   ```
3. Navigate the site using the nav bar at the top of each page.

> Note: An internet connection is required for Google Fonts, the Three.js/GSAP CDN scripts, Unsplash images, and the live missions feed — nothing is bundled locally.

---

## 📸 Screenshots

## 📸 Screenshots

### Home Page

![Home Page](screenshots/home.png)

---

### Solar System Overview

![Solar System](screenshots/solar-system.png)

---

### Planets Page

![Planets](screenshots/planets.png)

---

### Planet Details Page

![Planet Details](screenshots/planets-details.png)

---

### Compare Planets

![Compare Planets](screenshots/compare.png)

---

### Gallery

![Gallery](screenshots/gallery.png)

---

### Space Missions

![Space Missions](screenshots/missions.png)

---

### Major Discoveries

![Major Discoveries](screenshots/discoveries.png)


## 🚀 Future Improvements

- Interactive 3D solar system simulation (real orbital mechanics, not just a scroll effect)
- Real-time ISS tracker
- Community quiz challenges
- Replace AI-compiled static data with verified figures cited from primary sources (NASA/ESA fact sheets)
- Swap Unsplash stock imagery for properly credited NASA/ESA public-domain imagery where possible
- Update the About page copy to accurately reflect data sources

---

## 🙌 Credits

Built as a personal front-end project for learning and portfolio purposes.

Special thanks to:

- SFML? (remove, not used here)
- Three.js
- GSAP
- The Space Devs (Launch Library 2 API)
- Unsplash contributors
- Publicly available astronomy resources used during development

## ⚠️ Disclaimer

This project is a personal learning/portfolio site, not an official or scientifically verified space-data resource. It is **not affiliated with NASA, ESA, or any space agency**. Astronomical figures were AI-assisted and have not been individually fact-checked against primary sources — please don't cite this site as a reference. Images are unlicensed stock photos used for visual/educational purposes only, and the live mission feed depends on a free third-party API that may change or go offline.

---

## 📄 License

This project is shared for educational and portfolio purposes. Feel free to explore or learn from the code — attribution is appreciated. Images belong to their respective Unsplash photographers, and live mission data belongs to The Space Devs.
