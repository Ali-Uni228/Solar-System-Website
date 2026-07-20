/*
    SOLAR SYSTEM DATA STORE
    Contains all static data for Planets, Missions, and Discoveries.
*/

const solarData = {
    planets: {
        mercury: {
            name: "Mercury",
            type: "Terrestrial",
            desc: "The smallest planet in our solar system and closest to the Sun, Mercury is only slightly larger than Earth's Moon. From the surface of Mercury, the Sun would appear more than three times as large as it does when viewed from Earth.",
            stats: {
                distance: "57.9 million km",
                year: "88 Earth days",
                day: "59 Earth days",
                moons: 0,
                radius: "2,439.7 km",
                gravity: "3.7 m/s²"
            },
            funFacts: [
                "Mercury has wrinkles called 'Lobate Scarps'.",
                "It is the second densest planet after Earth.",
                "Mercury has a tail made of hydrogen."
            ],
            missions: [
                {
                    name: "Mariner 10",
                    year: "1973",
                    status: "Completed",
                    agency: "NASA",
                    objective: "Flyby Mercury and Venus to measure environment, atmosphere, and surface.",
                    desc: "Mariner 10 was the first spacecraft to fly by two planets and the first to visit Mercury. It used the gravity of Venus to swing it towards Mercury.",
                    fullDesc: "Launched on November 3, 1973, Mariner 10 provided the first close-up images of Mercury, mapping about 45% of its surface. It revealed a cratered, lunar-like surface and a surprising magnetic field."
                },
                {
                    name: "MESSENGER",
                    year: "2004",
                    status: "Completed",
                    agency: "NASA",
                    objective: "Orbit Mercury to study its chemical composition, geology, and magnetic field.",
                    desc: "MErcury Surface, Space ENvironment, GEochemistry, and Ranging (MESSENGER) was the first spacecraft to orbit Mercury.",
                    fullDesc: "MESSENGER entered orbit in 2011 and ended its mission in 2015 by crashing into the planet. It discovered water ice in the permanently shadowed craters of Mercury's poles."
                },
                {
                    name: "BepiColombo",
                    year: "2018",
                    status: "Ongoing",
                    agency: "ESA/JAXA",
                    objective: "Comprehensive study of Mercury's magnetosphere and surface.",
                    desc: "A joint mission between the European Space Agency and Japan Aerospace Exploration Agency.",
                    fullDesc: "BepiColombo consists of two satellites launched together: the Mercury Planetary Orbiter (MPO) and the Mercury Magnetospheric Orbiter (MMO). It will arrive in orbit in late 2025."
                }
            ]
        },
        venus: {
            name: "Venus",
            type: "Terrestrial",
            desc: "Venus spins slowly in the opposite direction from most planets. Its thick atmosphere traps heat in a runaway greenhouse effect, making it the hottest planet in our solar system.",
            stats: {
                distance: "108.2 million km",
                year: "225 Earth days",
                day: "243 Earth days",
                moons: 0,
                radius: "6,051.8 km",
                gravity: "8.87 m/s²"
            },
            funFacts: [
                "A day on Venus is longer than a year on Venus.",
                "Venus is hotter than Mercury despite being further away.",
                "It spins clockwise on its axis."
            ],
            missions: [
                {
                    name: "Venera 7",
                    year: "1970",
                    status: "Completed",
                    agency: "Soviet Union",
                    objective: "Soft landing on Venus.",
                    desc: "First spacecraft to land on another planet and transmit data back to Earth.",
                    fullDesc: "Venera 7 landed on Venus on December 15, 1970. It survived for 23 minutes on the surface, transmitting data about the extreme temperature (475°C) and pressure."
                },
                {
                    name: "Magellan",
                    year: "1989",
                    status: "Completed",
                    agency: "NASA",
                    objective: "Map the surface of Venus using synthetic aperture radar.",
                    desc: "Magellan mapped 98% of Venus's surface with high resolution.",
                    fullDesc: "The Magellan spacecraft revealed a landscape dominated by volcanic features and lacking plate tectonics. It operated until 1994."
                }
            ]
        },
        earth: {
            name: "Earth",
            type: "Terrestrial",
            desc: "Our home planet is the third planet from the Sun, and the only place we know of so far that's inhabited by living things.",
            stats: {
                distance: "149.6 million km",
                year: "365.25 days",
                day: "24 hours",
                moons: 1,
                radius: "6,371 km",
                gravity: "9.8 m/s²"
            },
            funFacts: [
                "Earth is not a perfect sphere.",
                "The rotation of Earth is gradually slowing down.",
                "There is a super-continent cycle."
            ],
            missions: [
                {
                    name: "ISS",
                    year: "1998",
                    status: "Ongoing",
                    agency: "NASA/ESA/Roscosmos/JAXA/CSA",
                    objective: "Microgravity research laboratory.",
                    desc: "The International Space Station is a modular space station in low Earth orbit.",
                    fullDesc: "The ISS serves as a home where crews of astronauts and cosmonauts live and conduct scientific research in astrobiology, astronomy, meteorology, physics, and other fields."
                }
            ]
        },
        mars: {
            name: "Mars",
            type: "Terrestrial",
            desc: "Mars is a dusty, cold, desert world with a very thin atmosphere. There is strong evidence that Mars was – billions of years ago – wetter and warmer.",
            stats: {
                distance: "227.9 million km",
                year: "687 Earth days",
                day: "24.6 hours",
                moons: 2,
                radius: "3,389.5 km",
                gravity: "3.71 m/s²"
            },
            funFacts: [
                "Mars is home to the tallest mountain in the solar system.",
                "Mars has the largest dust storms.",
                "Sunsets on Mars are blue."
            ],
            missions: [
                {
                    name: "Perseverance",
                    year: "2020",
                    status: "Ongoing",
                    agency: "NASA",
                    objective: "Seek signs of ancient life and collect samples.",
                    desc: "A car-sized Mars rover exploring Jezero Crater.",
                    fullDesc: "Perseverance carries the Ingenuity helicopter and is caching samples for a future return mission. It is investigating the rock and sediment of Jezero's ancient lakebed."
                },
                {
                    name: "Curiosity",
                    year: "2011",
                    status: "Ongoing",
                    agency: "NASA",
                    objective: "Determine if Mars was ever able to support microbial life.",
                    desc: "A rover exploring Gale Crater on Mars.",
                    fullDesc: "Curiosity found chemical and mineral evidence of past habitable environments on Mars. It continues to explore Mount Sharp."
                }
            ]
        },
        jupiter: {
            name: "Jupiter",
            type: "Gas Giant",
            desc: "Jupiter is the largest planet in our solar system. It is a gas giant with mass one-thousandth that of the Sun, but two-and-a-half times that of all the other planets combined.",
            stats: {
                distance: "778.5 million km",
                year: "12 Earth years",
                day: "9.9 hours",
                moons: 95,
                radius: "69,911 km",
                gravity: "24.79 m/s²"
            },
            funFacts: [
                "Jupiter cannot become a star.",
                "It has the shortest day of all the planets.",
                "The Great Red Spot is a storm that has raged for centuries."
            ],
            missions: [
                {
                    name: "Juno",
                    year: "2011",
                    status: "Ongoing",
                    agency: "NASA",
                    objective: "Understand origin and evolution of Jupiter.",
                    desc: "Juno is currently orbiting Jupiter, studying its gravity and magnetic fields.",
                    fullDesc: "Juno's principal goal is to understand the origin and evolution of Jupiter. It has revealed deep atmospheric structures and a massive magnetic field."
                },
                {
                    name: "Galileo",
                    year: "1989",
                    status: "Completed",
                    agency: "NASA",
                    objective: "Study the Jupiter system.",
                    desc: "The first spacecraft to orbit an outer planet.",
                    fullDesc: "Galileo orbited Jupiter for eight years. It deployed a probe into the atmosphere and discovered evidence of saltwater oceans on Europa, Ganymede, and Callisto."
                }
            ]
        },
        saturn: {
            name: "Saturn",
            type: "Gas Giant",
            desc: "Adorned with a dazzling, complex system of icy rings, Saturn is unique in our solar system.",
            stats: {
                distance: "1.4 billion km",
                year: "29 Earth years",
                day: "10.7 hours",
                moons: 146,
                radius: "58,232 km",
                gravity: "10.44 m/s²"
            },
            funFacts: [
                "Saturn could float in water.",
                "Its rings are made of ice and rock.",
                "Winds on Saturn are extremely fast."
            ],
            missions: [
                {
                    name: "Cassini",
                    year: "1997",
                    status: "Completed",
                    agency: "NASA/ESA/ASI",
                    objective: "Detailed study of Saturn and its rings and moons.",
                    desc: "Mission concluded with a 'Grand Finale' plunge into the planet.",
                    fullDesc: "Cassini-Huygens was a collaboration between NASA, ESA, and ASI. It delivered the Huygens probe to Titan and orbited Saturn from 2004 to 2017."
                }
            ]
        },
        uranus: {
            name: "Uranus",
            type: "Ice Giant",
            desc: "Uranus is the seventh planet from the Sun, and has the third-largest diameter in our solar system.",
            stats: {
                distance: "2.8 billion km",
                year: "84 Earth years",
                day: "17 hours",
                moons: 27,
                radius: "25,362 km",
                gravity: "8.69 m/s²"
            },
            funFacts: [
                "Uranus rotates on its side.",
                "It is the coldest planet in the solar system.",
                "It has faint rings."
            ],
            missions: [
                {
                    name: "Voyager 2",
                    year: "1986",
                    status: "Completed",
                    agency: "NASA",
                    objective: "Grand Tour of the outer planets.",
                    desc: "The only spacecraft to visit Uranus.",
                    fullDesc: "Voyager 2 flew by Uranus in January 1986, discovering 10 new moons and investigating the planet's unique tilted magnetic field."
                }
            ]
        },
        neptune: {
            name: "Neptune",
            type: "Ice Giant",
            desc: "Dark, cold and whipped by supersonic winds, ice giant Neptune is the eighth and most distant planet in our solar system.",
            stats: {
                distance: "4.5 billion km",
                year: "165 Earth years",
                day: "16 hours",
                moons: 14,
                radius: "24,622 km",
                gravity: "11.15 m/s²"
            },
            funFacts: [
                "Neptune has the strongest winds in the solar system.",
                "It was predicted by mathematics before it was seen.",
                "It has a Great Dark Spot."
            ],
            missions: [
                {
                    name: "Voyager 2",
                    year: "1989",
                    status: "Completed",
                    agency: "NASA",
                    objective: "Grand Tour of the outer planets.",
                    desc: "The only spacecraft to visit Neptune.",
                    fullDesc: "Voyager 2 passed about 3,000 miles above Neptune's north pole. It observed the Great Dark Spot and confirmed the existence of faint rings."
                }
            ]
        },
        pluto: {
            name: "Pluto",
            type: "Dwarf Planet",
            desc: "Pluto is a complex world of ice mountains and frozen plains. Once considered the ninth planet, it is the most famous dwarf planet.",
            stats: { distance: "5.9 billion km", year: "248 Earth years", day: "153 hours", moons: 5, radius: "1,188 km", gravity: "0.62 m/s²" },
            funFacts: ["Pluto has a heart-shaped glacier.", "Its orbit is highly elliptical and tilted.", "It is smaller than Earth's Moon."],
            missions: [
                { name: "New Horizons", year: "2015", status: "Completed", agency: "NASA", objective: "First reconnaissance of Pluto.", desc: "Flew by Pluto providing the first close-up images.", fullDesc: "New Horizons revealed stunning details of Pluto's surface, including nitrogen ice plains and water-ice mountains." }
            ]
        },
        ceres: {
            name: "Ceres",
            type: "Dwarf Planet",
            desc: "Ceres is the largest object in the asteroid belt between Mars and Jupiter and the only dwarf planet located in the inner solar system.",
            stats: { distance: "413 million km", year: "4.6 Earth years", day: "9 hours", moons: 0, radius: "476 km", gravity: "0.28 m/s²" },
            funFacts: ["It accounts for one-third of the asteroid belt's mass.", "It has mysterious bright spots.", "It was the first dwarf planet visited by a spacecraft."],
            missions: [
                { name: "Dawn", year: "2015", status: "Completed", agency: "NASA", objective: "Orbit and study Ceres.", desc: "Mapped the surface of Ceres in detail.", fullDesc: "Dawn was the first mission to orbit two extraterrestrial destinations (Vesta and Ceres), discovering water-bearing minerals on Ceres." }
            ]
        },
        haumea: {
            name: "Haumea",
            type: "Dwarf Planet",
            desc: "Haumea is a fast-spinning dwarf planet located in the Kuiper Belt. Its rapid rotation makes it shaped like an American football.",
            stats: { distance: "6.4 billion km", year: "284 Earth years", day: "3.9 hours", moons: 2, radius: "816 km", gravity: "0.4 m/s²" },
            funFacts: ["It spins faster than any other large object in our solar system.", "It has rings.", "It is made almost entirely of rock with an ice crust."],
            missions: []
        },
        makemake: {
            name: "Makemake",
            type: "Dwarf Planet",
            desc: "Makemake is a slightly smaller dwarf planet than Pluto, located in the Kuiper Belt, and is covered in frozen methane.",
            stats: { distance: "6.8 billion km", year: "305 Earth years", day: "22.5 hours", moons: 1, radius: "715 km", gravity: "0.5 m/s²" },
            funFacts: ["Its discovery led to the creation of the 'dwarf planet' category.", "It has a moon nicknamed MK 2.", "It is extremely cold, around -243°C."],
            missions: []
        },
        eris: {
            name: "Eris",
            type: "Dwarf Planet",
            desc: "Eris is one of the largest known dwarf planets in our solar system. It's about the same size as Pluto but is three times farther from the Sun.",
            stats: { distance: "10.1 billion km", year: "558 Earth years", day: "25.9 hours", moons: 1, radius: "1,163 km", gravity: "0.82 m/s²" },
            funFacts: ["It is the most massive known dwarf planet.", "It is named after the Greek goddess of discord.", "Its discovery triggered the demotion of Pluto."],
            missions: []
        },
        sedna: {
            name: "Sedna",
            type: "Dwarf Planet",
            desc: "Sedna is a large minor planet in the outer reaches of the Solar System that is one of the most distant known objects.",
            stats: { distance: "13 billion km", year: "11,400 Earth years", day: "10 hours", moons: 0, radius: "497 km", gravity: "Unknown" },
            funFacts: ["It has one of the longest orbital periods of any known object.", "Its surface is one of the reddest in the solar system.", "It is currently near its closest approach to the Sun."],
            missions: []
        },
        quaoar: {
            name: "Quaoar",
            type: "Dwarf Planet",
            desc: "Quaoar is a massive dwarf planet candidate in the Kuiper belt, notable for possessing a ring system.",
            stats: { distance: "6.5 billion km", year: "288 Earth years", day: "17.6 hours", moons: 1, radius: "555 km", gravity: "Unknown" },
            funFacts: ["It has rings despite its small size.", "It has signs of ancient cryovolcanism.", "Its moon is named Weywot."],
            missions: []
        },
        kepler186f: {
            name: "Kepler-186f",
            type: "Exoplanet",
            desc: "Kepler-186f is the first Earth-size exoplanet discovered in the habitable zone of another star.",
            stats: { distance: "500 light-years", year: "130 Earth days", day: "Unknown", moons: 0, radius: "6,600 km", gravity: "Unknown" },
            funFacts: ["It orbits a red dwarf star.", "Its star is much cooler and redder than our Sun.", "It resides in the 'Goldilocks zone'."],
            missions: []
        },
        proximab: {
            name: "Proxima Centauri b",
            type: "Exoplanet",
            desc: "Proxima Centauri b is an exoplanet orbiting within the habitable zone of the closest star to the Sun, Proxima Centauri.",
            stats: { distance: "4.2 light-years", year: "11.2 Earth days", day: "Unknown", moons: 0, radius: "6,800 km", gravity: "Unknown" },
            funFacts: ["It is the closest known exoplanet to Earth.", "It receives about 65% of the energy from its star that Earth gets from the Sun.", "It might be tidally locked."],
            missions: []
        },
        trappist1e: {
            name: "TRAPPIST-1e",
            type: "Exoplanet",
            desc: "TRAPPIST-1e is a rocky, Earth-sized exoplanet orbiting within the habitable zone of the ultra-cool dwarf star TRAPPIST-1.",
            stats: { distance: "39 light-years", year: "6.1 Earth days", day: "Unknown", moons: 0, radius: "5,800 km", gravity: "Unknown" },
            funFacts: ["It is part of a system with seven Earth-sized planets.", "It has a density similar to Earth, suggesting an iron core.", "It is considered one of the best targets to search for signs of life."],
            missions: []
        },
        cancri55e: {
            name: "55 Cancri e",
            type: "Exoplanet",
            desc: "55 Cancri e is a super-Earth exoplanet orbiting a Sun-like star. It is believed to be a 'lava world' with an ocean of magma on its dayside.",
            stats: { distance: "41 light-years", year: "18 Earth hours", day: "Tidally locked", moons: 0, radius: "12,000 km", gravity: "Unknown" },
            funFacts: ["It orbits its star in less than one Earth day.", "It may have an atmosphere of vaporized rock.", "It was once thought to be a 'diamond planet'."],
            missions: []
        },
        wasp12b: {
            name: "WASP-12b",
            type: "Exoplanet",
            desc: "WASP-12b is a hot Jupiter exoplanet that is being torn apart by its host star's intense gravity.",
            stats: { distance: "1,400 light-years", year: "1.1 Earth days", day: "Tidally locked", moons: 0, radius: "133,000 km", gravity: "Unknown" },
            funFacts: ["It is shaped like an egg due to tidal forces.", "It absorbs 94% of the light that hits it, making it pitch black.", "It is doomed to be devoured by its star in 3 million years."],
            missions: []
        },
        hd189733b: {
            name: "HD 189733 b",
            type: "Exoplanet",
            desc: "HD 189733 b is a hot Jupiter known for its beautiful deep blue color, which is caused by a deadly atmosphere.",
            stats: { distance: "64 light-years", year: "2.2 Earth days", day: "Tidally locked", moons: 0, radius: "81,000 km", gravity: "Unknown" },
            funFacts: ["It rains molten glass sideways.", "Its winds blow at 5,400 mph (2 km/s).", "Its blue color comes from silicate particles in its clouds."],
            missions: []
        }
    },
    discoveries: (typeof discoveriesData !== 'undefined') ? discoveriesData : [],
    gallery: (typeof galleryItems !== 'undefined') ? galleryItems : []
};
