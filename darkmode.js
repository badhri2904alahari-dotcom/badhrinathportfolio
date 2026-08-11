/* 
================================================================
   ALAHARI BADHRINATH - PORTFOLIO THEME CONTROLLER
   Manages light and dark theme switching and persistence.
================================================================
*/

(function() {
    // Check for saved theme or system preference
    const savedTheme = localStorage.getItem('ab-portfolio-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Set initial theme
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', initialTheme);

    window.addEventListener('DOMContentLoaded', () => {
        const themeToggleBtn = document.getElementById('theme-toggle');
        
        // Update initial logos based on starting theme
        updateLogos(initialTheme);

        if (!themeToggleBtn) return;

        // Set initial icon state based on active theme
        updateThemeIcon(themeToggleBtn, initialTheme);

        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            // Set theme attribute
            document.documentElement.setAttribute('data-theme', newTheme);
            // Save to localStorage
            localStorage.setItem('ab-portfolio-theme', newTheme);
            // Update icon
            updateThemeIcon(themeToggleBtn, newTheme);
            // Update logos
            updateLogos(newTheme);
        });
    });

    function updateThemeIcon(btn, theme) {
        const icon = btn.querySelector('i');
        if (!icon) return;
        if (theme === 'dark') {
            icon.className = 'ri-sun-line'; // Sun
            btn.setAttribute('aria-label', 'Switch to Light Mode');
        } else {
            icon.className = 'ri-moon-line'; // Moon
            btn.setAttribute('aria-label', 'Switch to Dark Mode');
        }
    }

    function updateLogos(theme) {
        const logos = document.querySelectorAll('img[src*="assets/logo/"]');
        logos.forEach(img => {
            if (theme === 'dark') {
                img.src = 'assets/logo/logo-dark.png';
            } else {
                img.src = 'assets/logo/logo-light.png';
            }
        });
    }
})();
