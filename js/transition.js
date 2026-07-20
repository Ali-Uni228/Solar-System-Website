/**
 * SOLAR EXPLORER — Multi-page Spatial Orbit Transition
 * Fakes a persistent Three.js scene across page loads using sessionStorage.
 */

(function () {
    'use strict';

    if (typeof THREE === 'undefined' || typeof gsap === 'undefined') {
        console.warn('Three.js or GSAP missing. Spatial orbit disabled.');
        return;
    }

    // Add canvas to page if it doesn't exist
    let canvas = document.getElementById('webgl-canvas');
    if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = 'webgl-canvas';
        Object.assign(canvas.style, {
            position: 'fixed', top: '0', left: '0',
            width: '100vw', height: '100vh',
            zIndex: '-1', pointerEvents: 'none'
        });
        document.body.prepend(canvas);
    }

    class SpaceScene {
        constructor() {
            this.canvas = canvas;
            this.scene = new THREE.Scene();
            this.scene.fog = new THREE.FogExp2(0x000000, 0.0008);

            this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 10000);

            this.renderer = new THREE.WebGLRenderer({
                canvas: this.canvas,
                alpha: true,
                antialias: true
            });
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

            // Ship Console / Universe Waypoints mapped to page names
            this.waypoints = {
                'home': { pos: { x: 0, y: 0, z: 200 }, rot: { x: 0, y: 0, z: 0 } },
                'solar-system': { pos: { x: 400, y: 150, z: -100 }, rot: { x: -0.2, y: 0.8, z: 0.1 } },
                'planets': { pos: { x: -300, y: -100, z: 300 }, rot: { x: 0.3, y: -0.5, z: -0.1 } },
                'missions': { pos: { x: 100, y: 500, z: 100 }, rot: { x: -Math.PI / 2, y: 0, z: 0 } },
                'discoveries': { pos: { x: -500, y: 50, z: -400 }, rot: { x: 0.1, y: -Math.PI / 4, z: 0 } },
                'gallery': { pos: { x: 200, y: -300, z: -200 }, rot: { x: 0.4, y: Math.PI / 3, z: -0.2 } },
                'compare': { pos: { x: 0, y: 200, z: 400 }, rot: { x: -0.1, y: 0, z: 0 } },
                'about': { pos: { x: 0, y: -400, z: 0 }, rot: { x: Math.PI / 2, y: 0, z: 0 } }
            };

            this.initEnvironment();
            this.addEventListeners();
            this.animate();

            // Determine current page route
            this.currentRoute = this.getRouteKey(window.location.href);

            // Handle entry transition
            this.handleEntry();
            // Setup exit transitions on links
            this.setupLinks();
        }

        getRouteKey(href) {
            const file = href.split('/').pop() || 'index.html';
            return file.replace('.html', '').replace('index', 'home');
        }

        initEnvironment() {
            // Deterministic Starfield so it looks identical across page loads
            const starsGeometry = new THREE.BufferGeometry();
            const starsMaterial = new THREE.PointsMaterial({
                color: 0xffffff, size: 1.5, transparent: true, opacity: 0.8, sizeAttenuation: true
            });

            const particlesCount = 8000;
            const posArray = new Float32Array(particlesCount * 3);

            // Fixed seed random for consistent star placement
            let seed = 12345;
            const random = () => {
                const x = Math.sin(seed++) * 10000;
                return x - Math.floor(x);
            };

            for (let i = 0; i < particlesCount * 3; i++) {
                posArray[i] = (random() - 0.5) * 4000;
            }
            starsGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            this.stars = new THREE.Points(starsGeometry, starsMaterial);
            this.scene.add(this.stars);

            // Decorative Holographic Sphere (Comms Array / Ship Core)
            const geo = new THREE.IcosahedronGeometry(150, 2);
            const mat = new THREE.MeshBasicMaterial({
                color: 0x00d4ff, wireframe: true, transparent: true, opacity: 0.15
            });
            this.holoSphere = new THREE.Mesh(geo, mat);
            this.scene.add(this.holoSphere);

            // Grid Floor
            const gridHelper = new THREE.GridHelper(4000, 100, 0x00d4ff, 0x002244);
            gridHelper.position.y = -400;
            gridHelper.material.opacity = 0.2;
            gridHelper.material.transparent = true;
            this.scene.add(gridHelper);

            this.scene.add(new THREE.AmbientLight(0xffffff, 0.5));
        }

        addEventListeners() {
            window.addEventListener('resize', () => {
                this.camera.aspect = window.innerWidth / window.innerHeight;
                this.camera.updateProjectionMatrix();
                this.renderer.setSize(window.innerWidth, window.innerHeight);
            });
        }

        handleEntry(isBFCache = false) {
            const targetWp = this.waypoints[this.currentRoute] || this.waypoints['home'];
            const main = document.querySelector('main');
            const prevRoute = sessionStorage.getItem('spatialOrbitFrom');

            if (prevRoute && this.waypoints[prevRoute] && !isBFCache) {
                // We arrived from another page. Start camera at previous position and animate to current.
                const startWp = this.waypoints[prevRoute];
                this.camera.position.set(startWp.pos.x, startWp.pos.y, startWp.pos.z);
                this.camera.rotation.set(startWp.rot.x, startWp.rot.y, startWp.rot.z);

                // Fade in content explicitly to 1
                if (main) {
                    gsap.fromTo(main,
                        { opacity: 0, y: -30 },
                        { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power2.out', clearProps: 'opacity,transform' }
                    );
                }

                // Animate Camera to new position
                gsap.to(this.camera.position, {
                    x: targetWp.pos.x, y: targetWp.pos.y, z: targetWp.pos.z,
                    duration: 1.2, ease: "power3.out"
                });
                gsap.to(this.camera.rotation, {
                    x: targetWp.rot.x, y: targetWp.rot.y, z: targetWp.rot.z,
                    duration: 1.2, ease: "power3.out"
                });

                sessionStorage.removeItem('spatialOrbitFrom');
            } else {
                // Direct load or BFCache restore
                this.camera.position.set(targetWp.pos.x, targetWp.pos.y, targetWp.pos.z);
                this.camera.rotation.set(targetWp.rot.x, targetWp.rot.y, targetWp.rot.z);
                if (main) {
                    gsap.fromTo(main,
                        { opacity: 0, y: -30 },
                        { opacity: 1, y: 0, duration: 0.8, clearProps: 'opacity,transform' }
                    );
                }
            }
        }

        setupLinks() {
            document.addEventListener('click', (e) => {
                const anchor = e.target.closest('a');
                if (!anchor) return;

                const href = anchor.getAttribute('href');
                if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
                if (anchor.target === '_blank') return;

                e.preventDefault();

                const targetRoute = this.getRouteKey(href);
                const targetWp = this.waypoints[targetRoute] || this.waypoints['home'];
                const main = document.querySelector('main');

                // Fade out content
                if (main) {
                    gsap.to(main, { opacity: 0, y: 30, duration: 0.5, ease: 'power2.in' });
                }

                // Save where we are animating FROM for the next page
                sessionStorage.setItem('spatialOrbitFrom', this.currentRoute);

                // Animate camera to the target
                gsap.to(this.camera.position, {
                    x: targetWp.pos.x, y: targetWp.pos.y, z: targetWp.pos.z,
                    duration: 0.8, ease: "power3.in"
                });
                gsap.to(this.camera.rotation, {
                    x: targetWp.rot.x, y: targetWp.rot.y, z: targetWp.rot.z,
                    duration: 0.8, ease: "power3.in",
                    onComplete: () => {
                        window.location.href = href;
                    }
                });
            });
        }

        animate() {
            requestAnimationFrame(this.animate.bind(this));

            // Continuous subtle ambient rotation so the ship console feels alive
            if (this.stars) {
                this.stars.rotation.y += 0.0002;
                this.stars.rotation.x += 0.0001;
            }
            if (this.holoSphere) {
                this.holoSphere.rotation.y -= 0.001;
                this.holoSphere.rotation.z += 0.0005;
            }

            this.renderer.render(this.scene, this.camera);
        }
    }

    document.addEventListener('DOMContentLoaded', () => {
        window.spaceScene = new SpaceScene();
    });

    window.addEventListener('pageshow', (event) => {
        if (event.persisted && window.spaceScene) {
            window.spaceScene.handleEntry(true);
        }
    });

})();
