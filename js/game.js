// ============ MAIN GAME (Enhanced) ============
const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;

// For backward compatibility with existing code
const APP_WIDTH = GAME_WIDTH;
const APP_HEIGHT = GAME_HEIGHT;

const app = new PIXI.Application({
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: 0x0a0a1a,
    antialias: false,
    resolution: 1,
    roundPixels: true,
    autoDensity: true,
});
PIXI.settings.SCALE_MODE = PIXI.SCALE_MODES.NEAREST;
PIXI.settings.ROUND_PIXELS = true;

const gameContainer = document.getElementById('game-container');
gameContainer.appendChild(app.view);

// Responsive resize function
function resize() {
    const parent = gameContainer;
    const parentWidth = parent.clientWidth || window.innerWidth;
    const parentHeight = parent.clientHeight || window.innerHeight;
    
    // Calculate scale to fit while maintaining aspect ratio
    const scaleX = parentWidth / GAME_WIDTH;
    const scaleY = parentHeight / GAME_HEIGHT;
    const scale = Math.min(scaleX, scaleY);
    
    // Apply scale via CSS transform for crisp pixels
    const newWidth = Math.floor(GAME_WIDTH * scale);
    const newHeight = Math.floor(GAME_HEIGHT * scale);
    
    app.view.style.width = newWidth + 'px';
    app.view.style.height = newHeight + 'px';
}

// Initial resize and listen for window changes
resize();
window.addEventListener('resize', resize);

// Also handle iframe resize via ResizeObserver if available
if (typeof ResizeObserver !== 'undefined') {
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(gameContainer);
}

// ---- State ----
let state = 'menu';
let currentQuestion = null;
let questionPool = [];
let rollsAvailable = 0;
let streak = 0;

// ---- Scenes ----
const menuScene = new PIXI.Container();
const triviaScene = new PIXI.Container();
const gachaScene = new PIXI.Container();
const collectionScene = new PIXI.Container();

app.stage.addChild(menuScene, triviaScene, gachaScene, collectionScene);

function showScene(name) {
    menuScene.visible = name === 'menu';
    triviaScene.visible = name === 'trivia';
    gachaScene.visible = name === 'gacha';
    collectionScene.visible = name === 'collection';
    state = name;
}

// ---- Helpers ----
function makeText(str, size, color = 0xFFFFFF, align = 'center') {
    return new PIXI.Text(str, {
        fontFamily: '"Press Start 2P", "Courier New", monospace',
        fontSize: size,
        fill: color,
        align,
        wordWrap: true,
        wordWrapWidth: 700,
        lineHeight: size * 1.4,
    });
}

function makeButton(label, x, y, w, h, color, onClick, fontSize = 14) {
    const c = new PIXI.Container();
    const shadow = new PIXI.Graphics();
    shadow.beginFill(0x000000, 0.3);
    shadow.drawRoundedRect(3, 3, w, h, 6);
    shadow.endFill();
    c.addChild(shadow);

    const bg = new PIXI.Graphics();
    bg.beginFill(color);
    bg.drawRoundedRect(0, 0, w, h, 6);
    bg.endFill();
    // Top highlight
    bg.beginFill(0xFFFFFF, 0.1);
    bg.drawRoundedRect(0, 0, w, h / 2, 6);
    bg.endFill();
    c.addChild(bg);

    // Pixel border
    const brd = new PIXI.Graphics();
    brd.lineStyle(1, lighten(color, 40), 0.5);
    brd.drawRoundedRect(0, 0, w, h, 6);
    c.addChild(brd);

    const txt = makeText(label, fontSize, 0xFFFFFF);
    txt.anchor.set(0.5);
    txt.x = w / 2;
    txt.y = h / 2;
    c.addChild(txt);

    c.x = x; c.y = y;
    c.interactive = true;
    c.buttonMode = true;
    c.cursor = 'pointer';
    c.on('pointerover', () => { c.y = y - 2; bg.tint = 0xDDDDDD; });
    c.on('pointerout', () => { c.y = y; bg.tint = 0xFFFFFF; });
    c.on('pointertap', onClick);
    return c;
}

// ---- Pixel art decorations ----
function drawTrophy(x, y, scale = 2) {
    const g = new PIXI.Graphics();
    const s = scale;
    // Glow
    g.beginFill(0xFFD700, 0.1);
    g.drawCircle(x + 6 * s, y + 6 * s, 10 * s);
    g.endFill();
    // Cup body
    g.beginFill(0xFFD700);
    g.drawRect(x + 3*s, y, 6*s, s);
    g.drawRect(x + 2*s, y+s, 8*s, s);
    g.drawRect(x + s, y+2*s, 10*s, s);
    g.drawRect(x + s, y+3*s, 10*s, s);
    g.drawRect(x + s, y+4*s, 10*s, s);
    g.drawRect(x + 2*s, y+5*s, 8*s, s);
    g.drawRect(x + 3*s, y+6*s, 6*s, s);
    g.drawRect(x + 4*s, y+7*s, 4*s, s);
    g.endFill();
    // Highlight
    g.beginFill(0xFFF8DC);
    g.drawRect(x + 3*s, y+2*s, s, 2*s);
    g.drawRect(x + 4*s, y+s, s, s);
    g.endFill();
    // Stem
    g.beginFill(0xDAA520);
    g.drawRect(x + 5*s, y+8*s, 2*s, 3*s);
    g.endFill();
    // Base
    g.beginFill(0xFFD700);
    g.drawRect(x + 3*s, y+11*s, 6*s, s);
    g.drawRect(x + 2*s, y+12*s, 8*s, s);
    g.endFill();
    // Handles
    g.beginFill(0xDAA520);
    g.drawRect(x, y+2*s, s, 3*s);
    g.drawRect(x + 11*s, y+2*s, s, 3*s);
    g.drawRect(x, y+5*s, s, s);
    g.drawRect(x + 11*s, y+5*s, s, s);
    g.endFill();
    return g;
}

function drawBall(x, y, scale = 2) {
    const g = new PIXI.Graphics();
    const s = scale;
    g.beginFill(0xFFFFFF);
    g.drawRect(x+2*s, y, 4*s, s);
    g.drawRect(x+s, y+s, 6*s, s);
    g.drawRect(x, y+2*s, 8*s, s);
    g.drawRect(x, y+3*s, 8*s, s);
    g.drawRect(x, y+4*s, 8*s, s);
    g.drawRect(x, y+5*s, 8*s, s);
    g.drawRect(x+s, y+6*s, 6*s, s);
    g.drawRect(x+2*s, y+7*s, 4*s, s);
    g.endFill();
    // Pentagon
    g.beginFill(0x222222);
    g.drawRect(x+3*s, y+2*s, 2*s, s);
    g.drawRect(x+2*s, y+3*s, 4*s, s);
    g.drawRect(x+3*s, y+4*s, 2*s, s);
    g.endFill();
    // Highlight
    g.beginFill(0xFFFFFF, 0.5);
    g.drawRect(x+2*s, y+s, s, s);
    g.endFill();
    return g;
}

// ---- Animated field background ----
function createFieldBg(container) {
    const g = new PIXI.Graphics();
    // Dark sky gradient (top)
    g.beginFill(0x0a0a1a);
    g.drawRect(0, 0, APP_WIDTH, APP_HEIGHT * 0.35);
    g.endFill();
    // Stadium lights glow
    g.beginFill(0x1a1a3e, 0.5);
    g.drawRect(0, 0, APP_WIDTH, APP_HEIGHT * 0.15);
    g.endFill();
    // Field green
    g.beginFill(0x1a5c2a);
    g.drawRect(0, APP_HEIGHT * 0.35, APP_WIDTH, APP_HEIGHT * 0.65);
    g.endFill();
    // Lighter stripes on field
    for (let i = 0; i < 8; i++) {
        if (i % 2 === 0) {
            g.beginFill(0x1e6830, 0.3);
            const stripeY = APP_HEIGHT * 0.35 + i * (APP_HEIGHT * 0.65 / 8);
            g.drawRect(0, stripeY, APP_WIDTH, APP_HEIGHT * 0.65 / 8);
            g.endFill();
        }
    }
    // Center circle
    g.lineStyle(2, 0xFFFFFF, 0.15);
    g.drawCircle(APP_WIDTH / 2, APP_HEIGHT * 0.65, 60);
    // Center line
    g.moveTo(0, APP_HEIGHT * 0.65);
    g.lineTo(APP_WIDTH, APP_HEIGHT * 0.65);
    container.addChildAt(g, 0);
    return g;
}

// ---- Stars ----
function createStars(container) {
    const g = new PIXI.Graphics();
    for (let i = 0; i < 60; i++) {
        const brightness = Math.random() * 0.4 + 0.1;
        const size = Math.random() < 0.2 ? 2 : 1;
        g.beginFill(0xFFFFFF, brightness);
        g.drawRect(Math.random() * APP_WIDTH, Math.random() * APP_HEIGHT * 0.35, size, size);
        g.endFill();
    }
    container.addChildAt(g, 0);
    return g;
}

// ---- Particle system for celebrations ----
function createConfetti(container, x, y, color, count = 20) {
    const particles = [];
    for (let i = 0; i < count; i++) {
        const p = new PIXI.Graphics();
        const c = [color, 0xFFD700, 0xFFFFFF, 0xFF6B6B, 0x6BCB77][Math.floor(Math.random() * 5)];
        p.beginFill(c);
        p.drawRect(0, 0, 3 + Math.random() * 3, 3 + Math.random() * 3);
        p.endFill();
        p.x = x; p.y = y;
        p._vx = (Math.random() - 0.5) * 8;
        p._vy = -Math.random() * 6 - 2;
        p._gravity = 0.15;
        p._life = 1;
        p._rot = Math.random() * 0.2 - 0.1;
        container.addChild(p);
        particles.push(p);
    }
    const tick = () => {
        let alive = false;
        particles.forEach(p => {
            p.x += p._vx;
            p._vy += p._gravity;
            p.y += p._vy;
            p._life -= 0.015;
            p.alpha = Math.max(0, p._life);
            p.rotation += p._rot;
            if (p._life > 0) alive = true;
        });
        if (!alive) {
            app.ticker.remove(tick);
            particles.forEach(p => container.removeChild(p));
        }
    };
    app.ticker.add(tick);
}

// ============ MENU SCENE ============
function buildMenu() {
    menuScene.removeChildren();
    createFieldBg(menuScene);
    createStars(menuScene);

    // Stadium lights
    [150, 400, 650].forEach(lx => {
        const light = new PIXI.Graphics();
        light.beginFill(0xFFFFCC, 0.03);
        light.moveTo(lx, 0);
        light.lineTo(lx - 40, APP_HEIGHT * 0.35);
        light.lineTo(lx + 40, APP_HEIGHT * 0.35);
        light.closePath();
        light.endFill();
        menuScene.addChild(light);
    });

    const trophy = drawTrophy(APP_WIDTH / 2 - 18, 40, 3);
    menuScene.addChild(trophy);

    const title = makeText('WORLD CUP', 32, 0xFFD700);
    title.anchor.set(0.5);
    title.x = APP_WIDTH / 2;
    title.y = 155;
    menuScene.addChild(title);

    const title2 = makeText('TRIVIA GACHA', 24, 0xFFFFFF);
    title2.anchor.set(0.5);
    title2.x = APP_WIDTH / 2;
    title2.y = 195;
    menuScene.addChild(title2);

    const sub = makeText('Answer trivia. Roll gacha.\nCollect them all!', 11, 0xAAAAAA);
    sub.anchor.set(0.5);
    sub.x = APP_WIDTH / 2;
    sub.y = 250;
    menuScene.addChild(sub);

    // Best streak display
    const bestStreak = makeText(`Best Streak: ${collection.stats.bestStreak}`, 10, 0x888888);
    bestStreak.anchor.set(0.5);
    bestStreak.x = APP_WIDTH / 2;
    bestStreak.y = 290;
    menuScene.addChild(bestStreak);

    const playBtn = makeButton('PLAY', APP_WIDTH / 2 - 110, 330, 220, 55, 0x27ae60, () => startTrivia());
    menuScene.addChild(playBtn);

    // Calculate total possible items (kits + players)
    const totalPossible = KITS.length + PLAYERS.length; // 40
    const totalCollected = collection.getTotalUnique();
    
    const collBtn = makeButton(`COLLECTION ${totalCollected}/${totalPossible}`, APP_WIDTH / 2 - 110, 400, 220, 55, 0x2980b9, () => {
        buildCollection();
        showScene('collection');
    });
    menuScene.addChild(collBtn);

    const resetBtn = makeButton('RESET', APP_WIDTH / 2 - 50, 480, 100, 30, 0x444444, () => {
        collection.reset();
        buildMenu();
    });
    menuScene.addChild(resetBtn);

    // Decorative balls
    menuScene.addChild(drawBall(60, 420, 2));
    menuScene.addChild(drawBall(700, 380, 3));
    menuScene.addChild(drawBall(90, 530, 2));
    menuScene.addChild(drawBall(680, 510, 2));

    // Floating animation for trophy
    let t = 0;
    const floatTick = () => {
        if (state !== 'menu') { app.ticker.remove(floatTick); return; }
        t += 0.03;
        trophy.y = 40 + Math.sin(t) * 5;
    };
    app.ticker.add(floatTick);
}

// ============ TRIVIA SCENE ============
function startTrivia() {
    if (questionPool.length === 0) questionPool = shuffleArray(QUESTIONS);
    streak = 0;
    nextQuestion();
}

function nextQuestion() {
    currentQuestion = questionPool.pop();
    if (!currentQuestion) {
        questionPool = shuffleArray(QUESTIONS);
        currentQuestion = questionPool.pop();
    }
    buildTrivia();
    showScene('trivia');
}

function buildTrivia() {
    triviaScene.removeChildren();
    createFieldBg(triviaScene);
    createStars(triviaScene);

    // Header
    const header = new PIXI.Graphics();
    header.beginFill(0x0d0d2b, 0.9);
    header.drawRect(0, 0, APP_WIDTH, 50);
    header.endFill();
    triviaScene.addChild(header);

    // Streak with fire emoji feel
    const streakBg = new PIXI.Graphics();
    streakBg.beginFill(streak >= 5 ? 0x8B0000 : streak >= 3 ? 0x994400 : 0x333333, 0.6);
    streakBg.drawRoundedRect(10, 8, 140, 34, 4);
    streakBg.endFill();
    triviaScene.addChild(streakBg);

    const streakText = makeText(`STREAK: ${streak}`, 14, streak >= 5 ? 0xFF4444 : 0xFFD700);
    streakText.x = 25;
    streakText.y = 16;
    triviaScene.addChild(streakText);

    const rollPreview = makeText(`${getRollsForStreak(streak + 1)} roll(s) next`, 10, 0xAAAAAA);
    rollPreview.anchor.set(1, 0);
    rollPreview.x = APP_WIDTH - 20;
    rollPreview.y = 18;
    triviaScene.addChild(rollPreview);

    // Question card
    const qCard = new PIXI.Graphics();
    qCard.beginFill(0x0d0d2b, 0.85);
    qCard.drawRoundedRect(40, 65, APP_WIDTH - 80, 100, 8);
    qCard.endFill();
    qCard.lineStyle(1, 0x333366, 0.5);
    qCard.drawRoundedRect(40, 65, APP_WIDTH - 80, 100, 8);
    triviaScene.addChild(qCard);

    const qText = makeText(currentQuestion.q, 13, 0xFFFFFF);
    qText.anchor.set(0.5, 0);
    qText.x = APP_WIDTH / 2;
    qText.y = 80;
    qText.style.wordWrapWidth = APP_WIDTH - 120;
    triviaScene.addChild(qText);

    // Options
    const colors = [0x2c3e50, 0x1a6b3c, 0x8B4513, 0x4a1a6b];
    const labels = ['A', 'B', 'C', 'D'];
    const optStartY = 185;

    currentQuestion.options.forEach((opt, i) => {
        const btn = makeButton(
            `${labels[i]}  ${opt}`,
            APP_WIDTH / 2 - 260,
            optStartY + i * 65,
            520, 50,
            colors[i],
            () => handleAnswer(i)
        );
        // Slide in animation
        btn.x = APP_WIDTH + 50;
        btn.alpha = 0;
        let delay = i * 5;
        let progress = 0;
        const slideTick = () => {
            if (delay > 0) { delay--; return; }
            progress += 0.08;
            const ease = 1 - Math.pow(1 - Math.min(progress, 1), 3);
            btn.x = APP_WIDTH + 50 + (APP_WIDTH / 2 - 260 - APP_WIDTH - 50) * ease;
            btn.alpha = ease;
            if (progress >= 1) app.ticker.remove(slideTick);
        };
        app.ticker.add(slideTick);
        triviaScene.addChild(btn);
    });

    // Decorative balls
    triviaScene.addChild(drawBall(25, 540, 2));
    triviaScene.addChild(drawBall(750, 550, 2));
}

function handleAnswer(index) {
    const correct = index === currentQuestion.answer;
    if (correct) {
        streak++;
        collection.stats.correct++;
        if (streak > collection.stats.bestStreak) collection.stats.bestStreak = streak;
    }
    collection.stats.total++;
    collection.save();
    showAnswerFeedback(correct);
}

function showAnswerFeedback(correct) {
    triviaScene.removeChildren();
    createFieldBg(triviaScene);
    createStars(triviaScene);

    if (correct) {
        // Confetti burst
        createConfetti(triviaScene, APP_WIDTH / 2, 200, 0x2ecc71, 30);

        const txt = makeText('CORRECT!', 36, 0x2ecc71);
        txt.anchor.set(0.5);
        txt.x = APP_WIDTH / 2;
        txt.y = 150;
        triviaScene.addChild(txt);

        // Bounce animation
        let t = 0;
        const bounce = () => {
            if (state !== 'trivia') { app.ticker.remove(bounce); return; }
            t += 0.1;
            txt.scale.set(1 + Math.sin(t) * 0.05);
        };
        app.ticker.add(bounce);

        const streakTxt = makeText(`STREAK: ${streak}`, 32, 0xFFD700);
        streakTxt.anchor.set(0.5);
        streakTxt.x = APP_WIDTH / 2;
        streakTxt.y = 240;
        triviaScene.addChild(streakTxt);

        // Reward preview
        const info = makeText(
            `${getRollsForStreak(streak)} roll(s) earned!`,
            14, 0xCCCCCC
        );
        info.anchor.set(0.5);
        info.x = APP_WIDTH / 2;
        info.y = 300;
        triviaScene.addChild(info);

        // Auto-continue after 1.5 seconds
        let autoTimer = 0;
        const autoTick = () => {
            autoTimer++;
            if (autoTimer >= 90) { // 1.5 seconds at 60fps
                app.ticker.remove(autoTick);
                app.ticker.remove(bounce);
                nextQuestion();
            }
        };
        app.ticker.add(autoTick);

        // Show countdown hint
        const hintText = makeText('Next question in 1.5s...', 9, 0x666666);
        hintText.anchor.set(0.5);
        hintText.x = APP_WIDTH / 2;
        hintText.y = 360;
        triviaScene.addChild(hintText);

    } else {
        const txt = makeText('WRONG!', 36, 0xe74c3c);
        txt.anchor.set(0.5);
        txt.x = APP_WIDTH / 2;
        txt.y = 80;
        triviaScene.addChild(txt);

        // Show correct answer
        const ansPanel = new PIXI.Graphics();
        ansPanel.beginFill(0x000000, 0.5);
        ansPanel.drawRoundedRect(APP_WIDTH / 2 - 200, 130, 400, 60, 8);
        ansPanel.endFill();
        triviaScene.addChild(ansPanel);

        const correctTxt = makeText(
            `Answer: ${currentQuestion.options[currentQuestion.answer]}`,
            13, 0xFFFFFF
        );
        correctTxt.anchor.set(0.5);
        correctTxt.x = APP_WIDTH / 2;
        correctTxt.y = 160;
        triviaScene.addChild(correctTxt);

        if (streak > 0) {
            rollsAvailable = getRollsForStreak(streak);
            const rewardTxt = makeText(
                `Streak of ${streak} = ${rollsAvailable} roll(s)!`,
                16, 0xFFD700
            );
            rewardTxt.anchor.set(0.5);
            rewardTxt.x = APP_WIDTH / 2;
            rewardTxt.y = 230;
            triviaScene.addChild(rewardTxt);

            const gachaBtn = makeButton('ROLL GACHA', APP_WIDTH / 2 - 120, 270, 240, 50, 0xf39c12, () => {
                buildGacha();
                showScene('gacha');
            });
            triviaScene.addChild(gachaBtn);
        } else {
            rollsAvailable = 1;
            const consolation = makeText('Consolation: 1 free roll!', 12, 0xAAAAAA);
            consolation.anchor.set(0.5);
            consolation.x = APP_WIDTH / 2;
            consolation.y = 230;
            triviaScene.addChild(consolation);

            const gachaBtn = makeButton('ROLL GACHA', APP_WIDTH / 2 - 120, 270, 240, 50, 0xf39c12, () => {
                buildGacha();
                showScene('gacha');
            });
            triviaScene.addChild(gachaBtn);
        }

        // No "Back to Menu" button - force them to roll gacha
    }
}

// ============ GACHA SCENE (TAP TO CRACK) ============
function buildGacha() {
    gachaScene.removeChildren();

    // Dark dramatic background
    const bg = new PIXI.Graphics();
    bg.beginFill(0x050510);
    bg.drawRect(0, 0, APP_WIDTH, APP_HEIGHT);
    bg.endFill();
    gachaScene.addChild(bg);

    // Radial glow
    const glow = new PIXI.Graphics();
    glow.beginFill(0x1a1a4e, 0.3);
    glow.drawCircle(APP_WIDTH / 2, 280, 200);
    glow.endFill();
    glow.beginFill(0x1a1a4e, 0.15);
    glow.drawCircle(APP_WIDTH / 2, 280, 300);
    glow.endFill();
    gachaScene.addChild(glow);

    // Stars
    const stars = new PIXI.Graphics();
    for (let i = 0; i < 50; i++) {
        stars.beginFill(0xFFFFFF, Math.random() * 0.4 + 0.1);
        stars.drawRect(Math.random() * APP_WIDTH, Math.random() * APP_HEIGHT, Math.random() < 0.2 ? 2 : 1, 1);
        stars.endFill();
    }
    gachaScene.addChild(stars);

    const title = makeText('TAP TO OPEN!', 28, 0xFFD700);
    title.anchor.set(0.5);
    title.x = APP_WIDTH / 2;
    title.y = 30;
    gachaScene.addChild(title);

    const rollsText = makeText(`Rolls: ${rollsAvailable}`, 16, 0xFFFFFF);
    rollsText.anchor.set(0.5);
    rollsText.x = APP_WIDTH / 2;
    rollsText.y = 70;
    gachaScene.addChild(rollsText);

    if (rollsAvailable > 0) {
        // --- Big soccer ball (pixel art) - more detailed ---
        const ball = new PIXI.Container();
        const ballG = new PIXI.Graphics();
        const bs = 6; // bigger ball pixel scale
        // More detailed soccer ball pattern (14x14)
        const ballPixels = [
            [0,0,0,0,0,1,1,1,1,0,0,0,0,0],
            [0,0,0,1,1,1,1,1,1,1,1,0,0,0],
            [0,0,1,1,1,1,1,1,1,1,1,1,0,0],
            [0,1,1,1,2,2,2,1,1,1,1,1,1,0],
            [0,1,1,2,2,2,2,2,1,1,1,1,1,0],
            [1,1,1,2,2,2,2,2,1,1,2,2,1,1],
            [1,1,1,1,2,2,2,1,1,2,2,2,1,1],
            [1,1,1,1,1,1,1,1,1,2,2,2,1,1],
            [1,1,1,1,1,1,1,1,1,1,2,1,1,1],
            [0,1,1,2,2,1,1,1,1,1,1,1,1,0],
            [0,1,1,2,2,2,1,1,1,1,1,1,1,0],
            [0,0,1,1,2,2,1,1,1,1,1,1,0,0],
            [0,0,0,1,1,1,1,1,1,1,1,0,0,0],
            [0,0,0,0,0,1,1,1,1,0,0,0,0,0],
        ];
        for (let row = 0; row < ballPixels.length; row++) {
            for (let col = 0; col < ballPixels[row].length; col++) {
                if (ballPixels[row][col] === 1) {
                    ballG.beginFill(0xFFFFFF);
                    ballG.drawRect(col * bs, row * bs, bs, bs);
                    ballG.endFill();
                } else if (ballPixels[row][col] === 2) {
                    // Pentagon pattern (black)
                    ballG.beginFill(0x1a1a1a);
                    ballG.drawRect(col * bs, row * bs, bs, bs);
                    ballG.endFill();
                }
            }
        }
        // Highlight/shine
        ballG.beginFill(0xFFFFFF, 0.5);
        ballG.drawRect(3 * bs, 1 * bs, 2 * bs, bs);
        ballG.drawRect(2 * bs, 2 * bs, bs, bs);
        ballG.drawRect(4 * bs, 2 * bs, bs, bs);
        ballG.endFill();
        // Subtle shadow on bottom
        ballG.beginFill(0xCCCCCC, 0.3);
        ballG.drawRect(5 * bs, 12 * bs, 4 * bs, bs);
        ballG.endFill();
        ball.addChild(ballG);
        ball.x = APP_WIDTH / 2;
        ball.y = 270;
        ball.pivot.set(7 * bs, 7 * bs);
        gachaScene.addChild(ball);

        // Question mark floating above ball
        const qMark = makeText('?', 40, 0xFFD700);
        qMark.anchor.set(0.5);
        qMark.x = ball.x;
        qMark.y = ball.y - 75;
        gachaScene.addChild(qMark);

        // Tap hint
        const tapHint = makeText('TAP!', 14, 0xFFFFFF);
        tapHint.anchor.set(0.5);
        tapHint.x = APP_WIDTH / 2;
        tapHint.y = 400;
        gachaScene.addChild(tapHint);

        // Idle animations
        let idleT = 0;
        const idleTick = () => {
            if (state !== 'gacha') { app.ticker.remove(idleTick); return; }
            idleT += 0.05;
            ball.scale.set(1 + Math.sin(idleT * 2) * 0.05);
            qMark.y = ball.y - 75 + Math.sin(idleT * 1.5) * 5;
            qMark.alpha = 0.7 + Math.sin(idleT) * 0.3;
            glow.alpha = 0.8 + Math.sin(idleT * 0.7) * 0.2;
            tapHint.alpha = 0.5 + Math.sin(idleT * 3) * 0.5;
        };
        app.ticker.add(idleTick);

        // Make ball interactive
        ball.interactive = true;
        ball.buttonMode = true;
        ball.cursor = 'pointer';
        ball.on('pointertap', () => {
            app.ticker.remove(idleTick);
            ball.interactive = false;
            qMark.visible = false;
            tapHint.visible = false;
            rollsAvailable--;
            const reward = rollGacha();
            collection.add(reward);
            animateBallCrack(ball, reward);
        });

        // Rarity distribution display - bigger with colors and percentages
        const oddsY = 430;
        const oddsSpacing = 100;
        const oddsStartX = APP_WIDTH / 2 - 190;
        
        const commonText = makeText('COMMON\n50%', 9, RARITY.COMMON.color);
        commonText.anchor.set(0.5);
        commonText.x = oddsStartX;
        commonText.y = oddsY;
        gachaScene.addChild(commonText);
        
        const rareText = makeText('RARE\n30%', 9, RARITY.RARE.color);
        rareText.anchor.set(0.5);
        rareText.x = oddsStartX + oddsSpacing;
        rareText.y = oddsY;
        gachaScene.addChild(rareText);
        
        const epicText = makeText('EPIC\n15%', 9, RARITY.EPIC.color);
        epicText.anchor.set(0.5);
        epicText.x = oddsStartX + oddsSpacing * 2;
        epicText.y = oddsY;
        gachaScene.addChild(epicText);
        
        const legendaryText = makeText('LEGENDARY\n5%', 9, RARITY.LEGENDARY.color);
        legendaryText.anchor.set(0.5);
        legendaryText.x = oddsStartX + oddsSpacing * 3 + 20;
        legendaryText.y = oddsY;
        gachaScene.addChild(legendaryText);
    } else {
        const done = makeText('No more rolls!', 18, 0x888888);
        done.anchor.set(0.5);
        done.x = APP_WIDTH / 2;
        done.y = 250;
        gachaScene.addChild(done);

        // Only show buttons when no rolls left
        const playBtn = makeButton('PLAY AGAIN', APP_WIDTH / 2 - 110, 480, 220, 45, 0x27ae60, () => startTrivia());
        gachaScene.addChild(playBtn);

        const menuBtn = makeButton('MENU', APP_WIDTH / 2 - 50, 540, 100, 30, 0x444444, () => {
            buildMenu();
            showScene('menu');
        });
        gachaScene.addChild(menuBtn);
    }
}

// Animate the ball cracking open
function animateBallCrack(ball, reward) {
    const rarityData = RARITY[reward.rarity];
    let phase = 0; // 0: shake, 1: crack, 2: burst
    let t = 0;
    const ballY = 270; // Match the new ball position

    // Remove buttons during animation
    gachaScene.children.forEach(c => {
        if (c.interactive && c !== ball) { c.visible = false; }
    });

    const crackTick = () => {
        t++;

        if (phase === 0) {
            // Shake phase (40 frames)
            const intensity = Math.min(t / 10, 4);
            ball.x = APP_WIDTH / 2 + (Math.random() - 0.5) * intensity * 3;
            ball.y = ballY + (Math.random() - 0.5) * intensity * 3;
            ball.rotation = (Math.random() - 0.5) * 0.15 * intensity;

            // Impact particles - small sparks
            if (t % 4 === 0) {
                for (let i = 0; i < 4; i++) {
                    const spark = new PIXI.Graphics();
                    spark.beginFill(0xFFFFFF, 0.8);
                    spark.drawRect(0, 0, 2, 2);
                    spark.endFill();
                    const angle = Math.random() * Math.PI * 2;
                    spark.x = ball.x + Math.cos(angle) * 40;
                    spark.y = ball.y + Math.sin(angle) * 40;
                    spark._vx = Math.cos(angle) * 2;
                    spark._vy = Math.sin(angle) * 2;
                    spark._life = 1;
                    gachaScene.addChild(spark);
                    const sTick = () => {
                        spark.x += spark._vx;
                        spark.y += spark._vy;
                        spark._life -= 0.08;
                        spark.alpha = spark._life;
                        if (spark._life <= 0) {
                            app.ticker.remove(sTick);
                            gachaScene.removeChild(spark);
                        }
                    };
                    app.ticker.add(sTick);
                }
            }

            if (t >= 45) {
                phase = 1;
                t = 0;
                ball.x = APP_WIDTH / 2;
                ball.y = ballY;
                ball.rotation = 0;
            }
        } else if (phase === 1) {
            // Crack phase (30 frames) - draw cracks on ball
            if (t === 1) {
                const cracks = new PIXI.Graphics();
                cracks.lineStyle(3, 0x333333, 0.9);
                // Draw crack lines radiating from center
                cracks.moveTo(0, -25);
                cracks.lineTo(8, -5);
                cracks.lineTo(20, 15);
                cracks.moveTo(0, -25);
                cracks.lineTo(-10, -8);
                cracks.lineTo(-22, 12);
                cracks.moveTo(8, -5);
                cracks.lineTo(25, -10);
                cracks.moveTo(-10, -8);
                cracks.lineTo(-20, -20);
                cracks.x = ball.x;
                cracks.y = ball.y;
                gachaScene.addChild(cracks);
                ball._cracks = cracks;
            }

            // Pulse and glow
            const pulse = 1 + Math.sin(t * 0.4) * 0.1;
            ball.scale.set(pulse);
            if (ball._cracks) ball._cracks.scale.set(pulse);

            // Rarity glow rings expanding
            if (t % 4 === 0) {
                const glowRing = new PIXI.Graphics();
                glowRing.lineStyle(4, rarityData.color, 0.7);
                glowRing.drawCircle(0, 0, 45);
                glowRing.x = ball.x;
                glowRing.y = ball.y;
                gachaScene.addChild(glowRing);
                glowRing._life = 1;
                const ringTick = () => {
                    glowRing._life -= 0.04;
                    glowRing.alpha = glowRing._life;
                    glowRing.scale.set(1 + (1 - glowRing._life) * 1.5);
                    if (glowRing._life <= 0) {
                        app.ticker.remove(ringTick);
                        gachaScene.removeChild(glowRing);
                    }
                };
                app.ticker.add(ringTick);
            }

            if (t >= 35) {
                phase = 2;
                t = 0;
            }
        } else if (phase === 2) {
            // Burst phase - big explosion
            if (t === 1) {
                // Big flash
                const flash = new PIXI.Graphics();
                flash.beginFill(0xFFFFFF, 0.8);
                flash.drawCircle(ball.x, ball.y, 80);
                flash.endFill();
                flash.beginFill(rarityData.color, 0.5);
                flash.drawCircle(ball.x, ball.y, 120);
                flash.endFill();
                gachaScene.addChild(flash);

                // Explosion particles - ball pieces flying outward
                // Large chunks (black and white like soccer ball)
                for (let i = 0; i < 16; i++) {
                    const angle = (Math.PI * 2 / 16) * i;
                    const chunk = new PIXI.Graphics();
                    chunk.beginFill(i % 2 === 0 ? 0xFFFFFF : 0x222222);
                    chunk.drawRect(-4, -4, 8 + Math.random() * 4, 8 + Math.random() * 4);
                    chunk.endFill();
                    chunk.x = ball.x;
                    chunk.y = ball.y;
                    const speed = 4 + Math.random() * 4;
                    chunk._vx = Math.cos(angle) * speed;
                    chunk._vy = Math.sin(angle) * speed;
                    chunk._life = 1;
                    chunk._rot = (Math.random() - 0.5) * 0.3;
                    gachaScene.addChild(chunk);
                    const cTick = () => {
                        chunk.x += chunk._vx;
                        chunk.y += chunk._vy;
                        // Slow down over time (no gravity)
                        chunk._vx *= 0.96;
                        chunk._vy *= 0.96;
                        chunk.rotation += chunk._rot;
                        chunk._life -= 0.025;
                        chunk.alpha = chunk._life;
                        if (chunk._life <= 0) {
                            app.ticker.remove(cTick);
                            gachaScene.removeChild(chunk);
                        }
                    };
                    app.ticker.add(cTick);
                }

                // Small sparkles - radiate outward evenly
                for (let i = 0; i < 20; i++) {
                    const angle = (Math.PI * 2 / 20) * i + Math.random() * 0.2;
                    const sparkle = new PIXI.Graphics();
                    const sColor = [rarityData.color, 0xFFFFFF, 0xFFD700][Math.floor(Math.random() * 3)];
                    sparkle.beginFill(sColor);
                    sparkle.drawRect(-1, -1, 3, 3);
                    sparkle.endFill();
                    sparkle.x = ball.x;
                    sparkle.y = ball.y;
                    const speed = 3 + Math.random() * 5;
                    sparkle._vx = Math.cos(angle) * speed;
                    sparkle._vy = Math.sin(angle) * speed;
                    sparkle._life = 1;
                    gachaScene.addChild(sparkle);
                    const spTick = () => {
                        sparkle.x += sparkle._vx;
                        sparkle.y += sparkle._vy;
                        // Slow down, no gravity
                        sparkle._vx *= 0.95;
                        sparkle._vy *= 0.95;
                        sparkle._life -= 0.03;
                        sparkle.alpha = sparkle._life;
                        if (sparkle._life <= 0) {
                            app.ticker.remove(spTick);
                            gachaScene.removeChild(sparkle);
                        }
                    };
                    app.ticker.add(spTick);
                }

                // Hide ball and cracks
                ball.visible = false;
                if (ball._cracks) ball._cracks.visible = false;

                // Fade flash
                let flashT = 0;
                const flashTick = () => {
                    flashT++;
                    flash.alpha = Math.max(0, 1 - flashT * 0.04);
                    flash.scale.set(1 + flashT * 0.02);
                    if (flashT >= 25) {
                        app.ticker.remove(flashTick);
                        gachaScene.removeChild(flash);
                    }
                };
                app.ticker.add(flashTick);
            }

            if (t >= 45) {
                app.ticker.remove(crackTick);
                showReward(reward);
            }
        }
    };
    app.ticker.add(crackTick);
}
function showReward(reward) {
    gachaScene.removeChildren();

    const rarityData = RARITY[reward.rarity];

    // Dark bg
    const bg = new PIXI.Graphics();
    bg.beginFill(0x050510);
    bg.drawRect(0, 0, APP_WIDTH, APP_HEIGHT);
    bg.endFill();
    gachaScene.addChild(bg);

    // Calculate center position for the card (between header and buttons)
    const headerHeight = 80;
    const buttonAreaHeight = 120;
    const availableHeight = APP_HEIGHT - headerHeight - buttonAreaHeight;
    const centerY = headerHeight + availableHeight / 2;

    // Rarity glow - centered
    const glow = new PIXI.Graphics();
    glow.beginFill(rarityData.color, 0.08);
    glow.drawCircle(APP_WIDTH / 2, centerY, 250);
    glow.endFill();
    glow.beginFill(rarityData.color, 0.15);
    glow.drawCircle(APP_WIDTH / 2, centerY, 150);
    glow.endFill();
    gachaScene.addChild(glow);

    // Light rays for epic/legendary - centered
    if (reward.rarity === 'EPIC' || reward.rarity === 'LEGENDARY') {
        const rays = new PIXI.Graphics();
        for (let i = 0; i < 12; i++) {
            const angle = (Math.PI * 2 / 12) * i;
            rays.beginFill(rarityData.color, 0.05);
            rays.moveTo(APP_WIDTH / 2, centerY);
            rays.lineTo(APP_WIDTH / 2 + Math.cos(angle - 0.05) * 300, centerY + Math.sin(angle - 0.05) * 300);
            rays.lineTo(APP_WIDTH / 2 + Math.cos(angle + 0.05) * 300, centerY + Math.sin(angle + 0.05) * 300);
            rays.closePath();
            rays.endFill();
        }
        gachaScene.addChild(rays);
        let rt = 0;
        const rayTick = () => {
            if (state !== 'gacha') { app.ticker.remove(rayTick); return; }
            rt += 0.005;
            rays.rotation = rt;
        };
        app.ticker.add(rayTick);
    }

    // Rarity label at top
    const rarityText = makeText(rarityData.name.toUpperCase(), 28, rarityData.color);
    rarityText.anchor.set(0.5);
    rarityText.x = APP_WIDTH / 2;
    rarityText.y = 25;
    gachaScene.addChild(rarityText);

    const typeLabel = makeText(reward.type === 'player' ? 'PLAYER CARD' : 'KIT', 11, 0x888888);
    typeLabel.anchor.set(0.5);
    typeLabel.x = APP_WIDTH / 2;
    typeLabel.y = 55;
    gachaScene.addChild(typeLabel);

    // Draw reward
    let rewardSprite;
    if (reward.type === 'player') {
        rewardSprite = drawPlayerCard(reward.item, reward.rarity, 5);
    } else {
        rewardSprite = drawKit(reward.item, reward.rarity, 5);
    }
    // Center the sprite both horizontally and vertically
    rewardSprite.x = APP_WIDTH / 2 - rewardSprite.width / 2;
    rewardSprite.y = centerY - rewardSprite.height / 2 - 20;
    gachaScene.addChild(rewardSprite);

    // Name below the card
    const nameText = makeText(reward.item.name, 20, 0xFFFFFF);
    nameText.anchor.set(0.5);
    nameText.x = APP_WIDTH / 2;
    nameText.y = rewardSprite.y + rewardSprite.height + 15;
    gachaScene.addChild(nameText);

    if (reward.type === 'player') {
        const countryText = makeText(reward.item.country, 10, 0xAAAAAA);
        countryText.anchor.set(0.5);
        countryText.x = APP_WIDTH / 2;
        countryText.y = nameText.y + 22;
        gachaScene.addChild(countryText);
    }

    // Duplicate count
    const count = collection.getCount(reward.type, reward.item.name, reward.rarity);
    if (count > 1) {
        const dupText = makeText(`x${count}`, 11, 0x888888);
        dupText.anchor.set(0.5);
        dupText.x = APP_WIDTH / 2;
        dupText.y = nameText.y + 40;
        gachaScene.addChild(dupText);
    }

    // Reveal animation — pop in from center
    rewardSprite.scale.set(0.01);
    rewardSprite.alpha = 0;
    nameText.alpha = 0;
    let animT = 0;
    const revealAnim = () => {
        animT += 0.035;
        const p = Math.min(animT, 1);
        const ease = 1 - Math.pow(1 - p, 4);
        rewardSprite.scale.set(ease);
        rewardSprite.alpha = ease;
        nameText.alpha = Math.max(0, (p - 0.5) * 2);
        if (p >= 1) {
            app.ticker.remove(revealAnim);
            createConfetti(gachaScene, APP_WIDTH / 2, rewardSprite.y + rewardSprite.height / 2, rarityData.color, reward.rarity === 'LEGENDARY' ? 40 : 20);
        }
    };
    app.ticker.add(revealAnim);

    // Buttons at bottom
    if (rollsAvailable > 0) {
        const rollMore = makeButton(`OPEN AGAIN (${rollsAvailable})`, APP_WIDTH / 2 - 120, 510, 240, 45, 0xc0392b, () => {
            buildGacha();
        });
        gachaScene.addChild(rollMore);
    } else {
        const playBtn = makeButton('PLAY AGAIN', APP_WIDTH / 2 - 110, 510, 220, 45, 0x27ae60, () => startTrivia());
        gachaScene.addChild(playBtn);
    }

    const menuBtn = makeButton('MENU', APP_WIDTH / 2 - 50, 560, 100, 28, 0x444444, () => {
        buildMenu();
        showScene('menu');
    });
    gachaScene.addChild(menuBtn);
}

// ============ COLLECTION SCENE ============
let collectionPage = 0;
let collectionTab = 'all'; // 'all', 'kits', 'players'

function buildCollection() {
    collectionScene.removeChildren();

    const bg = new PIXI.Graphics();
    bg.beginFill(0x0a0a1a);
    bg.drawRect(0, 0, APP_WIDTH, APP_HEIGHT);
    bg.endFill();
    collectionScene.addChild(bg);

    // Header
    const headerBg = new PIXI.Graphics();
    headerBg.beginFill(0x111133);
    headerBg.drawRect(0, 0, APP_WIDTH, 55);
    headerBg.endFill();
    collectionScene.addChild(headerBg);

    const title = makeText('COLLECTION', 20, 0xFFD700);
    title.anchor.set(0.5);
    title.x = APP_WIDTH / 2;
    title.y = 18;
    collectionScene.addChild(title);

    // Calculate counts for tabs (each item is unique, rarity doesn't multiply)
    const totalPossible = KITS.length + PLAYERS.length; // 40
    const kitsPossible = KITS.length; // 20
    const playersPossible = PLAYERS.length; // 20
    const totalCollected = collection.getTotalUnique();
    const kitsCollected = collection.getUniqueKits();
    const playersCollected = collection.getUniquePlayers();

    // Tabs with counts - smaller font to fit text
    const allBtn = makeButton(`ALL ${totalCollected}/${totalPossible}`, 130, 60, 120, 32,
        collectionTab === 'all' ? 0x2980b9 : 0x333333,
        () => { collectionTab = 'all'; collectionPage = 0; buildCollection(); }, 9
    );
    const kitsBtn = makeButton(`KITS ${kitsCollected}/${kitsPossible}`, 270, 60, 120, 32,
        collectionTab === 'kits' ? 0x2980b9 : 0x333333,
        () => { collectionTab = 'kits'; collectionPage = 0; buildCollection(); }, 9
    );
    const playersBtn = makeButton(`PLAYERS ${playersCollected}/${playersPossible}`, 410, 60, 160, 32,
        collectionTab === 'players' ? 0x2980b9 : 0x333333,
        () => { collectionTab = 'players'; collectionPage = 0; buildCollection(); }, 9
    );
    collectionScene.addChild(allBtn, kitsBtn, playersBtn);

    // Get collected items (sorted by timestamp, newest first)
    let collectedItems = [...collection.items].reverse();
    
    // Filter by tab
    if (collectionTab === 'kits') {
        collectedItems = collectedItems.filter(i => i.type === 'kit');
    } else if (collectionTab === 'players') {
        collectedItems = collectedItems.filter(i => i.type === 'player');
    }

    // Pagination
    const perPage = 8; // 4 cols x 2 rows
    const totalPages = Math.max(1, Math.ceil(collectedItems.length / perPage));
    const startIdx = collectionPage * perPage;
    const pageItems = collectedItems.slice(startIdx, startIdx + perPage);

    // Grid layout - 4 per row, narrower card-like proportions
    const cols = 4;
    const cardW = 185;
    const cardH = 230;
    const startX = (APP_WIDTH - cols * cardW) / 2 + 10;
    const startY = 105;

    if (pageItems.length === 0) {
        const emptyText = makeText('No items yet!\nPlay trivia to collect.', 12, 0x666666);
        emptyText.anchor.set(0.5);
        emptyText.x = APP_WIDTH / 2;
        emptyText.y = 300;
        collectionScene.addChild(emptyText);
    } else {
        pageItems.forEach((collectedItem, i) => {
            const col = i % cols;
            const row = Math.floor(i / cols);
            const x = startX + col * cardW;
            const y = startY + row * cardH;

            // Find the actual item data
            const itemData = collectedItem.type === 'kit' 
                ? KITS.find(k => k.name === collectedItem.name)
                : PLAYERS.find(p => p.name === collectedItem.name);

            if (!itemData) return;

            const rarityData = RARITY[collectedItem.rarity];

            // Single card background with rarity border
            const cardBg = new PIXI.Graphics();
            // Main card background
            cardBg.beginFill(0x0d0d1a, 0.95);
            cardBg.drawRoundedRect(x, y, cardW - 15, cardH - 15, 8);
            cardBg.endFill();
            // Single rarity border (medium thickness)
            cardBg.lineStyle(3, rarityData.color, 0.9);
            cardBg.drawRoundedRect(x, y, cardW - 15, cardH - 15, 8);
            collectionScene.addChild(cardBg);

            // Rarity banner at top
            const banner = new PIXI.Graphics();
            banner.beginFill(rarityData.color, 0.85);
            banner.drawRoundedRect(x + 6, y + 6, cardW - 27, 20, 4);
            banner.endFill();
            collectionScene.addChild(banner);

            // Rarity label on banner
            const rarityLabel = makeText(collectedItem.rarity, 7, 0xFFFFFF);
            rarityLabel.anchor.set(0.5);
            rarityLabel.x = x + (cardW - 15) / 2;
            rarityLabel.y = y + 16;
            collectionScene.addChild(rarityLabel);

            // Draw the sprite without its own border (we have the card border)
            // Use scale 4 for kits (smaller base) and scale 3 for players (larger base)
            // This makes them more proportionate in the cards
            let sprite;
            if (collectedItem.type === 'kit') {
                sprite = drawKit(itemData, collectedItem.rarity, 4, false);
            } else {
                sprite = drawPlayerCard(itemData, collectedItem.rarity, 3, false);
            }
            
            // Get actual bounds for proper centering
            const bounds = sprite.getLocalBounds();
            const cardInnerWidth = cardW - 15;
            const cardContentTop = y + 30; // after banner
            const cardContentBottom = y + cardH - 40; // before footer
            const cardContentHeight = cardContentBottom - cardContentTop;
            
            // Center using actual bounds
            sprite.x = x + (cardInnerWidth - bounds.width) / 2 - bounds.x;
            sprite.y = cardContentTop + (cardContentHeight - bounds.height) / 2 - bounds.y;
            collectionScene.addChild(sprite);

            // Name footer at bottom
            const footer = new PIXI.Graphics();
            footer.beginFill(0x000000, 0.75);
            footer.drawRoundedRect(x + 6, y + cardH - 38, cardW - 27, 24, 4);
            footer.endFill();
            collectionScene.addChild(footer);

            // Name on footer - centered
            const name = makeText(itemData.name, 8, 0xFFFFFF);
            name.anchor.set(0.5);
            name.x = x + (cardW - 15) / 2;
            name.y = y + cardH - 26;
            collectionScene.addChild(name);
        });
    }

    // Pagination controls - moved down to avoid overlap
    const pageText = makeText(`${collectionPage + 1} / ${totalPages}`, 10, 0x888888);
    pageText.anchor.set(0.5);
    pageText.x = APP_WIDTH / 2;
    pageText.y = 575;
    collectionScene.addChild(pageText);

    if (collectionPage > 0) {
        const prevBtn = makeButton('<', 320, 567, 30, 24, 0x444444, () => {
            collectionPage--;
            buildCollection();
        });
        collectionScene.addChild(prevBtn);
    }
    if (collectionPage < totalPages - 1) {
        const nextBtn = makeButton('>', 450, 567, 30, 24, 0x444444, () => {
            collectionPage++;
            buildCollection();
        });
        collectionScene.addChild(nextBtn);
    }

    const backBtn = makeButton('BACK', 20, 570, 70, 24, 0x555555, () => {
        buildMenu();
        showScene('menu');
    });
    collectionScene.addChild(backBtn);

    // Stats
    const stats = makeText(
        `${collection.getTotalUnique()} unique | ${collection.getTotal()} total`,
        8, 0x666666
    );
    stats.anchor.set(1, 0.5);
    stats.x = APP_WIDTH - 20;
    stats.y = 580;
    collectionScene.addChild(stats);
}

// ============ INIT ============
buildMenu();
showScene('menu');
