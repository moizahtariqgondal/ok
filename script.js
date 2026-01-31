const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const questionSection = document.getElementById('question-section');
const celebrationSection = document.getElementById('celebration-section');

// 1. The "No" button movement logic
noBtn.addEventListener('mouseover', () => {
    // Switch from relative to absolute so it can float anywhere
    noBtn.style.position = 'absolute'; 
    
    // Calculate a random spot on the screen
    // We subtract the button width/height so it doesn't go off-edge
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});

// 2. The "Yes" button click logic
function showCelebration() {
    // Hide the question and show the success screen
    questionSection.classList.add('hidden');
    celebrationSection.classList.remove('hidden');
    
    // Fire the confetti!
    startConfetti();
}

// 3. The Confetti Animation
function startConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const colors = ['#ff0000', '#ff69b4', '#007bff', '#ffffff'];

    // Create 150 confetti pieces
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 4 + 2,
            angle: Math.random() * 360
        });
    }

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.beginPath();
            // Draw small circles/rectangles for confetti
            ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
            
            p.y += p.speed; // Fall down
            p.x += Math.sin(p.y / 20); // Sway side to side
            
            // Loop confetti back to top
            if (p.y > canvas.height) p.y = -10;
        });
        requestAnimationFrame(draw);
    }
    draw();
}