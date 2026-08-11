/* 
================================================================
   ALAHARI BADHRINATH - PORTFOLIO TYPING EFFECT
   Initializes Typed.js for dynamic professional subtitles.
================================================================
*/

window.addEventListener('DOMContentLoaded', () => {
    const typedElement = document.querySelector('.typed-text');
    if (typedElement && typeof Typed !== 'undefined') {
        new Typed('.typed-text', {
            strings: [
                'Artificial Intelligence',
                'Machine Learning',
                'Data Analytics',
                'Web Development'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
});
