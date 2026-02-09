// ============ GACHA SYSTEM ============

function rollGacha() {
    const isPlayer = Math.random() < 0.4; // 40% chance player card, 60% kit

    if (isPlayer) {
        const player = PLAYERS[Math.floor(Math.random() * PLAYERS.length)];
        const rarity = getItemRarity('player', player.name);
        return { type: 'player', item: player, rarity };
    } else {
        const kit = KITS[Math.floor(Math.random() * KITS.length)];
        const rarity = getItemRarity('kit', kit.name);
        return { type: 'kit', item: kit, rarity };
    }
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
