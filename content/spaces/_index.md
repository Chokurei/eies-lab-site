---
title: Spaces
type: landing
# One block (layouts/_partials/hbx/blocks/spaces/): title, the validation pathway, then what we have built.
# Keep in sync with _index.zh.md. Pathway status: active | emerging | planning.
# built.items[].stages: pathway step numbers (1-4) the system belongs to; video/poster: paths under assets/.
sections:
  - block: spaces
    id: spaces
    content:
      eyebrow: Spaces
      title: From Simulation to the Field
      pathway:
        items:
          - name: Data & Physics-Based Simulation
            image: spaces/stage-1.jpg
            status: active
            description: Energy data and physics-based models of solar resources, buildings, storage and networks — the starting point for every method.
          - name: Closed-Loop Digital Experiments
            image: spaces/stage-2.jpg
            status: active
            description: Agents act inside simulated energy systems and learn from the consequences, before anything touches real hardware.
          - name: Hardware-in-the-Loop & Device Tests
            image: spaces/stage-3.jpg
            status: emerging
            description: Real sensors, batteries, inverters and controllable loads connected to simulation, so decisions meet real device behaviour.
          - name: Real-World Feedback & Field Validation
            image: spaces/stage-4.jpg
            status: planning
            description: Deployment in real buildings and energy sites, where physical feedback closes the loop and tests reliability.
      built:
        title: Built in the Lab
        lead: Systems, platforms and demos we design and build ourselves.
        items:
          - name: SUNPRINT
            kind: Platform
            stages: [1]
            tagline: Every roof. Every facade. Every field, lake & mountain.
            description: One spatial-intelligence stack that turns sunlight into actionable energy intelligence — from 2.5D city footprints and real-scene 3D to parametric PV BIM, generative block design and utility-scale arrays in mountains, farms and waters.
            video: media/spaces/sunprint-loop.mp4
            poster: media/spaces/sunprint-poster.jpg
            metrics:
              - value: 100×
                label: faster than ray casting, 2.85% error
              - value: 313k
                label: Hong Kong buildings, live across 277 cities
              - value: +50%
                label: solar yield per m² in the best block layout
            layers: [City-scale solar, Shadows & forecast, Parametric PV BIM, Generative blocks, "Land, agri & water"]
          - name: IPT4U
            kind: Platform
            stages: [1]
            tagline: One platform. Every topic.
            description: One 3D platform that brings a city's scattered data and models together for extreme-weather resilience — Resilience studies that take a hazard from data to analysis to a one-click report, a City Data Hub with every building in 3D, and an Interface for plugging in your own data and models under one shared standard.
            video: media/spaces/ipt4u-loop.mp4
            poster: media/spaces/ipt4u-poster.jpg
            metrics:
              - value: "247"
                label: critical facilities mapped, including 44 hospitals
              - value: "6"
                label: city layers, from terrain to typhoons, on one 1 km grid
              - value: 1 click
                label: from a chosen event to a downloadable report
            layer_prefix: ""
            layers: [Resilience, City Data Hub, Interface]
          - name: RoboDC
            kind: Research preview
            stages: [2]
            tagline: Robots for cooler data centers.
            description: A physics-grounded simulation and learning platform for energy-aware embodied intelligence in data centers. Can a mobile robot find the hot spots that fixed sensors miss, and help the cooling system safely use less energy? At the proposal stage; the footage shows concept renders.
            video: media/spaces/robodc-loop.mp4
            poster: media/spaces/robodc-poster.jpg
            layer_prefix: ""
            layers: [Traversable hall, Workload shift, Next-stop choice, Thermal scan, Three-height probe, Cooling decision]
          - name: PolyU Digital Twin
            kind: Demo
            stages: [1]
            tagline: A photoreal campus twin that runs in the browser.
            description: A digital twin of PolyU's Hung Hom campus that runs entirely in the browser — the Lands Department's photoreal 3D mesh with OpenStreetMap buildings and roads, driven by simulated live data on occupancy, energy, temperature and CO₂ for every building, with day–night, weather, people and traffic, and campus walking navigation down to a single floor.
            video: media/spaces/polyu-twin-loop.mp4
            poster: media/spaces/polyu-twin-poster.jpg
            numbered: false
            layers: [Photoreal 3D, Live dashboard, Energy heatmap, Floor-level twin, Walking navigation, Street View]
          - name: Kowloon Light Field
            kind: Platform
            stages: [1]
            tagline: Where the sunlight is, every 5 m and every hour, for buildings and low-altitude flight.
            description: A 3D light-field digital twin of Kowloon's urban core — direct sun, sky diffuse light and building reflections resolved on a 5 m voxel grid for every hour of the year, from street level to 120 m. On top sits a low-altitude workbench with drone flight demos, a Hong Kong-wide map of when chasing light gains or loses a drone energy, a net-energy ledger for comparing routes, and nearby spots to perch and recharge.
            video: media/spaces/kowloon-lightfield-loop.mp4
            poster: media/spaces/kowloon-lightfield-poster.jpg
            numbered: false
            layers: [Year-round 3D light field, "Sun, sky & reflections", Street-canyon sections, Drone flight demo, Light-chasing gain & loss, Perch-and-recharge spots]
---
