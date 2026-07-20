// Wedding Date: August 7, 2026
const weddingDate = new Date('2026-08-07T19:00:00').getTime();

// DOM Elements
const envelopeScreen = document.getElementById('envelopeScreen');
const invitationScreen = document.getElementById('invitationScreen');
const musicToggle = document.getElementById('musicToggle');
const backgroundMusic = document.getElementById('backgroundMusic');
const flowersContainer = document.getElementById('flowersContainer');

let isMusicPlaying = false;

// Open Invitation
function openInvitation() {
    envelopeScreen.classList.remove('active');
    invitationScreen.classList.add('active');
    
    // Start falling flowers
    createFallingFlowers();
}

// Music Toggle
musicToggle.addEventListener('click', function() {
    if (isMusicPlaying) {
        backgroundMusic.pause();
        musicToggle.textContent = '🎵 شغل الموسيقى';
        musicToggle.classList.remove('playing');
    } else {
        backgroundMusic.play();
        musicToggle.textContent = '⏸️ وقف الموسيقى';
        musicToggle.classList.add('playing');
    }
    isMusicPlaying = !isMusicPlaying;
});

// Countdown Timer
function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown(); // Initial call

// Falling Flowers Animation
function createFallingFlowers() {
    const flowers = ['🌹', '🌸', '🌷', '🌺', '🌻'];
    
    function createFlower() {
        if (!invitationScreen.classList.contains('active')) return;
        
        const flower = document.createElement('div');
        const flowerType = flowers[Math.floor(Math.random() * flowers.length)];
        const left = Math.random() * 100;
        const duration = 5 + Math.random() * 3;
        
        flower.classList.add('flower');
        flower.textContent = flowerType;
        flower.style.left = left + '%';
        flower.style.animationDuration = duration + 's';
        flower.style.animationDelay = Math.random() * 0.5 + 's';
        
        flowersContainer.appendChild(flower);
        
        setTimeout(() => flower.remove(), (duration + 0.5) * 1000);
    }
    
    // Create flowers every 300-500ms
    const flowerInterval = setInterval(() => {
        if (invitationScreen.classList.contains('active')) {
            createFlower();
        } else {
            clearInterval(flowerInterval);
        }
    }, 300 + Math.random() * 200);
}

// Initialize
console.log('✨ Wedding Invitation Loaded');
console.log('📅 Wedding Date: August 7, 2026 at 7:00 PM');
console.log('📍 Location: Rivera Hall - The Umbrellas');
