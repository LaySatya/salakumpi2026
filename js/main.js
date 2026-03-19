// main.js - App initialization
// Wait for DOM and external scripts to load

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Lucide icons first
    lucide.createIcons();
    
    // Initialize app
    init();
    
    // Start countdown timer
    startCountdown();
});

function init() {
    renderTeachers();
}

// Countdown Timer to Salakumpi 2026 (April 13, 2026)
function startCountdown() {
    const targetDate = new Date('2026-04-13T00:00:00').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const timeLeft = targetDate - now;
        
        if (timeLeft > 0) {
            const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
            
            // Update DOM elements if they exist
            if (document.getElementById('days')) {
                document.getElementById('days').textContent = String(days).padStart(2, '0');
            }
            if (document.getElementById('hours')) {
                document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            }
            if (document.getElementById('minutes')) {
                document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            }
            if (document.getElementById('seconds')) {
                document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
            }
        } else {
            // Event has reached
            if (document.getElementById('days')) {
                document.getElementById('days').textContent = '00';
            }
            if (document.getElementById('hours')) {
                document.getElementById('hours').textContent = '00';
            }
            if (document.getElementById('minutes')) {
                document.getElementById('minutes').textContent = '00';
            }
            if (document.getElementById('seconds')) {
                document.getElementById('seconds').textContent = '00';
            }
        }
    }
    
    // Initial update
    updateCountdown();
    
    // Update every second
    setInterval(updateCountdown, 1000);
}
