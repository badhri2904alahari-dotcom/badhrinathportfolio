/* 
================================================================
   ALAHARI BADHRINATH - PORTFOLIO CORE APPLICATION
   Coordinates UI interactions: preloader, mobile navigation,
   modals, tabs, form validation, tilt, and cursor glow.
================================================================
*/

window.addEventListener('load', () => {
    // --- Preloader screen exit ---
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 600);
    }
});

window.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('open');
            const icon = navToggle.querySelector('i');
            if (icon) {
                if (navMenu.classList.contains('open')) {
                    icon.className = 'ri-close-line';
                } else {
                    icon.className = 'ri-menu-line';
                }
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navMenu.classList.remove('open');
                const icon = navToggle.querySelector('i');
                if (icon) icon.className = 'ri-menu-line';
            }
        });

        // Close mobile drawer when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                const icon = navToggle.querySelector('i');
                if (icon) icon.className = 'ri-menu-line';
            });
        });
    }

    // --- Mouse Glow ---
    const glow = document.getElementById('mouse-glow');

    document.addEventListener('mousemove', (e) => {
        if (glow) {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        }
    });

    // --- Skills Tab Switcher ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const skillsContents = document.querySelectorAll('.skills-content');

    function animateSkillBars(container) {
        const progressBars = container.querySelectorAll('.skill-progress');
        progressBars.forEach(bar => {
            const val = bar.getAttribute('data-value');
            bar.style.width = val + '%';
        });
    }

    // Trigger initial tab skill bars animation
    const initialActiveContent = document.querySelector('.skills-content.active');
    if (initialActiveContent) {
        setTimeout(() => animateSkillBars(initialActiveContent), 300);
    }

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetCategory = btn.getAttribute('data-category');

            tabBtns.forEach(b => b.classList.remove('active'));
            skillsContents.forEach(c => {
                c.classList.remove('active');
                // reset widths
                c.querySelectorAll('.skill-progress').forEach(bar => bar.style.width = '0%');
            });

            btn.classList.add('active');
            const targetContent = document.getElementById(targetCategory);
            if (targetContent) {
                targetContent.classList.add('active');
                setTimeout(() => animateSkillBars(targetContent), 100);
            }
        });
    });

    // --- Project Detail Modal ---
    const projectModals = {
        'healthhygiene': {
            title: 'Health and Hygiene',
            category: 'Web Development & Wellness',
            desc: 'Health and Hygiene is an interactive web platform designed to promote personal wellness habits, sanitary practices, and community health awareness. Built with smooth responsive styling and dynamic layout structure, it empowers users with practical insights for daily wellbeing.',
            tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
            img: 'assets/images/projects/healthhygiene.jpg',
            github: 'https://github.com/AlahariBadhrinath/Healthandhygiene',
            demo: 'https://badhri2904alahari-dotcom.github.io/Healthandhygiene/'
        },
        'spam': {
            title: 'Email Spam Classification',
            category: 'Machine Learning',
            desc: 'A robust data science application built to classify emails into spam or ham. Utilizing supervised machine learning, it extracts features from text corpora using TF-IDF vectorization and fits Naive Bayes and Logistic Regression classifiers. The model achieves high accuracy and low false-positive rates, demonstrating strong capability in text processing, analytical preprocessing, and model fine-tuning.',
            tech: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'NLTK'],
            img: 'assets/images/projects/spam.jpg',
            github: 'https://github.com/AlahariBadhrinath',
            demo: '#'
        },
        'jobspace': {
            title: 'Job Space',
            category: 'Web Development',
            desc: 'Job Space is a modern, responsive job board platform that connects job seekers with employers. It features smooth dashboard interfaces, active filters for searching openings, profile builders, application status logs, and a clean minimalist design optimized for recruiter workflows. The portal exhibits premium frontend responsive layout architecture and interactive UI controls.',
            tech: ['HTML5', 'CSS3', 'JavaScript (ES6)', 'Flexbox & Grid'],
            img: 'assets/images/projects/jobspace.jpg',
            github: 'https://github.com/AlahariBadhrinath',
            demo: '#'
        }
    };

    const modalOverlay = document.getElementById('project-modal');
    const modalContainer = modalOverlay ? modalOverlay.querySelector('.modal-container') : null;
    const readMoreBtns = document.querySelectorAll('.read-more-btn');

    if (modalOverlay && modalContainer) {
        const closeBtn = modalOverlay.querySelector('.modal-close');

        const openProjectModal = (projectId) => {
            const data = projectModals[projectId];
            if (!data) return;

            modalOverlay.querySelector('.modal-hero-img').src = data.img;
            modalOverlay.querySelector('.modal-hero-img').alt = data.title;
            modalOverlay.querySelector('.modal-title').textContent = data.title;
            modalOverlay.querySelector('.modal-category').textContent = data.category;
            modalOverlay.querySelector('.modal-desc').textContent = data.desc;

            // Generate tech tags
            const techContainer = modalOverlay.querySelector('.modal-tech-tags');
            techContainer.innerHTML = '';
            data.tech.forEach(t => {
                const span = document.createElement('span');
                span.className = 'tech-tag';
                span.textContent = t;
                techContainer.appendChild(span);
            });

            // Update action links
            const githubLink = modalOverlay.querySelector('.modal-link-github');
            const demoLink = modalOverlay.querySelector('.modal-link-demo');
            githubLink.href = data.github;
            demoLink.href = data.demo;

            modalOverlay.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Lock background scroll
        };

        const closeProjectModal = () => {
            modalOverlay.style.display = 'none';
            document.body.style.overflow = ''; // Release scroll
        };

        readMoreBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const projectId = btn.getAttribute('data-project');
                openProjectModal(projectId);
            });
        });

        closeBtn.addEventListener('click', closeProjectModal);
        
        // Close modal when clicking outside the container
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) {
                closeProjectModal();
            }
        });
    }

    // --- Certificate Lightbox Viewer ---
    const certCards = document.querySelectorAll('.cert-card');
    const lightboxOverlay = document.getElementById('cert-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');

    if (lightboxOverlay && lightboxImg) {
        const lightboxClose = lightboxOverlay.querySelector('.lightbox-close');

        certCards.forEach(card => {
            card.addEventListener('click', () => {
                const imgSrc = card.querySelector('.cert-img').src;
                const title = card.querySelector('.cert-title').textContent;
                const issuer = card.querySelector('.cert-issuer').textContent;

                lightboxImg.src = imgSrc;
                lightboxImg.alt = title;
                lightboxCaption.textContent = `${issuer} - ${title}`;

                lightboxOverlay.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            });
        });

        const closeLightbox = () => {
            lightboxOverlay.style.display = 'none';
            document.body.style.overflow = '';
        };

        lightboxClose.addEventListener('click', closeLightbox);
        lightboxOverlay.addEventListener('click', (e) => {
            if (e.target === lightboxOverlay || e.target === lightboxImg.parentElement) {
                closeLightbox();
            }
        });
    }

    // --- Contact Form Inline Validation ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const nameInput = document.getElementById('form-name');
        const emailInput = document.getElementById('form-email');
        const subjectInput = document.getElementById('form-subject');
        const messageInput = document.getElementById('form-message');
        const formStatus = document.getElementById('form-status');

        const validateEmail = (email) => {
            const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            return re.test(String(email).toLowerCase());
        };

        const showError = (input, message) => {
            const group = input.parentElement;
            const errorSpan = group.querySelector('.form-error');
            if (errorSpan) {
                errorSpan.textContent = message;
                errorSpan.style.display = 'block';
                input.style.borderBottomColor = '#e06c75'; // soft red border
            }
        };

        const clearError = (input) => {
            const group = input.parentElement;
            const errorSpan = group.querySelector('.form-error');
            if (errorSpan) {
                errorSpan.style.display = 'none';
                input.style.borderBottomColor = ''; // Reset border
            }
        };

        // Clear error as user types
        const inputs = [nameInput, emailInput, subjectInput, messageInput];
        inputs.forEach(inp => {
            if (inp) {
                inp.addEventListener('input', () => {
                    clearError(inp);
                });
            }
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Name check
            if (!nameInput.value.trim()) {
                showError(nameInput, 'Name is required.');
                isValid = false;
            } else {
                clearError(nameInput);
            }

            // Email check
            if (!emailInput.value.trim()) {
                showError(emailInput, 'Email is required.');
                isValid = false;
            } else if (!validateEmail(emailInput.value)) {
                showError(emailInput, 'Please enter a valid email address.');
                isValid = false;
            } else {
                clearError(emailInput);
            }

            // Subject check
            if (!subjectInput.value.trim()) {
                showError(subjectInput, 'Subject is required.');
                isValid = false;
            } else {
                clearError(subjectInput);
            }

            // Message check
            if (!messageInput.value.trim()) {
                showError(messageInput, 'Message is required.');
                isValid = false;
            } else {
                clearError(messageInput);
            }

            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                
                // Show sending state
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> SENDING...';
                
                // Simulate message dispatch
                setTimeout(() => {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = 'Thank you! Your message has been sent successfully.';
                    formStatus.style.display = 'block';
                    
                    contactForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;

                    // Clear success message after 5 seconds
                    setTimeout(() => {
                        formStatus.style.display = 'none';
                    }, 5000);
                }, 1500);
            } else {
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Please fill out all required fields correctly.';
                formStatus.style.display = 'block';
            }
        });
    }

    // --- Vanilla Tilt.js Init ---
    if (typeof VanillaTilt !== 'undefined') {
        const tiltCards = document.querySelectorAll('.project-card');
        VanillaTilt.init(tiltCards, {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.15,
            scale: 1.02
        });
    }
});
