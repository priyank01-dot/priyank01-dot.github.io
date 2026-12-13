
const text = "IT Student | Future Developer";

const typingElement = document.getElementById("typing-text");

let index = 0;
let deleting = false;

function typeEffect() {
    if (!typingElement) return;

    if (!deleting) {
        typingElement.textContent = text.substring(0, index + 1);
        index++;

        if (index === text.length) {
            deleting = true;
            setTimeout(typeEffect, 1800);
            return;
        }
    } else {
        typingElement.textContent = text.substring(0, index - 1);
        index--;

        if (index === 0) {
            deleting = false;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


// Animated background particles

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const total = Math.min(
        65,
        Math.floor(window.innerWidth / 18)
    );

    particles = [];

    for (let i = 0; i < total; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2 + 1,
            speed: Math.random() * 0.5 + 0.2
        });
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        ctx.beginPath();

        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = "#38bdf8";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#38bdf8";
        ctx.fill();

        p.y -= p.speed;

        if (p.y < 0) {
            p.y = canvas.height;
            p.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateParticles();
