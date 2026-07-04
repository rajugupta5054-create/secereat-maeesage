document.addEventListener('DOMContentLoaded', () => {
    const nameInput    = document.getElementById('nameInput');
    const revealBtn    = document.getElementById('revealBtn');
    const resetBtn     = document.getElementById('resetBtn');
    const inputSection = document.getElementById('inputSection');
    const teddyScene   = document.getElementById('teddyScene');
    const teddyWrap    = document.getElementById('teddyWrap');
    const teddy        = document.getElementById('teddy');
    const roseTowardYou= document.getElementById('roseTowardYou');
    const speechBubble = document.getElementById('speechBubble');
    const resultSection= document.getElementById('resultSection');
    const loveText     = document.getElementById('loveText');
    const nameText     = document.getElementById('nameText');
    const errorMsg     = document.getElementById('errorMsg');

    let fetchedData = {};

    // ─── SUBMIT ────────────────────────────────────────────────────
    const handleReveal = () => {
        const name = nameInput.value.trim();

        if (!name) {
            errorMsg.classList.add('show');
            nameInput.focus();
            nameInput.style.animation = 'shake 0.5s ease';
            setTimeout(() => { nameInput.style.animation = ''; }, 500);
            return;
        }

        errorMsg.classList.remove('show');
        revealBtn.disabled  = true;
        revealBtn.innerText = '💌 ...';

        // Fetch in parallel with animation
        fetch('/api/message', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name })
        })
        .then(r => r.json())
        .then(data => {
            if (data.error) throw new Error(data.error);
            fetchedData = data;
        })
        .catch(err => {
            console.error(err);
            errorMsg.innerText = 'Error contacting backend';
            errorMsg.classList.add('show');
            revealBtn.disabled  = false;
            revealBtn.innerText = '💌 Send';
        });

        // ── STEP 1: Switch loved theme & fade input out ────────────
        document.body.classList.add('loved-theme');
        inputSection.style.transition = 'opacity 0.4s, transform 0.4s';
        inputSection.style.opacity    = '0';
        inputSection.style.transform  = 'scale(0.9)';

        setTimeout(() => {
            inputSection.classList.add('hidden');
            inputSection.style.opacity   = '';
            inputSection.style.transform = '';

            // ── STEP 2: Reset & show teddy scene ──────────────────
            roseTowardYou.classList.add('hidden');
            speechBubble.classList.add('hidden');
            teddyScene.classList.remove('hidden', 'teddy-exit');

            // Re-trigger walk-in animation
            teddyWrap.style.animation = 'none';
            void teddyWrap.offsetWidth;
            teddyWrap.style.animation = '';

            // ── STEP 3: After teddy arrives → start bob ───────────
            setTimeout(() => {
                teddy.style.animationPlayState = 'running';

                // ── STEP 4: Rose zooms toward viewer ──────────────
                setTimeout(() => {
                    roseTowardYou.classList.remove('hidden');
                    // Re-trigger rose animation
                    roseTowardYou.style.animation = 'none';
                    void roseTowardYou.offsetWidth;
                    roseTowardYou.style.animation = '';

                    // ── STEP 5: Speech bubble appears ─────────────
                    setTimeout(() => {
                        speechBubble.classList.remove('hidden');
                        speechBubble.style.animation = 'none';
                        void speechBubble.offsetWidth;
                        speechBubble.style.animation = '';

                        // ── STEP 6: Teddy scene exits → love msg ──
                        setTimeout(() => {
                            teddyScene.classList.add('teddy-exit');
                            setTimeout(() => {
                                teddyScene.classList.add('hidden');
                                teddyScene.classList.remove('teddy-exit');
                                teddy.style.animationPlayState = 'paused';
                                showLoveMessage();
                            }, 750);
                        }, 1800);

                    }, 1500);  // bubble appears AFTER rose animation (1.4s) finishes
                }, 900);    // rose after bob starts
            }, 1200);       // bob after walk-in

        }, 420); // after input fades
    };

    // ─── SHOW LOVE MESSAGE ─────────────────────────────────────────
    function showLoveMessage() {
        resultSection.classList.remove('hidden');
        if (loveText) loveText.innerHTML = fetchedData.love_line || '';
        if (nameText) nameText.innerHTML = fetchedData.name_line || '';
        revealBtn.disabled  = false;
        revealBtn.innerText = '💌 Send';

        // Firework burst of hearts + petal rain
        setTimeout(() => burstHearts(45), 100);
        setTimeout(() => startRosePetals(), 300);
        setTimeout(() => burstHearts(25), 2000);
    }

    // ─── RESET ─────────────────────────────────────────────────────
    const handleReset = () => {
        resultSection.classList.add('hidden');
        document.body.classList.remove('loved-theme');
        nameInput.value = '';
        fetchedData  = {};
        if (loveText) loveText.innerHTML = '';
        if (nameText) nameText.innerHTML = '';
        teddy.style.animationPlayState = 'paused';
        inputSection.classList.remove('hidden');
        nameInput.focus();
    };

    revealBtn.addEventListener('click', handleReveal);
    resetBtn.addEventListener('click', handleReset);
    nameInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') handleReveal();
    });
    nameInput.addEventListener('input', () => {
        if (nameInput.value.trim()) {
            errorMsg.innerText = 'Please enter a name first!';
            errorMsg.classList.remove('show');
        }
    });

    // ─── HEART BURST ───────────────────────────────────────────────
    function burstHearts(count) {
        const emojis = ['❤️', '💖', '💕', '💗', '💓', '💘', '💝', '🌹'];
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const el   = document.createElement('div');
                el.classList.add('heart');
                el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
                const left = 10 + Math.random() * 80;
                const size = 1.2 + Math.random() * 2;
                const dur  = 2.5 + Math.random() * 3;
                el.style.left              = `${left}%`;
                el.style.bottom            = `-5vh`;
                el.style.fontSize          = `${size}rem`;
                el.style.animationDuration = `${dur}s`;
                document.body.appendChild(el);
                setTimeout(() => el.remove(), dur * 1000 + 100);
            }, i * 70);
        }
    }

    // ─── ROSE PETAL RAIN ───────────────────────────────────────────
    let petalInterval = null;
    function startRosePetals() {
        clearInterval(petalInterval);
        let count = 0;
        petalInterval = setInterval(() => {
            if (count++ > 50) { clearInterval(petalInterval); return; }
            spawnPetal();
        }, 280);
    }

    function spawnPetal() {
        const petals = ['🌸', '🌺', '🌹', '💮', '🌷'];
        const el  = document.createElement('div');
        el.classList.add('petal');
        el.innerText = petals[Math.floor(Math.random() * petals.length)];
        const left = Math.random() * 95;
        const size = 1 + Math.random() * 1.2;
        const dur  = 5 + Math.random() * 6;
        el.style.left              = `${left}%`;
        el.style.top               = `-5vh`;
        el.style.fontSize          = `${size}rem`;
        el.style.animationDuration = `${dur}s`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), dur * 1000 + 200);
    }
});

// Shake keyframe
const s = document.createElement('style');
s.innerHTML = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25%       { transform: translateX(-10px); }
        75%       { transform: translateX(10px); }
    }
`;
document.head.appendChild(s);
