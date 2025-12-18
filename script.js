// WORST CHRISTMAS JAVASCRIPT EVER
let isPartyMode = false;
let soundsEnabled = true;
let chaosLevel = 0;

// Sound effects using Web Audio API (annoying beeps and boops)
function playSound(type) {
    if (!soundsEnabled) return;
    
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    let frequency = 440;
    let duration = 0.2;
    
    switch(type) {
        case 'ho-ho-ho':
            // Three quick beeps
            [300, 400, 500].forEach((freq, i) => {
                setTimeout(() => {
                    const osc = audioContext.createOscillator();
                    const gain = audioContext.createGain();
                    osc.connect(gain);
                    gain.connect(audioContext.destination);
                    osc.frequency.value = freq;
                    osc.type = 'square';
                    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
                    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                    osc.start();
                    osc.stop(audioContext.currentTime + 0.3);
                }, i * 200);
            });
            return;
        case 'jingle':
            frequency = 800;
            oscillator.type = 'sine';
            break;
        case 'sleigh':
            frequency = 200;
            oscillator.type = 'sawtooth';
            duration = 0.5;
            break;
        case 'wind':
            frequency = 100;
            oscillator.type = 'sawtooth';
            duration = 1;
            break;
        case 'party':
            frequency = 1000;
            oscillator.type = 'square';
            break;
        case 'bell':
            frequency = 1200;
            oscillator.type = 'sine';
            break;
        case 'crash':
            frequency = 50;
            oscillator.type = 'sawtooth';
            duration = 0.8;
            break;
        case 'pop':
            frequency = 600;
            oscillator.type = 'square';
            duration = 0.1;
            break;
    }
    
    oscillator.frequency.value = frequency;
    oscillator.type = oscillator.type || 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);
}

// Screen shake effect
function shakeScreen() {
    document.body.classList.add('screen-shake');
    playSound('crash');
    setTimeout(() => {
        document.body.classList.remove('screen-shake');
    }, 500);
}

// Flash random colors
function flashColors() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
    let count = 0;
    const interval = setInterval(() => {
        document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        count++;
        if (count > 10) {
            clearInterval(interval);
            document.body.style.backgroundColor = '';
        }
    }, 100);
}

// Spin the entire page
function spinPage() {
    document.body.style.transform = 'rotate(360deg)';
    document.body.style.transition = 'transform 2s';
    setTimeout(() => {
        document.body.style.transform = '';
        document.body.style.transition = '';
    }, 2000);
}

// Make it snow (add falling emojis)
function makeItSnow() {
    const snowContainer = document.querySelector('.snow-container');
    const emojis = ['❄️', '🎄', '🎅', '🎁', '⭐', '🦌'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const snowflake = document.createElement('div');
            snowflake.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];
            snowflake.style.position = 'absolute';
            snowflake.style.left = Math.random() * 100 + '%';
            snowflake.style.top = '-50px';
            snowflake.style.fontSize = Math.random() * 20 + 10 + 'px';
            snowflake.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            snowflake.style.zIndex = '99';
            
            snowContainer.appendChild(snowflake);
            
            setTimeout(() => {
                snowflake.remove();
            }, 5000);
        }, i * 100);
    }
}

// Add CSS for falling animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Party mode - everything goes crazy
function partyMode() {
    isPartyMode = !isPartyMode;
    if (isPartyMode) {
        document.body.classList.add('epilepsy-mode');
        setInterval(() => {
            if (isPartyMode) {
                makeItSnow();
                flashColors();
                playSound('party');
            }
        }, 2000);
    } else {
        document.body.classList.remove('epilepsy-mode');
    }
}

// Random chaos when clicking hero
function randomChaos() {
    const chaosActions = [
        () => shakeScreen(),
        () => flashColors(),
        () => spinPage(),
        () => makeItSnow(),
        () => invertColors(),
        () => makeTextBigger(),
        () => addMoreSantas()
    ];
    
    const randomAction = chaosActions[Math.floor(Math.random() * chaosActions.length)];
    randomAction();
    
    chaosLevel++;
    if (chaosLevel > 5) {
        showAnnoyingPopup();
        chaosLevel = 0;
    }
}

// Bounce card effect
function bounceCard(card) {
    card.style.transform = 'scale(1.2) rotate(10deg)';
    card.style.transition = 'transform 0.3s ease';
    setTimeout(() => {
        card.style.transform = '';
    }, 300);
}

// Change background to random pattern
function changeBackground() {
    const patterns = [
        'linear-gradient(45deg, #ff0000, #00ff00)',
        'radial-gradient(circle, #ff00ff, #ffff00)',
        'conic-gradient(from 0deg, #ff0000, #00ff00, #0000ff, #ff0000)',
        'repeating-linear-gradient(45deg, #ff0000, #ff0000 10px, #00ff00 10px, #00ff00 20px)'
    ];
    document.body.style.background = patterns[Math.floor(Math.random() * patterns.length)];
}

// Invert all colors
function invertColors() {
    document.body.classList.toggle('inverted');
}

// Rotate everything
function rotateEverything() {
    document.body.classList.toggle('rotate-everything');
}

// Make text bigger
function makeTextBigger() {
    document.body.classList.toggle('bigger-text');
}

// Eat cookie (make it disappear)
function eatCookie(cookie) {
    cookie.style.transform = 'scale(0) rotate(720deg)';
    cookie.style.transition = 'transform 0.5s ease';
    setTimeout(() => {
        cookie.innerHTML = '💥';
        cookie.style.transform = 'scale(1)';
        setTimeout(() => {
            cookie.innerHTML = '🍪';
        }, 1000);
    }, 500);
}

// Play annoying music (just more beeps)
function playAnnoyingMusic() {
    const notes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88];
    let noteIndex = 0;
    
    const playNote = () => {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = notes[noteIndex % notes.length];
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
        
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.3);
        
        noteIndex++;
    };
    
    for (let i = 0; i < 20; i++) {
        setTimeout(playNote, i * 200);
    }
}

// Epilepsy mode (flashing colors)
function epilepsyMode() {
    document.body.classList.toggle('epilepsy-mode');
}

// Make everything blink
function makeEverythingBlink() {
    const elements = document.querySelectorAll('*');
    elements.forEach(el => {
        el.style.animation = 'blink 0.5s infinite';
    });
    
    setTimeout(() => {
        elements.forEach(el => {
            el.style.animation = '';
        });
    }, 5000);
}

// Reverse all text
function reverseText() {
    const textElements = document.querySelectorAll('h1, h2, h3, p, li, button');
    textElements.forEach(el => {
        if (el.textContent) {
            el.textContent = el.textContent.split('').reverse().join('');
        }
    });
}

// Make text rainbow
function makeTextRainbow() {
    const textElements = document.querySelectorAll('h1, h2, h3, p');
    textElements.forEach(el => {
        el.classList.toggle('rainbow-text');
    });
}

// Add more Santas
function addMoreSantas() {
    for (let i = 0; i < 10; i++) {
        const santa = document.createElement('div');
        santa.innerHTML = '🎅';
        santa.style.position = 'fixed';
        santa.style.left = Math.random() * 100 + '%';
        santa.style.top = Math.random() * 100 + '%';
        santa.style.fontSize = Math.random() * 50 + 20 + 'px';
        santa.style.zIndex = '999';
        santa.style.animation = 'dance 1s infinite';
        santa.style.pointerEvents = 'none';
        
        document.body.appendChild(santa);
        
        setTimeout(() => {
            santa.remove();
        }, 5000);
    }
}

// Break layout
function breakLayout() {
    document.body.classList.toggle('broken-layout');
}

// Footer chaos
function footerChaos() {
    const footer = document.querySelector('.footer');
    footer.style.transform = 'rotate(180deg) scale(1.5)';
    footer.style.transition = 'transform 1s ease';
    playSound('crash');
    
    setTimeout(() => {
        footer.style.transform = '';
    }, 2000);
}

// Show annoying popup
function showAnnoyingPopup() {
    const popup = document.getElementById('annoying-popup');
    popup.style.display = 'flex';
    playSound('ho-ho-ho');
}

// Close popup (but make it difficult)
function closePopup() {
    const popup = document.getElementById('annoying-popup');
    const button = popup.querySelector('.close-btn');
    
    // Move the button around a few times before actually closing
    let moveCount = 0;
    const moveButton = () => {
        if (moveCount < 3) {
            button.style.position = 'absolute';
            button.style.left = Math.random() * 200 + 'px';
            button.style.top = Math.random() * 100 + 'px';
            moveCount++;
            setTimeout(moveButton, 1000);
        } else {
            popup.style.display = 'none';
            button.style.position = '';
            button.style.left = '';
            button.style.top = '';
            moveCount = 0;
        }
    };
    moveButton();
}

// Auto-trigger some chaos on page load
window.addEventListener('load', () => {
    setTimeout(() => {
        makeItSnow();
    }, 2000);
    
    setTimeout(() => {
        showAnnoyingPopup();
    }, 10000);
    
    // Random chaos every 30 seconds
    setInterval(() => {
        if (Math.random() > 0.7) {
            randomChaos();
        }
    }, 30000);
});

// Add click sound to everything
document.addEventListener('click', () => {
    if (Math.random() > 0.5) {
        playSound('pop');
    }
});

// Konami code for ultimate chaos
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // ULTIMATE CHAOS MODE
        partyMode();
        makeEverythingBlink();
        addMoreSantas();
        epilepsyMode();
        playAnnoyingMusic();
        alert('🎅 ULTIMATE CHRISTMAS CHAOS ACTIVATED! 🎅');
        konamiCode = [];
    }
});

// Disable right-click (because why not be more annoying)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    playSound('ho-ho-ho');
    alert('🎅 Ho Ho Ho! No right-clicking on Christmas! 🎅');
});

// Random cursor changes
setInterval(() => {
    if (Math.random() > 0.8) {
        const cursors = ['🎄', '🎁', '⭐', '🦌', '❄️'];
        const randomCursor = cursors[Math.floor(Math.random() * cursors.length)];
        document.body.style.cursor = `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><text y="24" font-size="24">${randomCursor}</text></svg>'), auto`;
        
        setTimeout(() => {
            document.body.style.cursor = '';
        }, 2000);
    }
}, 5000);
