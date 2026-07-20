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

## 📡 Data & Content Sources

- **Live Launch Data:** The Missions page uses the public Launch Library 2 API by The Space Devs to display real upcoming and recent space launches in real time. No API key is required.

- **Planetary Information:** Planet statistics, descriptions, mission summaries, and discovery information are stored locally in JavaScript data files and were compiled from publicly available astronomical resources during development. This data is static and is not retrieved from NASA or other live space agency APIs.

- **Images:** Space imagery used throughout the project is sourced from Unsplash and is intended for visual and educational purposes. These images are artistic representations and are not official mission photographs.

- **Third-Party Libraries:** Three.js and GSAP are used via public CDNs to provide interactive 3D effects, animations, and page transitions.

---

## 📁 Folder Structure

```text
Solar-System-Website/
│
├── assets/            Images, icons, and static assets
├── css/               Stylesheets
├── js/                JavaScript files and application logic
├── screenshots/       README screenshots
│
├── index.html
├── solar-system.html
├── planets.html
├── planet-details.html
├── compare.html
├── gallery.html
├── missions.html
├── discoveries.html
├── about.html
│
├── README.md
└── .gitignore
```

## 🌐 Live Demo

Try the project online without any setup:

https://solar-system-explorer-rho.vercel.app/

---

## ▶️ How to Run the Project

This is a static site — no installation or build step needed.

1. Clone the repository:

```bash
git clone https://github.com/Ali-Uni228/Solar-System-Website.git
```

2. Open `index.html` directly in a browser, or serve it locally for the best experience:

```bash
# using Python
python -m http.server 8000
# then visit http://localhost:8000
```

3. Navigate the site using the navigation bar.

> Note: An internet connection is required for Google Fonts, the Three.js and GSAP CDN scripts, Unsplash images, and the live missions feed.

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
- Replace locally maintained planetary data with real-time NASA or ESA APIs.
- Swap Unsplash stock imagery for properly credited NASA/ESA public-domain imagery where possible
- Update the About page copy to accurately reflect data sources

---

## 🙌 Credits

Built as a personal front-end project for learning and portfolio purposes.

Special thanks to:

- Three.js
- GSAP
- The Space Devs (Launch Library 2 API)
- Unsplash contributors
- Publicly available astronomy resources used during development

## ⚠️ Disclaimer

This project was created for learning and portfolio purposes and is not affiliated with NASA, ESA, or any other space agency.

While the information presented throughout the website is based on publicly available astronomical resources, it should not be considered an official scientific reference. Space launch data is provided by a third-party public API and may change or become unavailable over time.

Images used in the project are provided by their respective sources and are intended for educational and visual purposes only.

---

## 📄 License

This project is shared for educational and portfolio purposes. Feel free to explore or learn from the code — attribution is appreciated. Images belong to their respective Unsplash photographers, and live mission data belongs to The Space Devs.
