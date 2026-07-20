import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

// Configuration
const Z_SPACING = 500; // Distance between major planets
const SCROLL_END = -Z_SPACING * 9; // 8 planets + Sun

// Scene Setup
const canvas = document.querySelector('#warp-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.background = new THREE.Color('#000005');

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 10000);
camera.position.set(0, 0, 100);

// Post-processing (Bloom)
const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85);
bloomPass.threshold = 0;
bloomPass.strength = 1.2;
bloomPass.radius = 0.5;
composer.addPass(bloomPass);

// Texture Loader
const textureLoader = new THREE.TextureLoader();

// Solar System Data Mapping (from global solarData)
const planetsData = [
    { id: 'sun', z: 0, scale: 30, tex: '2k_sun.jpg', isLight: true },
    { id: 'mercury', z: -Z_SPACING * 1, scale: 2, tex: '2k_mercury.jpg' },
    { id: 'venus', z: -Z_SPACING * 2, scale: 4.5, tex: '2k_venus_surface.jpg' },
    { id: 'earth', z: -Z_SPACING * 3, scale: 5, tex: '2k_earth_daymap.jpg' },
    { id: 'mars', z: -Z_SPACING * 4, scale: 2.5, tex: '2k_mars.jpg' },
    // Asteroid Belt is at -Z_SPACING * 4.5
    { id: 'jupiter', z: -Z_SPACING * 5, scale: 25, tex: '2k_jupiter.jpg' },
    { id: 'saturn', z: -Z_SPACING * 6, scale: 20, tex: '2k_saturn.jpg', hasRings: true },
    { id: 'uranus', z: -Z_SPACING * 7, scale: 12, tex: '2k_uranus.jpg' },
    { id: 'neptune', z: -Z_SPACING * 8, scale: 11, tex: '2k_neptune.jpg' }
];

const celestialMeshes = [];

// Create Sun Light
const sunLight = new THREE.PointLight(0xfff5e6, 3, 5000);
sunLight.position.set(0, 0, 0);
scene.add(sunLight);
scene.add(new THREE.AmbientLight(0x222233)); // Dim ambient light for the dark side

// Build Planets
planetsData.forEach(pData => {
    let material;
    if (pData.isLight) {
        material = new THREE.MeshBasicMaterial({
            map: textureLoader.load(`https://www.solarsystemscope.com/textures/download/${pData.tex}`)
        });
    } else {
        material = new THREE.MeshStandardMaterial({
            map: textureLoader.load(`https://www.solarsystemscope.com/textures/download/${pData.tex}`),
            roughness: 0.7,
            metalness: 0.1
        });
    }

    const geo = new THREE.SphereGeometry(pData.scale, 64, 64);
    const mesh = new THREE.Mesh(geo, material);

    // Position them slightly off-center for cinematic flyby
    mesh.position.set(pData.id === 'sun' ? 0 : (Math.random() > 0.5 ? 20 : -20), 0, pData.z);

    if (pData.id === 'sun') mesh.position.x = 0; // Keep sun centered

    scene.add(mesh);

    // Attach Saturn Rings
    if (pData.hasRings) {
        const ringGeo = new THREE.RingGeometry(pData.scale * 1.4, pData.scale * 2.2, 64);
        const ringMat = new THREE.MeshStandardMaterial({
            map: textureLoader.load('https://www.solarsystemscope.com/textures/download/2k_saturn_ring_alpha.png'),
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.8
        });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2 + 0.2;
        mesh.add(ringMesh);
    }

    celestialMeshes.push({ mesh, data: pData });
});

// Asteroid Belt (InstancedMesh)
const ASTEROID_COUNT = 5000;
const asteroidGeo = new THREE.DodecahedronGeometry(0.5, 1);
const asteroidMat = new THREE.MeshStandardMaterial({
    color: 0x888888,
    roughness: 0.8
});

const asteroidInstanced = new THREE.InstancedMesh(asteroidGeo, asteroidMat, ASTEROID_COUNT);
const dummy = new THREE.Object3D();
const beltZ = -Z_SPACING * 4.5;

for (let i = 0; i < ASTEROID_COUNT; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 50 + Math.random() * 200; // Spread wide
    const y = (Math.random() - 0.5) * 20;

    dummy.position.set(
        Math.cos(angle) * radius,
        y,
        beltZ + (Math.random() - 0.5) * 200
    );
    dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    dummy.scale.setScalar(Math.random() * 2 + 0.5);
    dummy.updateMatrix();
    asteroidInstanced.setMatrixAt(i, dummy.matrix);
}
scene.add(asteroidInstanced);

// Add Background Stars
const starGeo = new THREE.BufferGeometry();
const starCount = 10000;
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount * 3; i++) {
    starPos[i] = (Math.random() - 0.5) * 10000;
}
starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: true });
const stars = new THREE.Points(starGeo, starMat);
scene.add(stars);

// Audio Setup
const listener = new THREE.AudioListener();
camera.add(listener);

const sunAudio = new THREE.PositionalAudio(listener);
const asteroidAudio = new THREE.PositionalAudio(listener);

const audioLoader = new THREE.AudioLoader();

// Init Audio on Button Click
document.getElementById('audio-controls').addEventListener('click', () => {
    // Placeholder audio for demonstration
    // Using simple oscillator tones generated dynamically if external URLs fail, but external is preferred.
    // For now we use Wikimedia Commons OGG files as placeholders

    // Sun Hum
    audioLoader.load('https://upload.wikimedia.org/wikipedia/commons/4/4b/Drone_-_low_frequency.ogg', (buffer) => {
        sunAudio.setBuffer(buffer);
        sunAudio.setRefDistance(100);
        sunAudio.setLoop(true);
        sunAudio.setVolume(1.0);
        sunAudio.play();
    });
    celestialMeshes[0].mesh.add(sunAudio); // Attach to Sun

    // Asteroid Tink
    audioLoader.load('https://upload.wikimedia.org/wikipedia/commons/2/25/Wind_chimes_in_the_wind.ogg', (buffer) => {
        asteroidAudio.setBuffer(buffer);
        asteroidAudio.setRefDistance(150);
        asteroidAudio.setLoop(true);
        asteroidAudio.setVolume(0.5);
        asteroidAudio.play();
    });

    // Create a dummy audio source in the center of the belt
    const beltSource = new THREE.Object3D();
    beltSource.position.set(0, 0, beltZ);
    scene.add(beltSource);
    beltSource.add(asteroidAudio);

    document.getElementById('audio-controls').style.display = 'none';

    // Also start scrolling logic now
    initScrollWarp();
});

// GSAP ScrollTrigger Logic
gsap.registerPlugin(ScrollTrigger);

let currentFocusIndex = -1;
const hudPanelLeft = document.getElementById('hud-info-panel');
const hudPanelRight = document.getElementById('hud-status-panel');
const reticle = document.getElementById('hud-reticle');
const zDepthEl = document.getElementById('hud-z-depth');

function updateHUD(planetIndex) {
    if (currentFocusIndex === planetIndex) return;
    currentFocusIndex = planetIndex;

    const dataObj = window.solarData; // from data.js
    const pData = planetsData[planetIndex];

    // If we are between planets or at the end
    if (!pData || !dataObj[pData.id]) {
        gsap.to([hudPanelLeft, hudPanelRight, reticle], { opacity: 0, duration: 0.3 });
        return;
    }

    const info = dataObj[pData.id];

    // Glitch Out
    gsap.to([hudPanelLeft, hudPanelRight], {
        opacity: 0,
        x: (i) => i === 0 ? -50 : 50,
        duration: 0.2,
        onComplete: () => {
            // Update Text
            document.getElementById('hud-name').innerText = info.name.toUpperCase();
            document.getElementById('hud-type').innerText = info.type.toUpperCase();
            document.getElementById('hud-dist').innerText = info.stats.distance;
            document.getElementById('hud-rad').innerText = info.stats.radius;
            document.getElementById('hud-grav').innerText = info.stats.gravity;
            document.getElementById('hud-desc').innerText = info.desc;

            // Add Glitch class
            hudPanelLeft.classList.add('glitch-effect');
            hudPanelRight.classList.add('glitch-effect');
            reticle.style.opacity = '1';
            reticle.classList.add('glitch-effect');

            // Glitch In
            gsap.to([hudPanelLeft, hudPanelRight], {
                opacity: 1,
                x: 0,
                duration: 0.2,
                onComplete: () => {
                    setTimeout(() => {
                        hudPanelLeft.classList.remove('glitch-effect');
                        hudPanelRight.classList.remove('glitch-effect');
                        reticle.classList.remove('glitch-effect');
                    }, 400); // Glitch lasts 400ms
                }
            });
        }
    });
}

function initScrollWarp() {
    gsap.to(camera.position, {
        z: SCROLL_END - 200, // Go slightly past Neptune
        ease: "none",
        scrollTrigger: {
            trigger: "#scroll-spacer",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5, // Smooth, heavy feeling
            onUpdate: (self) => {
                const currentZ = camera.position.z;

                // Update HUD Z-Depth
                const au = Math.abs(currentZ / 500).toFixed(2);
                zDepthEl.innerText = `${au} AU`;

                // Rotate planets slightly based on scroll for dynamic feel
                celestialMeshes.forEach(item => {
                    item.mesh.rotation.y += 0.01;
                });
                asteroidInstanced.rotation.y += 0.002;

                // Check which planet is closest to camera
                let closestIdx = -1;
                let minDist = Infinity;

                planetsData.forEach((pData, idx) => {
                    const dist = Math.abs(currentZ - pData.z);
                    // If within 150 units of the planet, lock on
                    if (dist < 150 && dist < minDist) {
                        minDist = dist;
                        closestIdx = idx;
                    }
                });

                updateHUD(closestIdx);

                // Volumetric Lighting Shifts
                // As we get deeper (more negative Z), shift ambient color to cold blue
                const progress = self.progress;
                scene.background.lerpColors(new THREE.Color('#000005'), new THREE.Color('#000511'), progress);
                sunLight.color.lerpColors(new THREE.Color(0xfff5e6), new THREE.Color(0x88bbff), progress);
                bloomPass.strength = 1.2 - (progress * 0.8); // Dim the bloom as we get further
            }
        }
    });
}

// Animation Loop
const clock = new THREE.Clock();
function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    // Continuous slow rotation
    celestialMeshes.forEach(item => {
        item.mesh.rotation.y += delta * 0.1;
    });

    composer.render();
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
});

animate();

// Initial HUD State (Hidden until user initiates)
// Wait for "INITIATE AUDIO" click.
