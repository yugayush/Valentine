// ===== DOM Elements =====
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const teddy = document.getElementById('teddy');
const characterMessage = document.getElementById('characterMessage');
const successOverlay = document.getElementById('successOverlay');
const heartsBg = document.getElementById('heartsBg');
const confettiContainer = document.getElementById('confettiContainer');
const floatingHearts = document.getElementById('floatingHearts');

// ===== Configuration =====
const noButtonTexts = [
    "Are you sure? 🥺",
    "Think again 💕",
    "That's not very Valentine of you 😌",
    "Nice try 😏",
    "You don't mean that",
    "Please? 🥺💕",
    "Really? 😢",
    "One more chance? 💖",
    "I'll be sad 😿",
    "Nope, try again! 💝"
];

const teddyMessages = [
    "Please say yes! 🥺",
    "I'm so excited! 💕",
    "You're making me blush! 😊",
    "Pick me! Pick me! 💖"
];

const noHoverMessages = [
    "Oops! 😏",
    "Can't catch me! 💨",
    "Ha! Nice try! 😜",
    "Not today! 🙈",
    "Too slow! 💕"
];

// ===== State =====
let noButtonMoved = false;
let noButtonTextIndex = 0;
let hoverCount = 0;
let lastBehavior = -1;

// ===== Create Background Hearts =====
function createBackgroundHearts() {
    const hearts = ['💕', '💖', '💗', '💓', '💝', '💘', '♥️', '❤️'];
    const numHearts = 15;

    for (let i = 0; i < numHearts; i++) {
        setTimeout(() => {
            createFloatingHeart();
        }, i * 500);
    }

    // Keep creating hearts
    setInterval(createFloatingHeart, 2000);
}

function createFloatingHeart() {
    const hearts = ['💕', '💖', '💗', '💓', '💝', '💘'];
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (6 + Math.random() * 6) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heart.style.fontSize = (0.8 + Math.random() * 1.5) + 'rem';
    heartsBg.appendChild(heart);

    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 14000);
}

// ===== Yes Button Handlers =====
yesBtn.addEventListener('mouseenter', () => {
    teddy.classList.add('happy');
    showTeddyMessage(teddyMessages[Math.floor(Math.random() * teddyMessages.length)]);
    setTimeout(() => teddy.classList.remove('happy'), 500);
});

yesBtn.addEventListener('mouseleave', () => {
    hideTeddyMessage();
});

yesBtn.addEventListener('click', () => {
    triggerSuccess();
});

// ===== Success Animation =====
function triggerSuccess() {
    successOverlay.classList.add('show');

    // Create confetti
    createConfetti();

    // Create floating hearts
    createSuccessHearts();

    // Create heart burst
    createHeartBurst();
}

function createConfetti() {
    const colors = ['#FF6B9D', '#FFB6C1', '#E91E63', '#FF7B7B', '#FFC1D3', '#E8D5F2', '#FFECD2'];
    const shapes = ['circle', 'square', 'triangle'];

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = shapes[Math.floor(Math.random() * shapes.length)] === 'circle' ? '50%' : '2px';
            confetti.style.animationDuration = (3 + Math.random() * 2) + 's';
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            confettiContainer.appendChild(confetti);

            setTimeout(() => confetti.remove(), 5000);
        }, i * 30);
    }
}

function createSuccessHearts() {
    const hearts = ['💕', '💖', '💗', '💓', '💝', '💘', '❤️', '🥰', '😍'];

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.className = 'success-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '0';
            heart.style.animationDuration = (2 + Math.random() * 2) + 's';
            heart.style.fontSize = (1.5 + Math.random() * 2) + 'rem';
            floatingHearts.appendChild(heart);

            setTimeout(() => heart.remove(), 4000);
        }, i * 100);
    }
}

function createHeartBurst() {
    const heartBurst = document.getElementById('heartBurst');
    const hearts = ['💖', '💕', '💗'];
    const numHearts = 12;

    for (let i = 0; i < numHearts; i++) {
        const heart = document.createElement('span');
        heart.className = 'burst-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

        const angle = (360 / numHearts) * i;
        const distance = 100 + Math.random() * 50;
        const x = Math.cos(angle * Math.PI / 180) * distance;
        const y = Math.sin(angle * Math.PI / 180) * distance;

        heart.style.setProperty('--x', x + 'px');
        heart.style.setProperty('--y', y + 'px');
        heart.style.animation = `burst 1s ease-out forwards`;
        heart.style.transform = `translate(${x}px, ${y}px) scale(0)`;

        setTimeout(() => {
            heart.style.transform = `translate(${x}px, ${y}px) scale(1)`;
            heart.style.opacity = '1';

            setTimeout(() => {
                heart.style.transform = `translate(${x * 2}px, ${y * 2}px) scale(0.5)`;
                heart.style.opacity = '0';
            }, 100);
        }, 50);

        heartBurst.appendChild(heart);

        setTimeout(() => heart.remove(), 1500);
    }
}

// ===== No Button Handlers =====
noBtn.addEventListener('mouseenter', handleNoHover);
noBtn.addEventListener('click', handleNoClick);
noBtn.addEventListener('touchstart', handleNoHover);

function handleNoHover(e) {
    e.preventDefault();
    hoverCount++;

    // React teddy
    teddy.classList.remove('happy', 'shocked', 'tease');
    void teddy.offsetWidth; // Trigger reflow

    if (Math.random() > 0.5) {
        teddy.classList.add('shocked');
        setTimeout(() => teddy.classList.remove('shocked'), 400);
    } else {
        teddy.classList.add('tease');
        setTimeout(() => teddy.classList.remove('tease'), 500);
    }

    // Show message
    showTeddyMessage(noHoverMessages[Math.floor(Math.random() * noHoverMessages.length)]);

    // Trigger random behavior
    triggerNoBehavior();
}

function handleNoClick(e) {
    e.preventDefault();
    triggerNoBehavior();
}

function triggerNoBehavior() {
    // Choose a random behavior different from the last one
    let behavior;
    do {
        behavior = Math.floor(Math.random() * 6);
    } while (behavior === lastBehavior);
    lastBehavior = behavior;

    switch (behavior) {
        case 0:
            moveButton();
            break;
        case 1:
            changeButtonText();
            break;
        case 2:
            shrinkButton();
            break;
        case 3:
            wiggleButton();
            break;
        case 4:
            rotateButton();
            break;
        case 5:
            fadeAndMove();
            break;
    }
}

function moveButton() {
    noBtn.classList.add('moving');

    const padding = 100;
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const newX = Math.max(padding, Math.random() * maxX);
    const newY = Math.max(padding, Math.random() * maxY);

    noBtn.style.left = newX + 'px';
    noBtn.style.top = newY + 'px';
    noButtonMoved = true;

    // Also change text sometimes
    if (Math.random() > 0.5) {
        changeButtonText();
    }
}

function changeButtonText() {
    noBtn.textContent = noButtonTexts[noButtonTextIndex % noButtonTexts.length];
    noButtonTextIndex++;
}

function shrinkButton() {
    noBtn.classList.add('shrink');
    changeButtonText();

    setTimeout(() => {
        noBtn.classList.remove('shrink');
        if (!noButtonMoved) {
            moveButton();
        }
    }, 300);
}

function wiggleButton() {
    noBtn.classList.add('wiggle');
    changeButtonText();

    setTimeout(() => {
        noBtn.classList.remove('wiggle');
        moveButton();
    }, 500);
}

function rotateButton() {
    noBtn.classList.add('rotate');

    setTimeout(() => {
        noBtn.classList.remove('rotate');
        changeButtonText();
        moveButton();
    }, 500);
}

function fadeAndMove() {
    noBtn.classList.add('fade-move');

    setTimeout(() => {
        noBtn.classList.remove('fade-move');
        moveButton();
        changeButtonText();
    }, 500);
}

// ===== Teddy Message Helpers =====
function showTeddyMessage(message) {
    characterMessage.textContent = message;
    characterMessage.classList.add('show');
}

function hideTeddyMessage() {
    characterMessage.classList.remove('show');
}

// ===== Yes Button Growth =====
// Make Yes button grow slightly each time No is hovered
noBtn.addEventListener('mouseenter', () => {
    const currentScale = parseFloat(yesBtn.style.transform?.replace('scale(', '')?.replace(')', '') || 1);
    const newScale = Math.min(currentScale + 0.05, 1.4);
    yesBtn.style.transform = `scale(${newScale})`;
});

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    createBackgroundHearts();

    // Show initial message after a delay
    setTimeout(() => {
        showTeddyMessage("Will you? 💕");
        setTimeout(hideTeddyMessage, 2000);
    }, 1500);
});

// ===== Prevent No Button from Being Caught on Mobile =====
document.addEventListener('touchmove', (e) => {
    if (e.target === noBtn) {
        e.preventDefault();
        triggerNoBehavior();
    }
}, { passive: false });
