/* =============================================
   MAIN SCRIPT — Romantic Secret Message App
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ── DOM references ── */
    const nameInput     = document.getElementById('nameInput');
    const revealBtn     = document.getElementById('revealBtn');
    const resetBtn      = document.getElementById('resetBtn');
    const inputSection  = document.getElementById('inputSection');
    const errorMsg      = document.getElementById('errorMsg');
    const glitchScene   = document.getElementById('glitchScene');
    const envelopeScene = document.getElementById('envelopeScene');
    const envelope      = document.getElementById('envelope');
    const loveText      = document.getElementById('loveText');
    const nameText      = document.getElementById('nameText');
    const loveSubtitle  = document.getElementById('loveSubtitle');
    const letterFooter  = document.getElementById('letterFooter');
    const mainCard      = document.getElementById('mainCard');
    const bgBlobs       = document.getElementById('bgBlobs');
    const teddyScene    = document.getElementById('teddyScene');
    const teddyWrap     = document.getElementById('teddyWrap');
    const teddy         = document.getElementById('teddy');
    const roseTowardYou = document.getElementById('roseTowardYou');
    const speechBubble  = document.getElementById('speechBubble');
    const waxSeal       = document.getElementById('waxSeal');
    const loadingBarFill= document.getElementById('loadingBarFill');
    const loadingPct    = document.getElementById('loadingPct');


    let fetchedData = {};
    let dodgeCount  = 0;
    const MAX_DODGES = 3;

    /* ═══════════════════════════════════════════
       ★ STARFIELD
       ═══════════════════════════════════════════ */
    const starCanvas = document.getElementById('starCanvas');
    const ctx        = starCanvas.getContext('2d');
    let stars        = [];
    let W, H;

    function resizeCanvas() {
        W = starCanvas.width  = window.innerWidth;
        H = starCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', () => { resizeCanvas(); initStars(); });
    resizeCanvas();

    function initStars() {
        stars = [];
        const count = Math.floor((W * H) / 5000);
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * W,
                y: Math.random() * H,
                r: Math.random() * 1.5 + 0.3,
                speed: Math.random() * 0.4 + 0.05,
                opacity: Math.random(),
                dir: Math.random() * Math.PI * 2,
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: 0.01 + Math.random() * 0.02,
            });
        }
    }
    initStars();

    let lovedMode = false;
    function drawStars() {
        ctx.clearRect(0, 0, W, H);
        stars.forEach(s => {
            s.pulse += s.pulseSpeed;
            const a = 0.3 + 0.4 * Math.abs(Math.sin(s.pulse));
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = lovedMode
                ? `rgba(255, 160, 200, ${a})`
                : `rgba(230, 200, 255, ${a})`;
            ctx.fill();

            s.x += Math.cos(s.dir) * s.speed;
            s.y += Math.sin(s.dir) * s.speed;

            if (s.x < 0) s.x = W;
            if (s.x > W) s.x = 0;
            if (s.y < 0) s.y = H;
            if (s.y > H) s.y = 0;
        });
        requestAnimationFrame(drawStars);
    }
    drawStars();

    /* ═══════════════════════════════════════════
       ★ FLOATING HEARTS
       ═══════════════════════════════════════════ */
    const heartsContainer = document.getElementById('floatingHeartsContainer');
    const heartEmojis = ['❤️', '🩷', '💕', '💗', '💖', '💝', '🌹', '✨', '💞'];

    function spawnHeart() {
        const el = document.createElement('div');
        el.className = 'float-heart';
        el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        el.style.left     = Math.random() * 100 + 'vw';
        el.style.fontSize = (0.8 + Math.random() * 1.4) + 'rem';
        const dur = 8 + Math.random() * 10;
        el.style.animationDuration  = dur + 's';
        el.style.animationDelay     = (Math.random() * 4) + 's';
        heartsContainer.appendChild(el);
        setTimeout(() => el.remove(), (dur + 4) * 1000);
    }

    // Spawn hearts periodically (ramp up after reveal)
    let heartInterval = setInterval(spawnHeart, 3500);
    function rampHearts() {
        clearInterval(heartInterval);
        heartInterval = setInterval(spawnHeart, 600);
    }

    /* ═══════════════════════════════════════════
       ★ 3D TILT CARD
       ═══════════════════════════════════════════ */
    document.addEventListener('mousemove', (e) => {
        if (!mainCard.classList.contains('tilt')) return;
        const xAxis = (window.innerWidth  / 2 - e.pageX) / 30;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 30;
        mainCard.style.transform = `perspective(1200px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });
    mainCard.addEventListener('mouseenter', () => {
        mainCard.classList.add('tilt');
        mainCard.style.transition = 'box-shadow 0.3s ease';
    });
    mainCard.addEventListener('mouseleave', () => {
        mainCard.classList.remove('tilt');
        mainCard.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        mainCard.style.transform  = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
    });

    /* ═══════════════════════════════════════════
       ★ PARTICLE BURST on button hover
       ═══════════════════════════════════════════ */
    revealBtn.addEventListener('mouseenter', handleDodge);

    function spawnParticleBurst(x, y) {
        const particles = ['✦', '✧', '·', '⋆', '★'];
        for (let i = 0; i < 8; i++) {
            const p = document.createElement('div');
            p.textContent = particles[Math.floor(Math.random() * particles.length)];
            p.style.cssText = `
                position: fixed;
                left: ${x}px; top: ${y}px;
                font-size: ${0.5 + Math.random()}rem;
                color: hsl(${290 + Math.random()*60}, 90%, 75%);
                pointer-events: none;
                z-index: 9999;
                animation: particleFly 0.7s ease-out forwards;
                --dx: ${(Math.random()-0.5)*120}px;
                --dy: ${-(20 + Math.random()*100)}px;
            `;
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 750);
        }
    }

    // Inject particle animation
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes particleFly {
            0%   { transform: translate(0,0) scale(1); opacity: 1; }
            100% { transform: translate(var(--dx), var(--dy)) scale(0); opacity: 0; }
        }
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%       { transform: translateX(-10px); }
            40%       { transform: translateX(10px); }
            60%       { transform: translateX(-6px); }
            80%       { transform: translateX(6px); }
        }
    `;
    document.head.appendChild(particleStyle);

    /* ═══════════════════════════════════════════
       ★ RUNAWAY BUTTON
       ═══════════════════════════════════════════ */
    function handleDodge() {
        const rect = revealBtn.getBoundingClientRect();
        spawnParticleBurst(rect.left + rect.width/2, rect.top);

        if (dodgeCount < MAX_DODGES) {
            revealBtn.classList.add('runaway');
            const container = document.querySelector('.btn-container');
            const cRect = container.getBoundingClientRect();
            const maxX = (cRect.width  / 2) - 100;
            const maxY = 40;
            const x = (Math.random() - 0.5) * maxX * 2;
            const y = (Math.random() - 0.5) * maxY * 2;
            revealBtn.style.transform = `translate(${x}px, ${y}px)`;
            dodgeCount++;
        } else {
            revealBtn.classList.remove('runaway');
            revealBtn.style.transform = 'translate(0px, 0px)';
        }
    }

    /* ═══════════════════════════════════════════
       ★ SUBMIT LOGIC
       ═══════════════════════════════════════════ */
    const handleReveal = () => {
        const name = nameInput.value.trim();

        if (!name) {
            errorMsg.classList.add('show');
            nameInput.focus();
            nameInput.style.animation = 'shake 0.5s ease';
            setTimeout(() => { nameInput.style.animation = ''; }, 600);
            return;
        }

        errorMsg.classList.remove('show');
        revealBtn.disabled = true;
        revealBtn.querySelector('.btn-text').textContent = 'Sending...';
        revealBtn.querySelector('.btn-icon').textContent = '✉️';

        fetch('/api/message', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name })
        })
        .then(r => r.json())
        .then(data => {
            if (data.error) throw new Error(data.error);
            fetchedData = data;
            startSequence();
        })
        .catch(err => {
            console.error(err);
            errorMsg.textContent = '✦ Error contacting the server ✦';
            errorMsg.classList.add('show');
            revealBtn.disabled = false;
            revealBtn.querySelector('.btn-text').textContent = 'Reveal the Secret';
            revealBtn.querySelector('.btn-icon').textContent = '💌';
        });
    };

    /* ═══════════════════════════════════════════
       ★ MAIN SEQUENCE
       ═══════════════════════════════════════════ */
    function startSequence() {

        // ── Stage 1: Glitch! ──
        glitchScene.classList.remove('hidden');
        glitchScene.classList.add('active');
        bgBlobs.style.opacity  = '0';
        mainCard.style.opacity = '0';
        mainCard.style.pointerEvents = 'none';

        // Animate the glitch loading bar
        let pct = 0;
        const barInterval = setInterval(() => {
            pct += Math.random() * 8 + 2;
            if (pct >= 100) {
                pct = 100;
                clearInterval(barInterval);
    
            }
            loadingBarFill.style.width = pct + '%';
            loadingPct.textContent     = Math.floor(pct) + '%';
        }, 80);

        // ── Stage 2: Loved Theme ──
        setTimeout(() => {
            glitchScene.classList.remove('active');
            glitchScene.classList.add('hidden');
            loadingBarFill.style.width = '0%';
            loadingPct.textContent     = '0%';


            document.body.classList.add('loved-theme');
            lovedMode = true; // switch star colours
            inputSection.classList.add('hidden');

            bgBlobs.style.opacity  = '1';
            mainCard.style.opacity = '1';
            mainCard.style.pointerEvents = '';

            // Ramp up floating hearts
            rampHearts();

            // ── Stage 3: Teddy Scene ──
            roseTowardYou.classList.add('hidden');
            speechBubble.classList.add('hidden');
            teddyScene.classList.remove('hidden', 'teddy-exit');

            teddyWrap.style.animation = 'none';
            void teddyWrap.offsetWidth;
            teddyWrap.style.animation = '';

            setTimeout(() => {
                teddy.style.animationPlayState = 'running';

                setTimeout(() => {
                    roseTowardYou.classList.remove('hidden');
                    roseTowardYou.style.animation = 'none';
                    void roseTowardYou.offsetWidth;
                    roseTowardYou.style.animation = '';

                    setTimeout(() => {
                        speechBubble.classList.remove('hidden');
                        speechBubble.style.animation = 'none';
                        void speechBubble.offsetWidth;
                        speechBubble.style.animation = '';

                        // ── Teddy exits ──
                        setTimeout(() => {
                            teddyScene.classList.add('teddy-exit');

                            setTimeout(() => {
                                teddyScene.classList.add('hidden');
                                teddyScene.classList.remove('teddy-exit');
                                teddy.style.animationPlayState = 'paused';

                                // ── Stage 4: Envelope Scene ──
                                envelopeScene.classList.remove('hidden');

                                setTimeout(() => {
                                    envelope.classList.add('open');
                                    if (waxSeal) waxSeal.classList.add('hide'); // fade out seal

                                    // ── Stage 5: Typewriter ──
                                    setTimeout(() => {
                                        typeWriter(loveText, fetchedData.love_line, () => {
                                            setTimeout(() => {
                                                typeWriter(nameText, fetchedData.name_line, () => {
                                                    // ── Stage 6: Confetti + hearts + subtitle ──
                                                    fireHeartConfetti();
                                                    loveSubtitle.classList.remove('hidden');
                                                    letterFooter.classList.remove('hidden');
                                                    resetBtn.classList.remove('hidden');
                                                });
                                            }, 400);
                                        });
                                    }, 3700);
                                }, 1000);

                            }, 700);
                        }, 1900);
                    }, 1600);
                }, 950);
            }, 1200);

        }, 3800); // glitch duration
    }

    /* ═══════════════════════════════════════════
       ★ TYPEWRITER EFFECT
       ═══════════════════════════════════════════ */
    function typeWriter(element, text, callback) {
        element.innerHTML = '';
        element.classList.add('typing-cursor');
        let i = 0;

        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                const speed = 40 + Math.random() * 80;
                setTimeout(type, speed);
            } else {
                element.classList.remove('typing-cursor');
                if (callback) callback();
            }
        }
        type();
    }

    /* ═══════════════════════════════════════════
       ★ HEART CONFETTI
       ═══════════════════════════════════════════ */
    function fireHeartConfetti() {
        // Pink/red heart burst
        confetti({
            particleCount: 120,
            spread: 100,
            startVelocity: 45,
            scalar: 1.4,
            shapes: ['circle'],
            colors: ['#ff3e6e', '#ff6b9d', '#ff85a1', '#ff4d8d', '#c9184a', '#ffd6e0', '#ffb3c6'],
            origin: { x: 0.5, y: 0.4 },
            zIndex: 9999,
        });

        // Continuous burst for a few seconds
        const duration = 4000;
        const end = Date.now() + duration;

        const interval = setInterval(() => {
            if (Date.now() > end) { clearInterval(interval); return; }
            const count = 40;
            confetti({
                particleCount: count,
                spread: 360,
                startVelocity: 20,
                decay: 0.9,
                scalar: 1.2,
                colors: ['#ff3e6e', '#ffb3c6', '#ff85a1', '#ffd6e0', '#c9184a'],
                origin: { x: Math.random(), y: Math.random() - 0.2 },
                zIndex: 9999,
            });
        }, 300);
    }

    /* ═══════════════════════════════════════════
       ★ RESET
       ═══════════════════════════════════════════ */
    const handleReset = () => {
        envelopeScene.classList.add('hidden');
        teddyScene.classList.add('hidden');
        document.body.classList.remove('loved-theme');
        lovedMode = false;

        nameInput.value     = '';
        fetchedData         = {};
        loveText.innerHTML  = '';
        nameText.innerHTML  = '';
        loveSubtitle.classList.add('hidden');
        letterFooter.classList.add('hidden');
        resetBtn.classList.add('hidden');
        envelope.classList.remove('open');
        if (waxSeal) waxSeal.classList.remove('hide'); // restore seal for next run
        inputSection.classList.remove('hidden');
        teddy.style.animationPlayState = 'paused';

        dodgeCount = 0;
        revealBtn.disabled = false;
        revealBtn.querySelector('.btn-text').textContent = 'Reveal the Secret';
        revealBtn.querySelector('.btn-icon').textContent = '💌';

        // Slow down hearts again
        clearInterval(heartInterval);
        heartInterval = setInterval(spawnHeart, 3500);

        nameInput.focus();
    };

    /* ═══════════════════════════════════════════
       ★ EVENT LISTENERS
       ═══════════════════════════════════════════ */
    revealBtn.addEventListener('click', handleReveal);
    resetBtn.addEventListener('click', handleReset);
    nameInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') handleReveal();
    });
    nameInput.addEventListener('input', () => {
        errorMsg.classList.remove('show');
    });

    // Initial heart spawns
    setTimeout(spawnHeart, 1000);
    setTimeout(spawnHeart, 2200);
    setTimeout(spawnHeart, 3800);
});
