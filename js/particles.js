class ParticleBackground {
    constructor(elementId) {
        this.elementId = elementId;
    }

    init() {
        this.loadParticles();
    }

    loadParticles() {
        particlesJS(this.elementId, {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: ['#3b82f6', '#6db33f', '#3776ab'] },
                shape: { type: 'circle', stroke: { width: 0, color: '#000000' } },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#3b82f6',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'repulse' },
                    onclick: { enable: true, mode: 'push' },
                    resize: true
                },
                modes: {
                    grab: { distance: 400, line_linked: { opacity: 1 } },
                    bubble: { distance: 400, size: 40, duration: 2, opacity: 8 },
                    repulse: { distance: 100, duration: 0.4 },
                    push: { particles_nb: 4 },
                    remove: { particles_nb: 2 }
                }
            },
            retina_detect: true
        });
    }
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const particleBackground = new ParticleBackground("particles-js");
    particleBackground.init();
}
