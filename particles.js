/* 
================================================================
   ALAHARI BADHRINATH - PORTFOLIO PARTICLES CONFIG
   Uses particles.js library to render background elements.
================================================================
*/

window.addEventListener('DOMContentLoaded', () => {
    if (typeof particlesJS !== 'undefined') {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const color = isDark ? '#D6B36A' : '#D6B36A'; // Use Gold for particles in both themes
        const lineLinkedColor = isDark ? '#888888' : '#D6B36A';

        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 45,
                    "density": {
                        "enable": true,
                        "value_area": 800
                    }
                },
                "color": {
                    "value": color
                },
                "shape": {
                    "type": "circle",
                    "stroke": {
                        "width": 0,
                        "color": "#000000"
                    },
                    "polygon": {
                        "nb_sides": 5
                    }
                },
                "opacity": {
                    "value": 0.25,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 0.5,
                        "opacity_min": 0.1,
                        "sync": false
                    }
                },
                "size": {
                    "value": 2.5,
                    "random": true,
                    "anim": {
                        "enable": true,
                        "speed": 1.5,
                        "size_min": 0.8,
                        "sync": false
                    }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": lineLinkedColor,
                    "opacity": 0.1,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 1.2,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                    "attract": {
                        "enable": true,
                        "rotateX": 600,
                        "rotateY": 1200
                    }
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": {
                        "enable": true,
                        "mode": "grab"
                    },
                    "onclick": {
                        "enable": false,
                        "mode": "push"
                    },
                    "resize": true
                },
                "modes": {
                    "grab": {
                        "distance": 140,
                        "line_linked": {
                            "opacity": 0.25
                        }
                    },
                    "bubble": {
                        "distance": 400,
                        "size": 40,
                        "duration": 2,
                        "opacity": 8,
                        "speed": 3
                    },
                    "repulse": {
                        "distance": 200,
                        "duration": 0.4
                    },
                    "push": {
                        "particles_nb": 4
                    },
                    "remove": {
                        "particles_nb": 2
                    }
                }
            },
            "retina_detect": true
        });

        // Re-initialize particles on theme switch to update color scheme if desired
        const themeObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'data-theme') {
                    // Slight timeout to let style change complete
                    setTimeout(() => {
                        const newIsDark = document.documentElement.getAttribute('data-theme') === 'dark';
                        if (window.pJSDom && window.pJSDom.length > 0) {
                            const pJS = window.pJSDom[0].pJS;
                            pJS.particles.color.value = '#D6B36A';
                            pJS.particles.line_linked.color = newIsDark ? '#888888' : '#D6B36A';
                            pJS.fn.particlesRefresh();
                        }
                    }, 100);
                }
            });
        });

        themeObserver.observe(document.documentElement, { attributes: true });
    }
});
