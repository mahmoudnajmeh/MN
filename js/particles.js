class ParticleBackground {
    constructor(elementId) {
        this.elementId = elementId;
    }

    init() {
        this.loadParticles();

        if (!("ResizeObserver" in window)) return;

        const container = document.getElementById(this.elementId);
        const instance = window.pJSDom.find(
            ({ pJS }) => pJS.canvas.el.parentElement === container,
        )?.pJS;
        if (!instance) return;

        const canvas = instance.canvas;
        new ResizeObserver(() => {
            const ratio = canvas.pxratio || 1;
            const width = Math.round(canvas.el.offsetWidth * ratio);
            const height = Math.round(canvas.el.offsetHeight * ratio);
            if (!width || !height || (canvas.el.width === width && canvas.el.height === height)) {
                return;
            }

            canvas.w = width;
            canvas.h = height;
            canvas.el.width = width;
            canvas.el.height = height;
            instance.fn.vendors.densityAutoParticles();
        }).observe(canvas.el);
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
                    resize: !("ResizeObserver" in window)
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
