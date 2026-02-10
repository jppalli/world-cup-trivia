// ============ GACHA SYSTEM ============

// Roll rarity based on percentages from RARITY config
function rollRarity() {
    const r = Math.random() * 100; // 0-100
    // LEGENDARY: 5%, EPIC: 15%, RARE: 30%, COMMON: 50%
    if (r < 5) return 'LEGENDARY';
    if (r < 20) return 'EPIC';      // 5 + 15 = 20
    if (r < 50) return 'RARE';      // 20 + 30 = 50
    return 'COMMON';                 // 50 + 50 = 100
}

// Debug: Test rarity distribution (run in console: testRarityDistribution())
function testRarityDistribution() {
    const counts = { LEGENDARY: 0, EPIC: 0, RARE: 0, COMMON: 0 };
    for (let i = 0; i < 1000; i++) {
        counts[rollRarity()]++;
    }
    console.log('Rarity distribution over 1000 rolls:');
    console.log('LEGENDARY:', counts.LEGENDARY, '(expected ~50)');
    console.log('EPIC:', counts.EPIC, '(expected ~150)');
    console.log('RARE:', counts.RARE, '(expected ~300)');
    console.log('COMMON:', counts.COMMON, '(expected ~500)');
    return counts;
}

function rollGacha() {
    // First roll rarity based on percentages
    const rarity = rollRarity();
    
    // Get all items of that rarity
    const itemsOfRarity = getItemsByRarity(rarity);
    
    // If no items of that rarity exist, fall back to any item
    if (itemsOfRarity.length === 0) {
        const isPlayer = Math.random() < 0.4;
        if (isPlayer) {
            const player = PLAYERS[Math.floor(Math.random() * PLAYERS.length)];
            return { type: 'player', item: player, rarity: getItemRarity('player', player.name) };
        } else {
            const kit = KITS[Math.floor(Math.random() * KITS.length)];
            return { type: 'kit', item: kit, rarity: getItemRarity('kit', kit.name) };
        }
    }
    
    // Pick random item from that rarity pool
    const selected = itemsOfRarity[Math.floor(Math.random() * itemsOfRarity.length)];
    return { type: selected.type, item: selected.item, rarity };
}

// Collection manager
const collection = {
    items: JSON.parse(localStorage.getItem('wcTrivia_collection') || '[]'),
    stats: JSON.parse(localStorage.getItem('wcTrivia_stats') || '{"correct":0,"total":0,"streak":0,"bestStreak":0}'),

    add(reward) {
        this.items.push({
            type: reward.type,
            name: reward.item.name,
            rarity: reward.rarity,
            timestamp: Date.now()
        });
        this.save();
    },

    save() {
        localStorage.setItem('wcTrivia_collection', JSON.stringify(this.items));
        localStorage.setItem('wcTrivia_stats', JSON.stringify(this.stats));
    },

    getCount(type, name, rarity) {
        return this.items.filter(i => i.type === type && i.name === name && i.rarity === rarity).length;
    },

    getTotalUnique() {
        const set = new Set(this.items.map(i => `${i.type}_${i.name}`));
        return set.size;
    },

    getUniqueKits() {
        const set = new Set(this.items.filter(i => i.type === 'kit').map(i => i.name));
        return set.size;
    },

    getUniquePlayers() {
        const set = new Set(this.items.filter(i => i.type === 'player').map(i => i.name));
        return set.size;
    },

    getTotal() {
        return this.items.length;
    },

    reset() {
        this.items = [];
        this.stats = { correct: 0, total: 0, streak: 0, bestStreak: 0 };
        this.save();
    }
};

// Reward tiers based on streak
function getRollsForStreak(streak) {
    if (streak >= 10) return 5;
    if (streak >= 7) return 4;
    if (streak >= 5) return 3;
    if (streak >= 3) return 2;
    return 1;
}
