/* 
================================================================
   ALAHARI BADHRINATH - PORTFOLIO SCROLL CONTROLLER
   Handles sticky navigation, scroll spy, scroll progress indicators,
   back-to-top button, and counter trigger animations.
================================================================
*/

window.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');
    const backToTopBtn = document.getElementById('back-to-top');
    const scrollBar = document.getElementById('scroll-progress');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // --- Sticky Header & Back to Top & Scroll Progress ---
    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        // Sticky Header
        if (scrollPos > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
        
        // Back to top
        if (scrollPos > 600) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
        
        // Scroll progress
        if (documentHeight > 0) {
            const scrollPercentage = (scrollPos / documentHeight) * 100;
            scrollBar.style.width = scrollPercentage + '%';
        }
        
        // --- Scroll Spy (Active Menu Links) ---
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // Back to top click listener
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- Counter Animation ---
    const statsSection = document.getElementById('about');
    let countersStarted = false;

    const startCounters = () => {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const speed = 200; // lower is slower
            
            const updateCount = () => {
                const count = +counter.innerText;
                const increment = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target;
                }
            };
            
            updateCount();
        });
    };

    // Intersection Observer for Stats Section
    if (statsSection && 'IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    startCounters();
                    countersStarted = true;
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        statsObserver.observe(statsSection);
    } else {
        // Fallback for older browsers
        setTimeout(startCounters, 1500);
    }
});
