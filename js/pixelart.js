// ============ ENHANCED PIXEL ART GENERATOR ============

const KITS = [
    { name: "Brazil", primary: 0xFFD700, secondary: 0x009739, accent: 0x002776, shorts: 0x002776, pattern: "collar" },
    { name: "Argentina", primary: 0x74ACDF, secondary: 0xFFFFFF, accent: 0xF6B40E, shorts: 0x000000, pattern: "stripes" },
    { name: "Germany", primary: 0xFFFFFF, secondary: 0x000000, accent: 0xDD0000, shorts: 0x000000, pattern: "chest" },
    { name: "France", primary: 0x002395, secondary: 0xFFFFFF, accent: 0xED2939, shorts: 0xFFFFFF, pattern: "collar" },
    { name: "Spain", primary: 0xAA151B, secondary: 0xF1BF00, accent: 0xAA151B, shorts: 0x002395, pattern: "chest" },
    { name: "Italy", primary: 0x0066CC, secondary: 0xFFFFFF, accent: 0x008C45, shorts: 0xFFFFFF, pattern: "collar" },
    { name: "England", primary: 0xFFFFFF, secondary: 0x002395, accent: 0xCE1124, shorts: 0x002395, pattern: "collar" },
    { name: "Portugal", primary: 0xFF0000, secondary: 0x006600, accent: 0xFFD700, shorts: 0x006600, pattern: "sash" },
    { name: "Netherlands", primary: 0xFF6600, secondary: 0xFFFFFF, accent: 0x003DA5, shorts: 0x000000, pattern: "collar" },
    { name: "Croatia", primary: 0xFF0000, secondary: 0xFFFFFF, accent: 0x0051A5, shorts: 0xFFFFFF, pattern: "checkers" },
    { name: "Uruguay", primary: 0x5DADE2, secondary: 0xFFFFFF, accent: 0x000000, shorts: 0x000000, pattern: "collar" },
    { name: "Japan", primary: 0x002395, secondary: 0xFFFFFF, accent: 0xBC002D, shorts: 0xFFFFFF, pattern: "chest" },
    { name: "Mexico", primary: 0x006847, secondary: 0xFFFFFF, accent: 0xCE1126, shorts: 0xFFFFFF, pattern: "sash" },
    { name: "South Korea", primary: 0xCD2E3A, secondary: 0xFFFFFF, accent: 0x003478, shorts: 0x003478, pattern: "chest" },
    { name: "Morocco", primary: 0xC1272D, secondary: 0x006233, accent: 0xFFFFFF, shorts: 0x006233, pattern: "collar" },
    { name: "Senegal", primary: 0x00853F, secondary: 0xFFFF00, accent: 0xFFFFFF, shorts: 0xFFFFFF, pattern: "stripes" },
    { name: "USA", primary: 0xFFFFFF, secondary: 0x002868, accent: 0xBF0A30, shorts: 0x002868, pattern: "sash" },
    { name: "Belgium", primary: 0xED2939, secondary: 0xFAE042, accent: 0x000000, shorts: 0x000000, pattern: "collar" },
    { name: "Colombia", primary: 0xFCD116, secondary: 0x003893, accent: 0xCE1126, shorts: 0x003893, pattern: "chest" },
    { name: "Nigeria", primary: 0x008751, secondary: 0xFFFFFF, accent: 0x000000, shorts: 0xFFFFFF, pattern: "zigzag" },
];

const PLAYERS = [
    { name: "Messi", country: "Argentina", number: 10, skin: 0xF5CBA7, hair: 0x4A3728, hairStyle: "medium", beard: true },
    { name: "Ronaldo", country: "Portugal", number: 7, skin: 0xD4A574, hair: 0x2C1810, hairStyle: "short", beard: false },
    { name: "Mbappe", country: "France", number: 10, skin: 0x8D6E63, hair: 0x1A1A1A, hairStyle: "short", beard: false },
    { name: "Neymar", country: "Brazil", number: 10, skin: 0xD4A574, hair: 0xFFD700, hairStyle: "mohawk", beard: true },
    { name: "Modric", country: "Croatia", number: 10, skin: 0xF5CBA7, hair: 0xE8D5A3, hairStyle: "long", beard: false },
    { name: "De Bruyne", country: "Belgium", number: 7, skin: 0xF5CBA7, hair: 0xC4713B, hairStyle: "medium", beard: true },
    { name: "Haaland", country: "Norway", number: 9, skin: 0xF5CBA7, hair: 0xF0E68C, hairStyle: "long", beard: false },
    { name: "Salah", country: "Egypt", number: 11, skin: 0xA0785A, hair: 0x2C1810, hairStyle: "curly", beard: true },
    { name: "Lewandowski", country: "Poland", number: 9, skin: 0xF5CBA7, hair: 0x2C1810, hairStyle: "short", beard: false },
    { name: "Vinicius Jr", country: "Brazil", number: 7, skin: 0x8D6E63, hair: 0x1A1A1A, hairStyle: "short", beard: false },
    { name: "Bellingham", country: "England", number: 5, skin: 0x8D6E63, hair: 0x1A1A1A, hairStyle: "short", beard: false },
    { name: "Pedri", country: "Spain", number: 8, skin: 0xD4A574, hair: 0x2C1810, hairStyle: "medium", beard: false },
    { name: "Hakimi", country: "Morocco", number: 2, skin: 0xC4956A, hair: 0x1A1A1A, hairStyle: "short", beard: true },
    { name: "Son", country: "South Korea", number: 7, skin: 0xF0D5A0, hair: 0x1A1A1A, hairStyle: "short", beard: false },
    { name: "Pele", country: "Brazil", number: 10, skin: 0x6D4C41, hair: 0x1A1A1A, hairStyle: "short", beard: false },
    { name: "Maradona", country: "Argentina", number: 10, skin: 0xD4A574, hair: 0x2C1810, hairStyle: "curly", beard: false },
    { name: "Zidane", country: "France", number: 10, skin: 0xD4A574, hair: 0x2C1810, hairStyle: "bald", beard: true },
    { name: "R. Carlos", country: "Brazil", number: 6, skin: 0x6D4C41, hair: 0x1A1A1A, hairStyle: "curly", beard: false },
    { name: "Beckham", country: "England", number: 7, skin: 0xF5CBA7, hair: 0xC4A35A, hairStyle: "mohawk", beard: true },
    { name: "Ronaldinho", country: "Brazil", number: 10, skin: 0x6D4C41, hair: 0x2C1810, hairStyle: "long", beard: false },
];

function getKitForCountry(countryName) {
    return KITS.find(k => k.name === countryName) || KITS[0];
}

// Helper: draw a single pixel
function px(g, x, y, s, color) {
    g.beginFill(color);
    g.drawRect(x * s, y * s, s, s);
    g.endFill();
}

// Helper: draw a filled rect in pixel coords
function pxRect(g, x, y, w, h, s, color) {
    g.beginFill(color);
    g.drawRect(x * s, y * s, w * s, h * s);
    g.endFill();
}

// Helper: lighten a color
function lighten(color, amount) {
    let r = (color >> 16) & 0xFF;
    let g = (color >> 8) & 0xFF;
    let b = color & 0xFF;
    r = Math.min(255, r + amount);
    g = Math.min(255, g + amount);
    b = Math.min(255, b + amount);
    return (r << 16) | (g << 8) | b;
}

// Helper: darken a color
function darken(color, amount) {
    let r = (color >> 16) & 0xFF;
    let g = (color >> 8) & 0xFF;
    let b = color & 0xFF;
    r = Math.max(0, r - amount);
    g = Math.max(0, g - amount);
    b = Math.max(0, b - amount);
    return (r << 16) | (g << 8) | b;
}

// ============ DRAW KIT (Enhanced) ============
function drawKit(kit, rarity, scale = 3, showBorder = true) {
    const container = new PIXI.Container();
    const g = new PIXI.Graphics();
    const s = scale;
    const rarityData = RARITY[rarity];
    const dark = darken(kit.primary, 40);
    const light = lighten(kit.primary, 40);

    // --- Card background with gradient feel (only if showing border) ---
    if (showBorder) {
        g.beginFill(0x12121e);
        g.drawRoundedRect(-3 * s, -3 * s, 22 * s, 34 * s, 6);
        g.endFill();

        // Inner glow
        g.beginFill(rarityData.color, 0.08);
        g.drawRoundedRect(-2 * s, -2 * s, 20 * s, 32 * s, 4);
        g.endFill();
    }

    // --- Hanger ---
    pxRect(g, 5, -1, 6, 1, s, 0x555555);
    px(g, 4, -1, s, 0x444444);
    px(g, 11, -1, s, 0x444444);

    // --- Jersey body (shaped) ---
    // Shoulders
    pxRect(g, 3, 1, 10, 1, s, kit.primary);
    // Torso wider at top
    pxRect(g, 2, 2, 12, 1, s, kit.primary);
    pxRect(g, 3, 3, 10, 1, s, kit.primary);
    pxRect(g, 3, 4, 10, 1, s, kit.primary);
    pxRect(g, 3, 5, 10, 1, s, kit.primary);
    pxRect(g, 3, 6, 10, 1, s, kit.primary);
    pxRect(g, 3, 7, 10, 1, s, kit.primary);
    pxRect(g, 3, 8, 10, 1, s, kit.primary);
    pxRect(g, 3, 9, 10, 1, s, kit.primary);
    pxRect(g, 3, 10, 10, 1, s, kit.primary);
    pxRect(g, 3, 11, 10, 1, s, kit.primary);
    // Bottom hem
    pxRect(g, 4, 12, 8, 1, s, dark);

    // --- Sleeves ---
    pxRect(g, 0, 2, 2, 4, s, kit.primary);
    pxRect(g, 14, 2, 2, 4, s, kit.primary);
    // Sleeve cuffs
    pxRect(g, 0, 6, 2, 1, s, kit.secondary);
    pxRect(g, 14, 6, 2, 1, s, kit.secondary);

    // --- Collar ---
    pxRect(g, 6, 0, 4, 1, s, kit.secondary);
    px(g, 7, 1, s, dark);
    px(g, 8, 1, s, dark);

    // --- Pattern ---
    if (kit.pattern === "stripes") {
        for (let y = 2; y <= 11; y++) {
            for (let x = 3; x <= 12; x += 2) {
                px(g, x, y, s, kit.secondary);
            }
        }
    } else if (kit.pattern === "checkers") {
        for (let y = 2; y <= 11; y++) {
            for (let x = 3; x <= 12; x++) {
                if ((x + y) % 2 === 0) px(g, x, y, s, kit.secondary);
            }
        }
    } else if (kit.pattern === "sash") {
        for (let i = 0; i < 9; i++) {
            px(g, 4 + i, 3 + Math.floor(i * 0.8), s, kit.secondary);
            if (i < 8) px(g, 5 + i, 3 + Math.floor(i * 0.8), s, kit.secondary);
        }
    } else if (kit.pattern === "chest") {
        pxRect(g, 4, 4, 8, 2, s, kit.secondary);
    } else if (kit.pattern === "zigzag") {
        for (let y = 3; y <= 10; y++) {
            const offset = (y % 2 === 0) ? 0 : 1;
            for (let x = 3 + offset; x <= 12; x += 3) {
                px(g, x, y, s, kit.secondary);
            }
        }
    }

    // --- Emblem dot ---
    px(g, 5, 4, s, kit.accent);
    px(g, 5, 5, s, kit.accent);

    // --- Number on back (center) ---
    pxRect(g, 7, 6, 2, 3, s, kit.secondary);

    // --- Shorts ---
    pxRect(g, 4, 14, 3, 3, s, kit.shorts);
    pxRect(g, 9, 14, 3, 3, s, kit.shorts);
    // Shorts stripe
    px(g, 4, 14, s, kit.accent);
    px(g, 11, 14, s, kit.accent);

    // --- Socks ---
    pxRect(g, 4, 18, 2, 3, s, kit.primary);
    pxRect(g, 10, 18, 2, 3, s, kit.primary);
    // Sock band
    px(g, 4, 19, s, kit.secondary);
    px(g, 5, 19, s, kit.secondary);
    px(g, 10, 19, s, kit.secondary);
    px(g, 11, 19, s, kit.secondary);

    // --- Boots ---
    pxRect(g, 3, 21, 3, 1, s, 0x111111);
    pxRect(g, 10, 21, 3, 1, s, 0x111111);
    // Studs
    px(g, 3, 22, s, 0x333333);
    px(g, 5, 22, s, 0x333333);
    px(g, 10, 22, s, 0x333333);
    px(g, 12, 22, s, 0x333333);

    // --- Shadow under kit ---
    g.beginFill(0x000000, 0.2);
    g.drawEllipse(8 * s, 23.5 * s, 5 * s, 1 * s);
    g.endFill();

    container.addChild(g);

    // --- Rarity border with corner accents (only if showBorder) ---
    if (showBorder) {
        const border = new PIXI.Graphics();
        border.lineStyle(2, rarityData.color, 0.9);
        border.drawRoundedRect(-4 * s, -4 * s, 24 * s, 35 * s, 8);
        // Corner sparkles for epic+
        if (rarity === 'EPIC' || rarity === 'LEGENDARY') {
            const cs = 2;
            [[-3, -3], [19, -3], [-3, 29], [19, 29]].forEach(([cx, cy]) => {
                border.beginFill(rarityData.color, 0.8);
                border.drawRect(cx * s, cy * s, cs * s, cs * s);
                border.endFill();
            });
        }
        container.addChild(border);
    }

    return container;
}

// ============ DRAW PLAYER CARD (Enhanced) ============
function drawPlayerCard(player, rarity, scale = 3, showBorder = true) {
    const container = new PIXI.Container();
    const g = new PIXI.Graphics();
    const s = scale;
    const rarityData = RARITY[rarity];
    const kit = getKitForCountry(player.country);
    const skinDark = darken(player.skin, 30);
    const skinLight = lighten(player.skin, 20);

    // --- Card background (only if showing border) ---
    if (showBorder) {
        g.beginFill(0x0d0d1a);
        g.drawRoundedRect(0, 0, 24 * s, 34 * s, 6);
        g.endFill();

        // Inner gradient feel
        g.beginFill(rarityData.color, 0.06);
        g.drawRoundedRect(s, s, 22 * s, 32 * s, 4);
        g.endFill();

        // --- Rarity header bar ---
        g.beginFill(rarityData.color, 0.7);
        g.drawRoundedRect(s, s, 22 * s, 3 * s, 3);
        g.endFill();
        g.beginFill(rarityData.color, 0.3);
        g.drawRect(s, 3 * s, 22 * s, s);
        g.endFill();
    }

    // --- Hair (behind head) ---
    const hx = 9; // head center x
    const hy = 6; // head top y
    if (player.hairStyle === "long") {
        pxRect(g, hx - 1, hy - 1, 6, 1, s, player.hair);
        pxRect(g, hx - 2, hy, 8, 2, s, player.hair);
        px(g, hx - 2, hy + 2, s, player.hair);
        px(g, hx + 5, hy + 2, s, player.hair);
        px(g, hx - 2, hy + 3, s, player.hair);
        px(g, hx + 5, hy + 3, s, player.hair);
        px(g, hx - 2, hy + 4, s, player.hair);
        px(g, hx + 5, hy + 4, s, player.hair);
    } else if (player.hairStyle === "curly") {
        pxRect(g, hx - 1, hy - 1, 6, 1, s, player.hair);
        px(g, hx - 2, hy, s, player.hair);
        px(g, hx + 5, hy, s, player.hair);
        pxRect(g, hx - 1, hy - 2, 6, 1, s, player.hair);
        px(g, hx - 2, hy - 1, s, player.hair);
        px(g, hx + 5, hy - 1, s, player.hair);
    }

    // --- Head ---
    pxRect(g, hx, hy, 4, 1, s, player.skin);       // top of head
    pxRect(g, hx - 1, hy + 1, 6, 1, s, player.skin); // wider
    pxRect(g, hx - 1, hy + 2, 6, 1, s, player.skin); // face
    pxRect(g, hx - 1, hy + 3, 6, 1, s, player.skin); // face
    pxRect(g, hx, hy + 4, 4, 1, s, player.skin);     // chin

    // --- Hair on top ---
    if (player.hairStyle === "short") {
        pxRect(g, hx, hy - 1, 4, 1, s, player.hair);
        px(g, hx - 1, hy, s, player.hair);
        px(g, hx + 4, hy, s, player.hair);
        pxRect(g, hx, hy, 4, 1, s, player.hair);
    } else if (player.hairStyle === "medium") {
        pxRect(g, hx - 1, hy - 1, 6, 1, s, player.hair);
        pxRect(g, hx, hy, 4, 1, s, player.hair);
        px(g, hx - 1, hy, s, player.hair);
        px(g, hx - 1, hy + 1, s, player.hair);
    } else if (player.hairStyle === "mohawk") {
        pxRect(g, hx + 1, hy - 2, 2, 1, s, player.hair);
        pxRect(g, hx, hy - 1, 4, 1, s, player.hair);
        pxRect(g, hx, hy, 4, 1, s, player.hair);
    } else if (player.hairStyle === "bald") {
        // Just a slight shadow on top
        pxRect(g, hx, hy, 4, 1, s, skinDark);
    } else if (player.hairStyle === "long" || player.hairStyle === "curly") {
        pxRect(g, hx - 1, hy - 1, 6, 1, s, player.hair);
        pxRect(g, hx, hy, 4, 1, s, player.hair);
    }

    // --- Eyes ---
    px(g, hx, hy + 2, s, 0xFFFFFF);
    px(g, hx + 1, hy + 2, s, 0x222222);
    px(g, hx + 3, hy + 2, s, 0xFFFFFF);
    px(g, hx + 2, hy + 2, s, 0x222222);

    // --- Mouth ---
    pxRect(g, hx + 1, hy + 3, 2, 1, s, darken(player.skin, 50));

    // --- Beard ---
    if (player.beard) {
        px(g, hx, hy + 3, s, player.hair);
        px(g, hx + 3, hy + 3, s, player.hair);
        pxRect(g, hx, hy + 4, 4, 1, s, player.hair);
    }

    // --- Neck ---
    pxRect(g, hx + 1, hy + 5, 2, 1, s, skinDark);

    // --- Jersey ---
    const jy = hy + 6; // jersey start y
    // Shoulders
    pxRect(g, hx - 2, jy, 8, 1, s, kit.primary);
    // Torso
    for (let row = 1; row <= 5; row++) {
        pxRect(g, hx - 1, jy + row, 6, 1, s, kit.primary);
    }
    // Sleeves
    pxRect(g, hx - 4, jy, 2, 3, s, kit.primary);
    pxRect(g, hx + 6, jy, 2, 3, s, kit.primary);
    // Sleeve cuffs
    pxRect(g, hx - 4, jy + 3, 2, 1, s, kit.secondary);
    pxRect(g, hx + 6, jy + 3, 2, 1, s, kit.secondary);

    // Collar
    pxRect(g, hx, jy, 4, 1, s, kit.secondary);

    // Jersey accent stripe
    pxRect(g, hx - 1, jy + 3, 6, 1, s, kit.accent);

    // Number on chest
    pxRect(g, hx + 1, jy + 1, 2, 2, s, kit.secondary);

    // --- Hands ---
    px(g, hx - 4, jy + 4, s, player.skin);
    px(g, hx - 3, jy + 4, s, player.skin);
    px(g, hx + 6, jy + 4, s, player.skin);
    px(g, hx + 7, jy + 4, s, player.skin);

    // --- Shorts ---
    const sy = jy + 6;
    pxRect(g, hx - 1, sy, 2, 3, s, kit.shorts);
    pxRect(g, hx + 3, sy, 2, 3, s, kit.shorts);
    // Gap between legs
    pxRect(g, hx + 1, sy + 1, 2, 2, s, 0x0d0d1a);

    // --- Legs ---
    const ly = sy + 3;
    pxRect(g, hx - 1, ly, 2, 2, s, player.skin);
    pxRect(g, hx + 3, ly, 2, 2, s, player.skin);

    // --- Socks ---
    pxRect(g, hx - 1, ly + 2, 2, 2, s, kit.primary);
    pxRect(g, hx + 3, ly + 2, 2, 2, s, kit.primary);
    // Sock stripe
    px(g, hx - 1, ly + 3, s, kit.secondary);
    px(g, hx, ly + 3, s, kit.secondary);
    px(g, hx + 3, ly + 3, s, kit.secondary);
    px(g, hx + 4, ly + 3, s, kit.secondary);

    // --- Boots ---
    pxRect(g, hx - 2, ly + 4, 3, 1, s, 0x1a1a1a);
    pxRect(g, hx + 3, ly + 4, 3, 1, s, 0x1a1a1a);

    // --- Shadow ---
    g.beginFill(0x000000, 0.15);
    g.drawEllipse(12 * s, (ly + 5.5) * s, 5 * s, s);
    g.endFill();

    // --- Ball near feet (action pose) ---
    const bx = hx + 5;
    const by = ly + 3;
    px(g, bx, by, s, 0xFFFFFF);
    px(g, bx + 1, by, s, 0xDDDDDD);
    px(g, bx, by + 1, s, 0xDDDDDD);
    px(g, bx + 1, by + 1, s, 0x333333);

    container.addChild(g);

    // --- Rarity border (only if showBorder) ---
    if (showBorder) {
        const border = new PIXI.Graphics();
        border.lineStyle(2, rarityData.color, 0.9);
        border.drawRoundedRect(-s, -s, 26 * s, 36 * s, 8);
        // Double border for legendary
        if (rarity === 'LEGENDARY') {
            border.lineStyle(1, 0xFFFFFF, 0.3);
            border.drawRoundedRect(-2 * s, -2 * s, 28 * s, 38 * s, 10);
        }
        // Corner diamonds for epic+
        if (rarity === 'EPIC' || rarity === 'LEGENDARY') {
            [[-1, -1], [24, -1], [-1, 34], [24, 34]].forEach(([cx, cy]) => {
                border.beginFill(rarityData.color, 0.9);
                border.moveTo((cx + 1) * s, cy * s);
                border.lineTo((cx + 2) * s, (cy + 1) * s);
                border.lineTo((cx + 1) * s, (cy + 2) * s);
                border.lineTo(cx * s, (cy + 1) * s);
                border.closePath();
                border.endFill();
            });
        }
        container.addChild(border);
    }

    return container;
}
