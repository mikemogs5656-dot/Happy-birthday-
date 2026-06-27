// Controls panel display view states
function nextScreen(screenNumber) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    document.getElementById(`screen-${screenNumber}`).classList.add('active');
}

// Creative Upgrade: Background Heart Burst Emitter
function spawnHeartExplosion() {
    const particleContainer = document.getElementById('particles-container');
    const customIcons = ['❤️', '💖', '✨', '🌸', '💓'];
    
    // Spawns 40 custom particle layers
    for (let i = 0; i < 40; i++) {
        const heartItem = document.createElement('div');
        heartItem.classList.add('bursting-heart');
        
        heartItem.innerText = customIcons[Math.floor(Math.random() * customIcons.length)];
        heartItem.style.left = Math.random() * 100 + 'vw';
        heartItem.style.animationDuration = (Math.random() * 2 + 1.5) + 's'; 
        heartItem.style.fontSize = (Math.random() * 15 + 18) + 'px';
        
        particleContainer.appendChild(heartItem);
        
        // Clean up trace memory after runtime ends
        setTimeout(() => {
            heartItem.remove();
        }, 3500);
    }
}

// Specialized Star Emitter for the final screen layout
function spawnStarExplosion() {
    const particleContainer = document.getElementById('particles-container');
    const starIcons = ['✨', '⭐', '🌕', '💛'];
    
    for (let i = 0; i < 35; i++) {
        const starItem = document.createElement('div');
        starItem.classList.add('bursting-heart');
        starItem.style.color = "#ffb703";
        
        starItem.innerText = starIcons[Math.floor(Math.random() * starIcons.length)];
        starItem.style.left = Math.random() * 100 + 'vw';
        starItem.style.animationDuration = (Math.random() * 2.5 + 1) + 's'; 
        starItem.style.fontSize = (Math.random() * 12 + 14) + 'px';
        
        particleContainer.appendChild(starItem);
        
        setTimeout(() => {
            starItem.remove();
        }, 3500);
    }
}

// State engine tracker for screen 1 hearts filling click actions
let currentFillIndex = 0;
function fillHearts() {
    currentFillIndex++;
    
    // Fires interactive heart bursts across the interface canvas
    spawnHeartExplosion();
    
    if (currentFillIndex === 1) {
        document.getElementById('h1').classList.add('full');
    } else if (currentFillIndex === 2) {
        document.getElementById('h2').classList.add('full');
    } else if (currentFillIndex === 3) {
        document.getElementById('h3').classList.add('full');
        
        // Brief timing pause before automated transition slide to Screen 2
        setTimeout(() => {
            nextScreen(2);
        }, 800);
    }
}

// Opening timer screen bar driver engine
function triggerLoadingScreen() {
    nextScreen(4);
    let fillTarget = document.getElementById('loading-bar');
    let widthProgress = 0;
    
    let processTicker = setInterval(() => {
        if (widthProgress >= 100) {
            clearInterval(processTicker);
            nextScreen(5);
        } else {
            widthProgress += 4; 
            fillTarget.style.width = widthProgress + '%';
        }
    }, 80);
}

// Triggers transition into the starry ending screen
function triggerFinalScreen() {
    nextScreen(7);
    // Fires a gorgeous rain of stars instead of hearts
    spawnStarExplosion();
}