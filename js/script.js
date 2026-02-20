// --- MODULE 0: Custom Cursor ---
const cursorDot = document.createElement('div');
cursorDot.classList.add('cursor-dot');
const cursorRing = document.createElement('div');
cursorRing.classList.add('cursor-ring');
document.body.appendChild(cursorDot);
document.body.appendChild(cursorRing);

let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX - 4 + 'px';
    cursorDot.style.top = mouseY - 4 + 'px';
});

// Smooth ring follow
function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX - 17.5 + 'px';
    cursorRing.style.top = ringY - 17.5 + 'px';
    requestAnimationFrame(animateRing);
}
animateRing();

// Hover effect on interactive elements
document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, .card, .btn-primary, .btn-secondary, .feature-card, .industry-card, .hamburger, [onclick]')) {
        cursorRing.classList.add('hover');
        cursorDot.style.transform = 'scale(1.5)';
    }
});
document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, .card, .btn-primary, .btn-secondary, .feature-card, .industry-card, .hamburger, [onclick]')) {
        cursorRing.classList.remove('hover');
        cursorDot.style.transform = 'scale(1)';
    }
});

document.addEventListener('DOMContentLoaded', () => {
    console.log("DOM Fully Loaded - Starting Scripts");

    // --- MODULE 1: Scroll Observer ---
    try {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                }
            });
        }, { threshold: 0.15 });

        const hiddenElements = document.querySelectorAll('.hidden');
        if (hiddenElements.length > 0) {
            hiddenElements.forEach((el) => observer.observe(el));
        }

        // Reveal animations (new premium feature)
        const revealElements = document.querySelectorAll('.reveal');
        if (revealElements.length > 0) {
            revealElements.forEach((el) => observer.observe(el));
            console.log("Reveal Observer initialized on", revealElements.length, "elements");
        }

        // Counter animation
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.counter');
                    counters.forEach(counter => {
                        const target = +counter.getAttribute('data-target');
                        const duration = 2000; // ms
                        const startTime = performance.now();

                        function updateCounter(currentTime) {
                            const elapsed = currentTime - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            // Ease-out cubic for smooth deceleration
                            const eased = 1 - Math.pow(1 - progress, 3);
                            counter.textContent = Math.floor(target * eased);
                            if (progress < 1) {
                                requestAnimationFrame(updateCounter);
                            } else {
                                counter.textContent = target;
                            }
                        }
                        requestAnimationFrame(updateCounter);
                    });
                    counterObserver.unobserve(entry.target); // Only animate once
                }
            });
        }, { threshold: 0.3 });

        const statsBar = document.querySelector('.stats-bar');
        if (statsBar) {
            counterObserver.observe(statsBar);
        }
    } catch (e) {
        console.error("Observer Error:", e);
    }

    // --- MODULE 2: 3D Tilt Cards ---
    try {
        const cards = document.querySelectorAll('.card');
        if (cards.length > 0) {
            cards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;

                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;

                    const rotateX = ((y - centerY) / centerY) * -10;
                    const rotateY = ((x - centerX) / centerX) * 10;

                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
                });

                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
                });
            });
            console.log("3D Cards initialized");
        }
    } catch (e) {
        console.error("3D Card Error:", e);
    }

    // --- MODULE 3: Minimalist Ambient Particles ---
    try {
        const canvas = document.getElementById('particles-canvas');
        if (canvas) {
            const ctx = canvas.getContext('2d');
            let width, height;
            let particles = [];

            function resize() {
                const parent = canvas.parentElement;
                width = canvas.width = parent.offsetWidth;
                height = canvas.height = parent.offsetHeight;
                initParticles();
            }
            window.addEventListener('resize', resize);

            class Particle {
                constructor() {
                    this.init();
                }
                init() {
                    this.x = Math.random() * width;
                    this.y = Math.random() * height;
                    this.vx = (Math.random() - 0.5) * 0.4;
                    this.vy = (Math.random() - 0.5) * 0.4;
                    this.size = Math.random() * 1.5 + 0.8; // visible size
                    this.color = Math.random() > 0.5 ? '#00f0ff' : '#7000ff';
                    this.alpha = Math.random() * 0.4 + 0.3; // Much more visible (0.3 to 0.7)
                }
                update() {
                    this.x += this.vx;
                    this.y += this.vy;
                    if (this.x < 0 || this.x > width) this.vx *= -1;
                    if (this.y < 0 || this.y > height) this.vy *= -1;
                }
                draw() {
                    ctx.fillStyle = this.color;
                    ctx.globalAlpha = this.alpha;
                    ctx.beginPath();
                    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            function initParticles() {
                particles = [];
                const numParticles = 400; // More particles for guaranteed visibility
                for (let i = 0; i < numParticles; i++) {
                    particles.push(new Particle());
                }
            }

            function handleConnections() {
                ctx.strokeStyle = '#00f0ff';
                ctx.lineWidth = 0.2;
                for (let i = 0; i < particles.length; i++) {
                    for (let j = i + 1; j < particles.length; j++) {
                        const dx = particles[i].x - particles[j].x;
                        const dy = particles[i].y - particles[j].y;
                        const distSq = dx * dx + dy * dy;
                        if (distSq < 15000) { // Approx 120px range
                            ctx.globalAlpha = (1 - Math.sqrt(distSq) / 120) * 0.1;
                            ctx.beginPath();
                            ctx.moveTo(particles[i].x, particles[i].y);
                            ctx.lineTo(particles[j].x, particles[j].y);
                            ctx.stroke();
                        }
                    }
                }
            }

            function animate() {
                ctx.clearRect(0, 0, width, height);
                handleConnections();
                particles.forEach(p => {
                    p.update();
                    p.draw();
                });
                requestAnimationFrame(animate);
            }

            resize();
            animate();
            console.log("Ambient Particles Active");
        }
    } catch (e) {
        console.error("Particle Engine Error:", e);
    }

    // --- MODULE 4: Typewriter Effect ---
    try {
        const textElement = document.querySelector('.typewriter-text');

        if (textElement) {
            console.log("Starting Typewriter...");
            const words = ["MAXIMUM ROI", "SCALABLE PROFIT", "RECLAIMED TIME", "AUTONOMOUS GROWTH"];
            let wordIndex = 0;
            let letterIndex = 0;
            let currentWord = "";
            let isDeleting = false;

            function type() {
                if (wordIndex === words.length) wordIndex = 0;
                currentWord = words[wordIndex];

                if (isDeleting) letterIndex--;
                else letterIndex++;

                textElement.textContent = currentWord.substring(0, letterIndex);

                let typeSpeed = 150;
                if (isDeleting) typeSpeed /= 2;

                if (!isDeleting && letterIndex === currentWord.length) {
                    typeSpeed = 2000;
                    isDeleting = true;
                } else if (isDeleting && letterIndex === 0) {
                    isDeleting = false;
                    wordIndex++;
                    typeSpeed = 500;
                }
                setTimeout(type, typeSpeed);
            }
            type();
        } else {
            console.error("Typewriter element not found");
        }
    } catch (e) {
        console.error("Typewriter Error:", e);
    }
});

// --- MODULE 5: Global Modal Controls ---
// Defined outside DOMContentLoaded so they are accessible to HTML onclick attributes
window.openModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

window.closeModal = function (modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}

// Close modal when clicking outside
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// --- MODULE 7: n8n Live Simulation ---
document.addEventListener('DOMContentLoaded', () => {
    const logElement = document.querySelector('.automation-log-text');
    if (logElement) {
        const logs = [
            "Scanning <b>Inbound</b>...",
            "AI: Lead <span>Qualified</span>",
            "HubSpot: <b>Deal</b> updated",
            "Slack: <span>Notified</span> Team",
            "Notion: <b>Page</b> Created",
            "Status: <span>Workflow Success</span>"
        ];
        let currentLog = 0;

        function cycleLogs() {
            logElement.style.opacity = '0';
            logElement.style.transition = 'opacity 0.5s';
            setTimeout(() => {
                logElement.innerHTML = logs[currentLog];
                logElement.style.opacity = '1';
                currentLog = (currentLog + 1) % logs.length;
            }, 500);
            setTimeout(cycleLogs, 3000);
        }
        cycleLogs();

        // ROI Ticking Counters
        const timeCounter = document.querySelector('.ticking-counter[data-type="time"]');
        const moneyCounter = document.querySelector('.ticking-counter[data-type="money"]');

        let timeVal = 142;
        let moneyVal = 4820;

        setInterval(() => {
            if (Math.random() > 0.7) {
                timeVal += 1;
                if (timeCounter) timeCounter.textContent = timeVal;

                moneyVal += Math.floor(Math.random() * 50) + 10;
                if (moneyCounter) moneyCounter.textContent = moneyVal.toLocaleString();

                // Pulsing effect when update happens
                const parentTime = timeCounter?.parentElement;
                const parentMoney = moneyCounter?.parentElement;
                if (parentTime) parentTime.style.transform = 'scale(1.05)';
                if (parentMoney) parentMoney.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    if (parentTime) parentTime.style.transform = 'scale(1)';
                    if (parentMoney) parentMoney.style.transform = 'scale(1)';
                }, 200);
            }
        }, 4000);
    }

    // --- MODULE 8: AI Avatar Rendering Simulation ---
    const progressFill = document.querySelector('.render-progress-fill');
    const percentText = document.querySelector('.render-percent');
    const statusText = document.querySelector('.render-status-text');

    if (progressFill && percentText) {
        let progress = 0;
        const statuses = [
            "Synchronizing lip-movements...",
            "Applying neural styling...",
            "Matching voice patterns...",
            "Finalizing rendering...",
            "Exporting 4K Video..."
        ];

        function updateRender() {
            progress += Math.random() * 1.5;
            if (progress > 100) {
                progress = 100;
                percentText.textContent = "100%";
                progressFill.style.width = "100%";
                statusText.style.color = "#4ade80";
                statusText.textContent = "● Video Exported Successfully";

                setTimeout(() => {
                    progress = 0;
                    statusText.style.color = "#718096";
                    updateRender();
                }, 3000);
            } else {
                percentText.textContent = Math.floor(progress) + "%";
                progressFill.style.width = progress + "%";
                const statusIndex = Math.floor(progress / 20);
                if (statuses[statusIndex]) statusText.textContent = statuses[statusIndex];

                setTimeout(updateRender, 100 + Math.random() * 200);
            }
        }
        updateRender();
    }



    // --- MODULE 9: Contact Form n8n Integration & Validation ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData.entries());

            // Email Validation
            const email = data.email.toLowerCase();
            const fakeEmailPatterns = [
                'test@test.com', 'example@example.com', 'asdf@asdf.com',
                'temp@mail.com', 'admin@admin.com', '123@123.com'
            ];

            // Basic regex for valid email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            // Check for random-looking strings (simple heuristic)
            const isRandomStr = (str) => {
                const parts = str.split('@')[0];
                return parts.length < 3 || /^[a-z]+$/.test(parts) && parts.length > 5 && new Set(parts).size < 3;
            }

            if (!emailRegex.test(email) || fakeEmailPatterns.includes(email) || isRandomStr(email)) {
                formStatus.style.color = '#ef4444';
                formStatus.textContent = "Please enter a valid, non-test email address.";
                return;
            }

            // UI Feedback
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;
            formStatus.textContent = "";

            try {
                const response = await fetch('https://sanskarqaz.app.n8n.cloud/webhook/e97a7908-4f1d-4f23-8edc-0749565f7def', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                });

                if (response.ok) {
                    formStatus.style.color = '#4ade80';
                    formStatus.textContent = "Message sent successfully! I'll get back to you soon.";
                    contactForm.reset();
                } else {
                    throw new Error('Network response was not ok');
                }
            } catch (error) {
                console.error("Submission Error:", error);
                formStatus.style.color = '#ef4444';
                formStatus.textContent = "Oops! Something went wrong. Please try again later.";
            } finally {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

});
