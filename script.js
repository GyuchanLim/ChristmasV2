// WORST CHRISTMAS JAVASCRIPT EVER
let isPartyMode = false;
let soundsEnabled = true;
let chaosLevel = 0;

// Google Authentication
let googleUser = null;
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID'; // You'll need to replace this with your actual client ID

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

// Shake the entire page
function shakePage() {
    document.body.classList.add('screen-shake');
    setTimeout(() => {
        document.body.classList.remove('screen-shake');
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
        () => shakePage(),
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

// Christmas message variables
let christmasAttempts = 0;

// Show Christmas message popup
function showAnnoyingPopup() {
    const popup = document.getElementById('annoying-popup');
    const christmasInput = document.getElementById('christmas-input');
    const christmasFeedback = document.getElementById('christmas-feedback');
    
    christmasAttempts = 0;
    christmasInput.value = '';
    christmasFeedback.textContent = '';
    
    popup.style.display = 'flex';
    playSound('ho-ho-ho');
    
    // Focus on input after a short delay
    setTimeout(() => {
        christmasInput.focus();
    }, 500);
    
    // Add Enter key support
    christmasInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkChristmasMessage();
        }
    });
}

// Check Christmas message
function checkChristmasMessage() {
    const christmasInput = document.getElementById('christmas-input');
    const christmasFeedback = document.getElementById('christmas-feedback');
    const userMessage = christmasInput.value.trim();
    
    christmasAttempts++;
    
    if (!userMessage) {
        christmasFeedback.textContent = '❌ Please type something!';
        christmasFeedback.style.color = '#ff0000';
        playSound('crash');
        return;
    }
    
    // Check if message matches "Merry Christmas!" (case insensitive)
    if (userMessage.toLowerCase() === 'merry christmas!') {
        christmasFeedback.textContent = '🎉 Perfect! You have Christmas spirit! You may escape...';
        christmasFeedback.style.color = '#00ff00';
        playSound('jingle');
        
        setTimeout(() => {
            const popup = document.getElementById('annoying-popup');
            popup.style.display = 'none';
        }, 2000);
    } else {
        const encouragements = [
            '❌ Wrong! Type exactly "Merry Christmas!"',
            '❌ Nope! Check your spelling and punctuation!',
            '❌ Still wrong! Capital M and C, exclamation mark!',
            '❌ Are you even trying to be festive?',
            '❌ Come on, it\'s just "Merry Christmas!"'
        ];
        
        christmasFeedback.textContent = encouragements[Math.min(christmasAttempts - 1, encouragements.length - 1)];
        christmasFeedback.style.color = '#ff0000';
        playSound('crash');
        
        // Shake the input field
        christmasInput.style.animation = 'wildShake 0.5s';
        setTimeout(() => {
            christmasInput.style.animation = '';
        }, 500);
        
        // After 3 wrong attempts, give a hint
        if (christmasAttempts >= 3) {
            christmasFeedback.textContent += ' (Hint: Copy and paste "Merry Christmas!")';
        }
    }
}

// Give up function
function giveUp() {
    const christmasFeedback = document.getElementById('christmas-feedback');
    christmasFeedback.textContent = '🏳️ You hate Christmas! Bah humbug! The answer was "Merry Christmas!"';
    christmasFeedback.style.color = '#ffff00';
    playSound('ho-ho-ho');
    
    setTimeout(() => {
        const popup = document.getElementById('annoying-popup');
        popup.style.display = 'none';
    }, 3000);
}

// Google Authentication Functions
function initializeGoogleAuth() {
    if (typeof google !== 'undefined' && google.accounts) {
        // Initialize Google Identity Services
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleCredentialResponse,
            auto_select: false,
            cancel_on_tap_outside: false
        });

        // Render the sign-in button
        const signInButton = document.getElementById('google-signin');
        if (signInButton) {
            signInButton.onclick = () => {
                google.accounts.id.prompt();
                playSound('jingle');
            };
        }

        // Check if user is already signed in
        checkExistingAuth();
    } else {
        // Retry initialization after a short delay
        setTimeout(initializeGoogleAuth, 1000);
    }
}

function handleCredentialResponse(response) {
    try {
        // Decode the JWT token to get user info
        const payload = JSON.parse(atob(response.credential.split('.')[1]));
        
        googleUser = {
            email: payload.email,
            name: payload.name,
            picture: payload.picture
        };
        
        displayUserInfo();
        playSound('ho-ho-ho');
        
        // Show a Christmas greeting with their email
        setTimeout(() => {
            alert(`🎅 Ho ho ho! Welcome to Christmas, ${googleUser.email}! 🎄`);
        }, 500);
        
    } catch (error) {
        console.error('Error handling credential response:', error);
        alert('🎅 Oops! Santa\'s authentication elves are having trouble! 🎄');
    }
}

function displayUserInfo() {
    const signInButton = document.getElementById('google-signin');
    const userDisplay = document.getElementById('user-display');
    const userEmail = document.getElementById('user-email');
    
    if (googleUser && signInButton && userDisplay && userEmail) {
        signInButton.style.display = 'none';
        userDisplay.style.display = 'inline-block';
        userEmail.textContent = `🎅 ${googleUser.email} joined Christmas! 🎄`;
    }
}

function signOut() {
    googleUser = null;
    
    const signInButton = document.getElementById('google-signin');
    const userDisplay = document.getElementById('user-display');
    
    if (signInButton && userDisplay) {
        signInButton.style.display = 'inline-block';
        userDisplay.style.display = 'none';
    }
    
    playSound('crash');
    alert('🎅 Bah humbug! You left Christmas! 🎄');
}

function checkExistingAuth() {
    // This is a simplified check - in a real app you'd check for stored tokens
    // For demo purposes, we'll just show the sign-in button
    const signInButton = document.getElementById('google-signin');
    if (signInButton) {
        signInButton.style.display = 'inline-block';
    }
}

// Auto-trigger some chaos on page load
window.addEventListener('load', () => {
    // Initialize Google Auth
    initializeGoogleAuth();
    
    setTimeout(() => {
        makeItSnow();
    }, 2000);
    
    // Random popup function
    function scheduleRandomPopup() {
        // Random delay between 10-45 seconds
        const randomDelay = Math.random() * 35000 + 10000;
        setTimeout(() => {
            showAnnoyingPopup();
            // Schedule next random popup
            scheduleRandomPopup();
        }, randomDelay);
    }
    
    // Start the random popup cycle
    scheduleRandomPopup();
    
    // Random chaos every 30 seconds
    setInterval(() => {
        if (Math.random() > 0.7) {
            randomChaos();
        }
    }, 30000);
});

// Add click sound to buttons only
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
        if (Math.random() > 0.5) {
            playSound('pop');
        }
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
